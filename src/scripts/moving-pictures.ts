/**
 * MOVING PICTURES — one WebGL canvas over the whole wall. Each picture is drawn into its own frame's rectangle with
 * an effect mask (R: flow — clouds, water, rain · G: glow — stars, lamps · B: sway — strings, pages, boats),
 * plus the site's signature: the paint ripples under the cursor, and a tap sends out a ring.
 * On wide screens the wall slides sideways while the section holds still.
 */
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NOISE = /* glsl */ `
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }`;

const FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTex; uniform sampler2D uFx;
  uniform float uTime; uniform float uAR; uniform float uStir; uniform float uShine; uniform float uIn;
  uniform vec2 uMouse; uniform vec3 uDrop; uniform vec4 uFlow; uniform vec4 uSway; uniform vec2 uGlow;
  ${NOISE}
  void main(){
    vec2 uv = vUv; float t = uTime;
    vec3 fx = texture2D(uFx, uv).rgb;
    vec2 off = vec2(0.0);
    // flow: clouds billow, water rolls, words rain
    vec2 q = uv * uFlow.y - uFlow.zw * t;
    off += (vec2(noise(q), noise(q + vec2(5.2, 1.3))) - 0.5) * uFlow.x * fx.r;
    // sway: things on strings, pages, boats
    float s = sin(t * uSway.y + uSway.w) + 0.3 * sin(t * uSway.y * 2.3 + 1.7);
    off += mix(vec2(s, 0.0), vec2(0.0, s), uSway.z) * uSway.x * fx.b;
    // ripples under the cursor, a ring where it taps
    vec2 A = vec2(uAR, 1.0);
    vec2 dc = (uv - uMouse) * A; float md = length(dc);
    off += dc / (md + 0.001) / A * (0.002 + 0.008 * uStir) * sin(md * 70.0 - t * 4.0) * exp(-md * 9.0);
    float age = t - uDrop.z; vec2 dd = (uv - uDrop.xy) * A; float dr = length(dd); float ring = dr - age * 0.3;
    off += dd / (dr + 0.001) / A * 0.01 * sin(ring * 70.0) * exp(-ring * ring * 150.0) * exp(-age * 1.3) * step(0.0, age);
    vec3 col = texture2D(uTex, uv + off).rgb;
    // glow: twinkling stars (mode 0) or a lamp that flickers now and then (mode 1)
    float g = uGlow.y < 0.5
      ? 0.5 + 0.5 * sin(t * 2.4 + uv.x * 53.0 + uv.y * 31.0)
      : 0.7 + 0.2 * sin(t * 2.7) - 0.35 * step(0.93, fract(t * 0.31)) * step(0.5, fract(t * 9.0));
    col += col * fx.g * uGlow.x * g;
    // now and then a slow sheen crosses the print
    float band = dot(uv, vec2(0.86, 0.51)) - fract(t * 0.06) * 2.6 + 0.8;
    col += uShine * exp(-band * band * 50.0) * 0.5;
    gl_FragColor = vec4(col, uIn);
  }`;

type Fx = { flow?: number[]; sway?: number[]; glow?: number[]; shine?: number };
type Pic = { el: HTMLElement; mat: THREE.ShaderMaterial; key: string; loading: boolean; target: THREE.Vector2; rect: DOMRect | null };

function init(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>('.mp__pin')!;
  const track = root.querySelector<HTMLElement>('.mp__track')!;
  const canvas = root.querySelector<HTMLCanvasElement>('canvas.mp__gl')!;
  const base = (document.querySelector<HTMLElement>('[data-base]')?.dataset.base) || (import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the pictures stay still, the wall scrolls by hand

  // wide screens: hold the section and slide the wall past
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    root.classList.add('is-pinned');
    const dist = () => Math.max(0, track.scrollWidth - pin.clientWidth);
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none' });
    const st = ScrollTrigger.create({ trigger: pin, pin: true, start: 'top top', end: () => `+=${dist()}`, scrub: 0.6, animation: tween, invalidateOnRefresh: true });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => {
      st.kill(true);
      tween.kill();
      gsap.set(track, { x: 0 });
      root.classList.remove('is-pinned');
    };
  });

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  } catch {
    return; // the <img>s carry on alone
  }
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  const small = window.matchMedia('(max-width: 900px)').matches;
  const scene = new THREE.Scene();
  const cam = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);
  const loader = new THREE.TextureLoader();

  const pics: Pic[] = [...root.querySelectorAll<HTMLElement>('[data-pic]')].map((el) => {
    const fx: Fx = JSON.parse(el.dataset.fx || '{}');
    const v4 = (a?: number[], d = [0, 1, 0, 0]) => new THREE.Vector4(...((a ?? d) as [number, number, number, number]));
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: null }, uFx: { value: null }, uTime: { value: 0 }, uAR: { value: Number(el.dataset.ar) || 1 },
        uStir: { value: 0 }, uShine: { value: fx.shine ?? 0 }, uIn: { value: 0 },
        uMouse: { value: new THREE.Vector2(-2, -2) }, uDrop: { value: new THREE.Vector3(0.5, 0.5, -99) },
        uFlow: { value: v4(fx.flow) }, uSway: { value: v4(fx.sway) }, uGlow: { value: new THREE.Vector2(...((fx.glow ?? [0, 0]) as [number, number])) },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    return { el, mat, key: el.dataset.pic!, loading: false, target: new THREE.Vector2(-2, -2), rect: null };
  });

  const load = (p: Pic) => {
    p.loading = true;
    let n = 0;
    const done = () => {
      if (++n === 2) gsap.to(p.mat.uniforms.uIn, { value: 1, duration: 0.6 });
    };
    const tex = loader.load(`${base}moving/${p.key}${small ? '-s' : ''}.webp`, done);
    tex.anisotropy = 4;
    const fx = loader.load(`${base}moving/${p.key}-fx.png`, done);
    p.mat.uniforms.uTex.value = tex;
    p.mat.uniforms.uFx.value = fx;
  };

  /* pointer: ripples follow it, a tap drops a ring */
  let stir = 0, lastX = 0, lastY = 0;
  const under = (x: number, y: number) => {
    for (const p of pics) {
      const r = p.rect;
      if (r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return { p, u: (x - r.left) / r.width, v: 1 - (y - r.top) / r.height };
    }
    return null;
  };
  root.addEventListener('pointermove', (e) => {
    stir = Math.min(1, stir + (Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY)) / 500);
    lastX = e.clientX;
    lastY = e.clientY;
    const h = under(e.clientX, e.clientY);
    if (h) h.p.target.set(h.u, h.v);
  }, { passive: true });
  root.addEventListener('pointerdown', (e) => {
    const h = under(e.clientX, e.clientY);
    if (h) h.p.mat.uniforms.uDrop.value.set(h.u, h.v, clock.getElapsed());
  });

  let visible = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '200px 0px' }).observe(root);
  const clock = new THREE.Timer();
  let cw = 0, ch = 0;

  const render = () => {
    if (!visible || document.hidden) return;
    clock.update();
    const t = clock.getElapsed();
    const dt = Math.min(clock.getDelta(), 0.05);
    const cr = canvas.getBoundingClientRect();
    if (cr.width !== cw || cr.height !== ch) {
      cw = cr.width;
      ch = cr.height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
      renderer.setSize(cw, ch, false);
    }
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    stir = Math.max(0, stir - dt * 0.7);
    for (const p of pics) {
      const r = (p.rect = p.el.getBoundingClientRect());
      const near = r.right > cr.left - cr.width && r.left < cr.right + cr.width;
      if (near && !p.loading) load(p);
      if (r.right < cr.left || r.left > cr.right || r.bottom < cr.top || r.top > cr.bottom || p.mat.uniforms.uIn.value === 0) continue;
      const x = r.left - cr.left, y = cr.bottom - r.bottom;
      renderer.setViewport(x, y, r.width, r.height);
      renderer.setScissor(Math.max(0, x), Math.max(0, y), Math.min(r.width, cw - x), Math.min(r.height, ch - y));
      const u = p.mat.uniforms;
      u.uTime.value = t;
      u.uStir.value = stir;
      u.uMouse.value.lerp(p.target, 0.1);
      quad.material = p.mat;
      renderer.render(scene, cam);
    }
  };
  gsap.ticker.add(render);
}

const el = document.querySelector<HTMLElement>('[data-moving]');
if (el) init(el);
