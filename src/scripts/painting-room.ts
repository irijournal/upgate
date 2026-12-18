/**
 * THE PAINTING ROOM — twelve moodboard pictures, each moving the way its own story asks.
 * One sticky WebGL canvas draws every picture into its frame's rectangle with its own little scene shader
 * (an eye that follows you, a lace that grows, a brain knitted row by row, rain that stops at the umbrella…).
 * The doves are real sprites cut from their poster: they leave their strings and fly out of the picture.
 */
import * as THREE from 'three';
import { gsap } from 'gsap';

const HEAD = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTex; uniform sampler2D uFx; uniform sampler2D uPlate;
  uniform float uTime; uniform float uLife; uniform float uAR; uniform float uIn; uniform float uHover;
  uniform vec2 uLook;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; } return v; }
  // p runs top-left (0,0) to bottom-right (1,1), like the painting's own grid
  vec2 FL(vec2 p){ return vec2(p.x, 1.0 - p.y); }
  vec3 img(vec2 p){ return texture2D(uTex, FL(p)).rgb; }
  vec3 plt(vec2 p){ return texture2D(uPlate, FL(p)).rgb; }
  vec3 fxm(vec2 p){ return texture2D(uFx, FL(p)).rgb; }
  float sst(float a, float b, float x){ return smoothstep(a, b, x); }
  // distances in units of the picture's height, so circles stay round
  float dist(vec2 p, vec2 c){ vec2 d = p - c; d.x *= uAR; return length(d); }
  // which way, and how far (0..1), from c toward the visitor's pointer
  vec2 gaze(vec2 c, float reach){ vec2 d = uLook - c; d.x *= uAR; float l = length(d);
    vec2 g = d / max(l, 1e-4) * min(l / reach, 1.0); g.x /= uAR; return g; }
  vec2 turn(vec2 p, vec2 c, float a){ vec2 d = p - c; d.x *= uAR; float cs = cos(a), sn = sin(a);
    d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y); d.x /= uAR; return c + d; }
  // a field of small lights drifting through a region (falling stardust, dust in a sunbeam)
  float motes(vec2 p, float scale, vec2 drift, float density, float seed){
    vec2 s = vec2(p.x * uAR, p.y) * scale + drift * uTime;
    vec2 id = floor(s), f = fract(s);
    float h = hash(id + seed);
    vec2 c = vec2(hash(id + seed + 3.1), hash(id + seed + 7.7)) * 0.6 + 0.2;
    c.x += 0.15 * sin(uTime * 0.9 + h * 30.0);
    float d = length(f - c);
    float tw = 0.55 + 0.45 * sin(uTime * (2.0 + h * 3.0) + h * 40.0);
    return step(1.0 - density, h) * (1.0 - smoothstep(0.0, 0.11, d)) * tw;
  }
`;

const SCENES: Record<string, string> = {
  /* torn-paper eye: the iris follows you; the strip of book page beneath it keeps letting its words fall, like tears */
  eye: /* glsl */ `
    vec2 c = vec2(0.405, 0.44);
    float m = 1.0 - sst(0.12, 0.185, dist(p, c));
    vec2 q = p - gaze(c, 0.55) * vec2(0.034, 0.022) * m;
    col = img(q);
    float strip = sst(0.67, 0.678, p.x) * (1.0 - sst(0.737, 0.745, p.x)) * sst(0.52, 0.55, p.y);
    float L = 0.44;
    float u = mod(p.y - 0.55 - uTime * (0.014 + 0.03 * uHover), L);
    vec3 words = img(vec2(p.x, 0.55 + u));
    float gap = sst(0.0, 0.035, u) * (1.0 - sst(L - 0.02, L, u));
    words = mix(vec3(0.9, 0.89, 0.86), words, gap);
    col = mix(col, words, strip);
  `,
  /* hands part the fabric; the moths inside beat their wings in bursts */
  moths: /* glsl */ `
    float dx = p.x - 0.47;
    float open = 0.004 + 0.004 * sin(uTime * 0.6) + 0.024 * uHover;
    vec2 q = p - vec2(sign(dx) * open * sst(0.03, 0.16, abs(dx)) * (1.0 - sst(0.3, 0.5, abs(dx))), 0.0);
    vec4 M[5];
    M[0] = vec4(0.455, 0.33, 0.075, 0.1); M[1] = vec4(0.565, 0.47, 0.05, 0.47); M[2] = vec4(0.4, 0.53, 0.055, 0.73);
    M[3] = vec4(0.535, 0.66, 0.055, 0.29); M[4] = vec4(0.48, 0.79, 0.04, 0.88);
    for (int i = 0; i < 5; i++) {
      vec4 m = M[i];
      float w = 1.0 - sst(0.35, 1.0, dist(q, m.xy) / m.z);
      float burst = sst(0.2, 0.6, sin(uTime * (0.7 + 0.5 * uHover) + m.w * 6.283) + 0.5 * uHover);
      float beat = abs(sin(uTime * (13.0 + 5.0 * uHover) + m.w * 9.0));
      q.x = m.x + (q.x - m.x) * (1.0 + 0.5 * burst * beat * w);
    }
    col = img(q);
  `,
  /* lace grows out of the throat, thread by thread, glints at its growing edge, then fades back to the bare portrait */
  lace: /* glsl */ `
    vec3 o = img(p), b = plt(p);
    float c = mod(uLife, 15.0);
    float R = 0.52 * sst(0.4, 7.0, c) * (1.0 - sst(12.5, 14.6, c));
    float d = dist(p, vec2(0.52, 0.56)) + (fbm(p * 9.0) - 0.5) * 0.14;
    float rev = 1.0 - sst(R - 0.035, R, d);
    float tip = sst(R - 0.06, R - 0.01, d) * rev;
    vec3 lace = max(o - b, 0.0);
    col = mix(b, o, rev) + lace * (tip * 1.6 + uHover * 0.35 * (0.5 + 0.5 * sin(uTime * 3.0 + p.y * 50.0 + p.x * 20.0)) * rev);
  `,
  /* the dahlia sways from the star chart it hangs from; the chart's stars twinkle and starlight drifts down into the flower */
  dahlia: /* glsl */ `
    float w = sst(0.5, 0.63, p.y) * (1.0 - sst(0.84, 0.99, p.y));
    float a = (0.014 + 0.01 * uHover) * sin(uTime * 0.8) + 0.005 * sin(uTime * 1.9 + 1.0);
    vec2 q = mix(p, turn(p, vec2(0.53, 0.52), a), w);
    col = img(q);
    float st = fxm(p).r;
    col += col * st * 0.75 * (0.5 + 0.5 * sin(uTime * 3.1 + p.x * 91.0 + p.y * 57.0));
    float zone = sst(0.26, 0.34, p.x) * (1.0 - sst(0.72, 0.8, p.x)) * sst(0.26, 0.36, p.y) * (1.0 - sst(0.56, 0.66, p.y));
    float dust = motes(p, 34.0, vec2(0.0, -0.9), 0.16 + 0.2 * uHover, 1.0) + 0.7 * motes(p, 55.0, vec2(0.0, -1.3), 0.14 + 0.2 * uHover, 9.0);
    col += vec3(1.0, 0.93, 0.74) * dust * zone * 0.9;
  `,
  /* real rain on the painted rain; it stops at the umbrella and drips from its two points. The pointer is the wind. */
  rain: /* glsl */ `
    col = img(p);
    float wind = 0.06 + clamp(uLook.x - 0.5, -0.7, 0.7) * 0.32 * uHover;
    vec2 r = vec2(p.x * uAR + p.y * wind, p.y);
    float lines = 0.0;
    for (int k = 0; k < 2; k++) {
      float fk = float(k);
      vec2 s = r * vec2(64.0 + fk * 38.0, 2.6 + fk * 1.4) + vec2(fk * 3.1, -uTime * (2.3 + fk * 1.1));
      vec2 id = floor(s), f = fract(s);
      float h = hash(id + fk * 17.0);
      float on = step(1.0 - (0.24 + 0.3 * uHover), h);
      float x = abs(f.x - 0.5 - (h - 0.5) * 0.6);
      float seg = sst(0.0, 0.12, f.y) * (1.0 - sst(0.3, 0.55, f.y));
      lines += on * (1.0 - sst(0.04, 0.11, x)) * seg * (0.75 - fk * 0.3);
    }
    float top = 0.075 + (p.x - 0.42) * (p.x - 0.42);
    float under = sst(0.055, 0.085, p.x) * (1.0 - sst(0.765, 0.795, p.x)) * sst(top - 0.012, top + 0.012, p.y);
    lines *= 1.0 - under;
    for (int k = 0; k < 2; k++) {
      float ex = k == 0 ? 0.078 : 0.778;
      float ph = fract(uTime * 0.55 + float(k) * 0.37);
      vec2 dp = vec2(ex, 0.215 + ph * ph * 0.9);
      vec2 dd = (p - dp) * vec2(uAR, 1.0);
      lines += (1.0 - sst(0.0, 0.006, length(dd * vec2(1.0, 0.35)))) * 0.9;
    }
    col = mix(col, vec3(0.92, 0.95, 1.0), clamp(lines, 0.0, 1.0) * 0.72);
  `,
  /* "Machina Flora": the eye looks back at you; the lotus in its pupil turns on the water */
  flora: /* glsl */ `
    vec2 c = vec2(0.505, 0.515);
    float m = 1.0 - sst(0.095, 0.145, dist(p, c));
    vec2 g = gaze(c, 0.6) * vec2(0.02, 0.012);
    vec2 q = p - g * m;
    vec2 lc = vec2(0.505, 0.475);
    float lm = 1.0 - sst(0.04, 0.075, dist(q, lc));
    q = mix(q, turn(q, lc, (0.24 + 0.16 * uHover) * sin(uTime * 0.45)), lm);
    q += (vec2(noise(q * 46.0 + uTime * 0.6), noise(q * 46.0 - uTime * 0.5 + 3.0)) - 0.5) * 0.004 * m * (1.0 - lm);
    col = img(q);
  `,
  /* the empty piece in the hand fills with colour from the fingertips, like watercolour soaking into paper */
  piece: /* glsl */ `
    col = img(p);
    float fill = fxm(p).g;
    float c = mod(uLife, 11.0);
    float R = 0.42 * sst(0.5, 5.5, c) * (1.0 - sst(9.0, 10.6, c));
    float d = dist(p, vec2(0.27, 0.6)) + (fbm(p * 15.0) - 0.5) * 0.09;
    float wet = 1.0 - sst(R - 0.03, R, d);
    float rim = sst(R - 0.05, R - 0.006, d) * wet;
    vec3 ink = mix(vec3(1.0), vec3(0.95, 0.68, 0.22), 0.92) * (1.0 - rim * 0.22);
    col = mix(col, col * ink * 1.04, fill * wet);
  `,
  /* the eye inside the red circle follows you; the threads drift; the mist rolls along under the sitter */
  circle: /* glsl */ `
    vec2 c = vec2(0.405, 0.365);
    float m = 1.0 - sst(0.02, 0.03, dist(p, c));
    vec2 q = p - gaze(c, 0.5) * vec2(0.012, 0.004) * m;
    vec3 f = fxm(p);
    q.x += f.b * (0.003 + 0.004 * uHover) * sin(uTime * 1.1 + p.y * 7.0);
    q.x += f.r * (fbm(vec2(p.x * 6.0 - uTime * 0.07, p.y * 18.0)) - 0.5) * 0.022;
    col = img(q);
  `,
  /* the guitar's strings hum (strummed when you hover); the doves themselves are sprites that fly off */
  doves: /* glsl */ `
    float f = fxm(p).b;
    vec2 q = p;
    q.x += f * (0.0012 + 0.0045 * uHover) * sin(uTime * 38.0 + p.y * 60.0) * (0.6 + 0.4 * sin(uTime * 2.7));
    col = img(q);
  `,
  /* the lake beyond the window ripples, the trees breathe, the red boat drifts, dust floats in the sun */
  window: /* glsl */ `
    vec3 f = fxm(p);
    vec2 q = p;
    vec2 w = vec2(p.x * 30.0, p.y * 90.0);
    q += (vec2(noise(w + vec2(uTime * 0.5, 0.0)), noise(w - vec2(0.0, uTime * 0.4) + 4.0)) - 0.5) * vec2(0.006, 0.002) * f.r * (1.0 + uHover);
    q += (vec2(noise(p * 14.0 + uTime * 0.3), noise(p * 14.0 - uTime * 0.25 + 2.0)) - 0.5) * 0.004 * f.g;
    q.x -= f.b * 0.009 * sin(uTime * 0.3);
    col = img(q);
    float sun = sst(0.38, 0.5, p.x) * (1.0 - sst(0.88, 0.98, p.x)) * sst(0.05, 0.15, p.y) * (1.0 - sst(0.62, 0.75, p.y));
    float dust = motes(p, 40.0, vec2(0.05, -0.04), 0.2 + 0.25 * uHover, 3.0) + 0.6 * motes(p, 70.0, vec2(-0.03, -0.06), 0.18, 11.0);
    col += vec3(1.0, 0.9, 0.7) * dust * sun * 0.55;
  `,
  /* the brain is knitted row by row, back and forth like a knitter's rows, while the needles work; then it unravels */
  brain: /* glsl */ `
    vec3 f = fxm(p);
    float c = mod(uLife, 17.0);
    float prog = sst(0.3, 11.0, c) * (1.0 - sst(14.5, 16.6, c));
    float working = step(0.002, prog) * (1.0 - step(0.998, prog));
    float kn = sin(uTime * 7.0) * (0.25 + 0.75 * working);
    vec2 q = p + vec2((f.r - f.g) * 0.002, (f.r - f.g) * 0.005) * kn;
    vec3 o = img(q), b = plt(q);
    float rows = 18.0;
    float rf = (p.y - 0.165) / (0.9 - 0.165) * rows;
    float row = floor(rf);
    float along = mod(row, 2.0) < 0.5 ? p.x : 1.0 - p.x;
    float s = row + along + (noise(p * 60.0) - 0.5) * 0.06;
    float rev = 1.0 - sst(prog * (rows + 1.0) - 0.06, prog * (rows + 1.0), s);
    rev = p.y < 0.165 ? 1.0 : rev;
    col = mix(b, o, rev);
  `,
  /* the smoke climbs and curls; her hair stirs in the same draught */
  smoke: /* glsl */ `
    vec3 f = fxm(p);
    vec2 q = p;
    vec2 sp = vec2(p.x * 7.0, p.y * 5.0 + uTime * 0.35);
    q += (vec2(fbm(sp), fbm(sp + 4.7)) - 0.5) * vec2(0.04, 0.02) * f.r * (1.0 + 0.8 * uHover);
    q += (vec2(noise(p * 9.0 + vec2(uTime * 0.25, 0.0)), noise(p * 9.0 + vec2(0.0, uTime * 0.2) + 7.0)) - 0.5) * 0.009 * f.g;
    col = img(q);
    float v = fbm(vec2(p.x * 11.0 + sin(p.y * 9.0 + uTime * 0.8) * 0.6, p.y * 6.0 + uTime * 0.55));
    col += vec3(0.82, 0.84, 0.8) * sst(0.56, 0.78, v) * f.r * (0.16 + 0.12 * uHover);
  `,
};

type Pic = {
  el: HTMLElement; key: string; mat: THREE.ShaderMaterial; loading: boolean; rect: DOMRect | null;
  hover: number; seenAt: number; look: THREE.Vector2; i: number; fx: boolean; plate: boolean;
};

function init(root: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the pictures hang still
  const canvas = root.querySelector<HTMLCanvasElement>('canvas.room__gl')!;
  const base = (document.querySelector<HTMLElement>('[data-base]')?.dataset.base) || (import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`);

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
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  blank.needsUpdate = true;

  const pics: Pic[] = [...root.querySelectorAll<HTMLElement>('[data-room-pic]')].map((el, i) => {
    const key = el.dataset.roomPic!;
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: blank }, uFx: { value: blank }, uPlate: { value: blank },
        uTime: { value: 0 }, uLife: { value: 0 }, uAR: { value: Number(el.dataset.ar) || 1 }, uIn: { value: 0 }, uHover: { value: 0 },
        uLook: { value: new THREE.Vector2(0.5, 0.5) },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `${HEAD}\nvoid main(){ vec2 p = vec2(vUv.x, 1.0 - vUv.y); vec3 col;\n${SCENES[key] ?? 'col = img(p);'}\n gl_FragColor = vec4(col, uIn); }`,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const pic: Pic = { el, key, mat, loading: false, rect: null, hover: 0, seenAt: -1, look: new THREE.Vector2(0.5, 0.5), i, fx: el.hasAttribute('data-fx'), plate: el.hasAttribute('data-plate') };
    el.addEventListener('pointerenter', () => (pic.hover = 1));
    el.addEventListener('pointerleave', () => (pic.hover = 0));
    return pic;
  });

  const load = (p: Pic) => {
    p.loading = true;
    const want = 1 + (p.fx ? 1 : 0) + (p.plate ? 1 : 0);
    let n = 0;
    const done = () => {
      if (++n < want) return;
      gsap.to(p.mat.uniforms.uIn, { value: 1, duration: 0.7 });
      if (p.key === 'doves') flock(p.el);
    };
    const tex = (path: string) => {
      const t = loader.load(`${base}room/${path}`, done);
      t.anisotropy = 4;
      return t;
    };
    // the doves' poster is drawn without its doves: the birds themselves are sprites on top
    p.mat.uniforms.uTex.value = tex(p.key === 'doves' ? 'doves-plate.webp' : `${p.key}${small ? '-s' : ''}.webp`);
    if (p.fx) p.mat.uniforms.uFx.value = tex(`${p.key}-fx.png`);
    if (p.plate && p.key !== 'doves') p.mat.uniforms.uPlate.value = tex(`${p.key}-plate.webp`);
  };

  /* pointer: eyes follow it; when it rests (or on touch screens) they wander on their own */
  let px = -1, py = -1, lastMove = -99;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    px = e.clientX;
    py = e.clientY;
    lastMove = clock.getElapsed();
  }, { passive: true });

  let visible = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '300px 0px' }).observe(root);
  const clock = new THREE.Timer();
  const target = new THREE.Vector2();
  let cw = 0, ch = 0;

  const render = () => {
    clock.update();
    if (!visible || document.hidden) return;
    const t = clock.getElapsed();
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
    const active = t - lastMove < 4;
    for (const p of pics) {
      const r = (p.rect = p.el.getBoundingClientRect());
      if (!p.loading && r.bottom > cr.top - ch && r.top < cr.bottom + ch) load(p);
      if (r.right < cr.left || r.left > cr.right || r.bottom < cr.top || r.top > cr.bottom) continue;
      if (p.seenAt < 0) p.seenAt = t;
      const u = p.mat.uniforms;
      if (u.uIn.value === 0) continue;
      if (active) target.set((px - r.left) / r.width, (py - r.top) / r.height);
      else target.set(0.5 + 0.42 * Math.sin(t * 0.37 + p.i), 0.45 + 0.3 * Math.sin(t * 0.29 + p.i * 1.7));
      p.look.lerp(target, 0.07);
      u.uLook.value.copy(p.look);
      u.uHover.value += (p.hover - u.uHover.value) * 0.06;
      u.uTime.value = t;
      u.uLife.value = t - p.seenAt;
      const x = r.left - cr.left, y = cr.bottom - r.bottom;
      renderer.setViewport(x, y, r.width, r.height);
      renderer.setScissor(Math.max(0, x), Math.max(0, y), Math.min(r.width, cw - x), Math.min(r.height, ch - y));
      quad.material = p.mat;
      renderer.render(scene, cam);
    }
  };
  gsap.ticker.add(render);
}

/* the doves: each rests on its string, then in turn beats its wings and flies up out of the picture; a new one settles back */
function flock(pic: HTMLElement) {
  const doves = [...pic.querySelectorAll<HTMLElement>('.room__dove')]; // a <span> that flies, holding an <img> that flaps
  gsap.fromTo(doves, { opacity: 0 }, { opacity: 1, duration: 0.7 });
  const tls = doves.map((d, i) => {
    const wings = d.firstElementChild as HTMLElement;
    const flap = gsap.to(wings, { scaleY: 0.7, duration: 0.13, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true });
    const left = parseFloat(d.style.left) < 40;
    const bob = gsap.to(wings, { y: -3, duration: 1.5 + i * 0.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    return [bob, gsap.timeline({ repeat: -1, delay: 1.5 + i * 2.1, repeatDelay: 4 + (i % 3) * 1.5 })
      .add(() => flap.play())
      .to(d, { yPercent: -40, duration: 0.5, ease: 'power1.in' })
      .to(d, { yPercent: -720, xPercent: (left ? -1 : 1) * (50 + i * 22), rotation: left ? -14 : 14, scale: 0.75, duration: 3.4, ease: 'power1.in' })
      .to(d, { opacity: 0, duration: 1.1, ease: 'none' }, '<+2.3')
      .add(() => flap.pause(0))
      .set(d, { yPercent: 0, xPercent: 0, rotation: 0, scale: 0.4 })
      .to(d, { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(2)' }, '+=1.2')];
  }).flat();
  new IntersectionObserver(([e]) => tls.forEach((tl) => (e.isIntersecting ? tl.resume() : tl.pause()))).observe(pic);
}

const el = document.querySelector<HTMLElement>('[data-painting-room]');
if (el) init(el);
