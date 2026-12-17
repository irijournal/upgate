/**
 * HERO GATE — a glossy 3D arch you can drag, with a second world visible only
 * through its opening (stencil portal). Scrolling flies the camera through it.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.querySelector<HTMLElement>('[data-hero-gate]');
if (root) init(root);

function init(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas.hero__canvas')!;
  const sticky = root.querySelector<HTMLElement>('.hero__sticky')!;
  const base = root.dataset.base || '/';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
  } catch {
    root.classList.add('no-webgl');
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 120);

  /* ── lights ── */
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.DirectionalLight(0xfff1dc, 1.6);
  key.position.set(4, 6, 7);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe9b845, 1.1);
  rim.position.set(-6, 2, -3);
  scene.add(rim);

  /* ── the gate ── */
  const OW = 2.4, IW = 1.62, LEG = 2.05; // outer width, inner width, straight leg height
  const OR = OW / 2, IR = IW / 2;
  const frameShape = new THREE.Shape();
  frameShape.moveTo(-OR, 0);
  frameShape.lineTo(-OR, LEG);
  frameShape.absarc(0, LEG, OR, Math.PI, 0, true);
  frameShape.lineTo(OR, 0);
  frameShape.lineTo(IR, 0);
  frameShape.lineTo(IR, LEG);
  frameShape.absarc(0, LEG, IR, 0, Math.PI, false);
  frameShape.lineTo(-IR, 0);
  frameShape.lineTo(-OR, 0);

  const DEPTH = 0.46, BEVEL = 0.09;
  const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
    depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: 0.075, bevelSegments: 10, curveSegments: 72,
  });
  const H = LEG + OR; // total height
  frameGeo.translate(0, -H / 2 - 0.15, -DEPTH / 2);
  frameGeo.computeVertexNormals();

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0xc0401f, roughness: 0.48, metalness: 0.0, clearcoat: 0.7, clearcoatRoughness: 0.2,
    sheen: 0.1, sheenColor: new THREE.Color(0xf5f2fa), sheenRoughness: 0.5, iridescence: 0.0, iridescenceIOR: 1.25,
    envMapIntensity: 0.5,
  });
  const gate = new THREE.Group();
  const frame = new THREE.Mesh(frameGeo, frameMat);
  gate.add(frame);

  // portal mask (opening) — writes stencil 1
  const holeShape = new THREE.Shape();
  holeShape.moveTo(-IR, 0);
  holeShape.lineTo(-IR, LEG);
  holeShape.absarc(0, LEG, IR, Math.PI, 0, true);
  holeShape.lineTo(IR, 0);
  holeShape.lineTo(-IR, 0);
  const holeGeo = new THREE.ShapeGeometry(holeShape, 72);
  holeGeo.translate(0, -H / 2 - 0.15, DEPTH / 2 + BEVEL - 0.001);
  const maskMat = new THREE.MeshBasicMaterial({
    colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1,
    stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
  });
  const mask = new THREE.Mesh(holeGeo, maskMat);
  mask.renderOrder = 1;
  gate.add(mask);
  scene.add(gate);

  // soft contact shadow under the gate
  const shadowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grd.addColorStop(0, 'rgba(26,16,64,0.42)');
    grd.addColorStop(1, 'rgba(26,16,64,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 1.1),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -H / 2 - 0.2, 0.15);
  gate.add(shadow);

  /* ── the world behind the gate ── */
  const inner: THREE.Material[] = [];
  const stencilled = (m: THREE.Material) => {
    m.stencilWrite = true;
    m.stencilRef = 1;
    m.stencilFunc = THREE.EqualStencilFunc;
    m.stencilFail = THREE.KeepStencilOp;
    m.stencilZFail = THREE.KeepStencilOp;
    m.stencilZPass = THREE.KeepStencilOp;
    inner.push(m);
    return m;
  };

  /* ── the living painting behind the gate: Van Gogh, The Starry Night (1889, public domain) ── */
  const loader = new THREE.TextureLoader();
  const paintTex = loader.load(`${base}art/starry.webp`);
  paintTex.colorSpace = THREE.SRGBColorSpace;
  paintTex.anisotropy = 8;
  const PW = 26, PH = PW / 1.262; // painting aspect
  const skyMat = stencilled(
    new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uTex: { value: paintTex }, uMouse: { value: new THREE.Vector2(0.45, 0.6) }, uStir: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform float uTime; uniform sampler2D uTex; uniform vec2 uMouse; uniform float uStir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y); }
        void main(){
          vec2 uv = vUv;
          float t = uTime * 0.05;
          // brushstrokes drift like wind: layered noise displacement
          vec2 q = uv * 5.0;
          vec2 flow = vec2(noise(q + vec2(t, -t)) - 0.5, noise(q * 1.6 + vec2(-t * 1.4, t) + 7.0) - 0.5) * 0.010;
          // the great spiral keeps turning
          vec2 d = uv - vec2(0.43, 0.6); float r = length(d);
          flow += vec2(-d.y, d.x) * (0.06 + 0.04 * sin(uTime * 0.3)) * exp(-r * 7.0);
          // the moon breathes
          vec2 dm = uv - vec2(0.87, 0.86);
          flow += dm * 0.05 * sin(uTime * 0.7) * exp(-length(dm) * 14.0);
          // your cursor stirs the paint
          vec2 dc = uv - uMouse; float md = length(dc);
          flow += (dc / (md + 0.001)) * (0.006 + 0.01 * uStir) * sin(md * 90.0 - uTime * 3.5) * exp(-md * 14.0);
          vec3 col = texture2D(uTex, uv + flow).rgb;
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          float star = smoothstep(0.6, 0.88, lum) * smoothstep(0.45, 0.75, uv.y);
          col += col * star * 0.45 * (0.5 + 0.5 * sin(uTime * 2.0 + uv.x * 37.0 + uv.y * 21.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
      depthWrite: false,
      toneMapped: false,
    })
  );
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), skyMat);
  sky.position.set(0, 1.2, -16);
  sky.renderOrder = 2;
  scene.add(sky);

  const tex = (name: string) => {
    const t = loader.load(`${base}art/s/${name}.webp`);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  type Floater = { s: THREE.Sprite; speed: number; spin: number; phase: number; x: number; range: [number, number] };
  const floaters: Floater[] = [];
  const isSmall = window.matchMedia('(max-width: 760px)').matches;
  const innerNames = ['rocket', 'sparkles', 'gem', 'laptop', 'palette', 'robot', 'bulb', 'bags', 'phone', 'chart', 'planet', 'key', 'balloon', 'star', 'cloud', 'kite', 'puzzle', 'crystal-ball', 'heart-purple', 'cloud'];
  const count = 0; // one extraordinary artwork, no competing effects
  for (let i = 0; i < count; i++) {
    const name = innerNames[i % innerNames.length];
    const m = stencilled(new THREE.SpriteMaterial({ map: tex(name), transparent: true, depthWrite: false, toneMapped: false }));
    const s = new THREE.Sprite(m);
    const z = -1.2 - Math.random() * 9;
    const sc = 0.55 + Math.random() * 0.5 + (name === 'cloud' ? 0.6 : 0);
    s.scale.setScalar(sc);
    const x = (Math.random() - 0.5) * (3.2 + -z * 0.55);
    s.position.set(x, -4 + Math.random() * 8, z);
    s.renderOrder = 3;
    (m as THREE.SpriteMaterial).rotation = (Math.random() - 0.5) * 0.6;
    scene.add(s);
    floaters.push({ s, speed: 0.16 + Math.random() * 0.22, spin: (Math.random() - 0.5) * 0.15, phase: Math.random() * 6.28, x, range: [-4.6, 4.6] });
  }

  /* ── objects escaping the portal (not stencilled) ── */
  const escapees: { s: THREE.Sprite; base: THREE.Vector3; phase: number; amp: number }[] = [];
  const addEscapee = (name: string, x: number, y: number, z: number, size: number, rot: number) => {
    const m = new THREE.SpriteMaterial({ map: tex(name), transparent: true, depthWrite: false, toneMapped: false, rotation: rot });
    const s = new THREE.Sprite(m);
    s.scale.setScalar(size);
    s.position.set(x, y, z);
    s.renderOrder = 5;
    gate.add(s);
    escapees.push({ s, base: s.position.clone(), phase: Math.random() * 6.28, amp: 0.06 + Math.random() * 0.05 });
  };
  // fragments escaping the painting (public-domain art cut-outs)
  addEscapee('moon', 1.22, 1.25, 0.75, 0.62, -0.2);
  addEscapee('palette', -1.32, 1.3, 0.6, 0.7, 0.16);
  addEscapee('wave', -1.42, -0.62, 0.9, 0.62, 0.1);
  addEscapee('phone', 1.45, -0.95, 0.5, 0.5, 0.3);

  /* ── layout ── */
  let gateX = 0, gateY = 0, camZ0 = 9.5;
  const layout = () => {
    const w = sticky.clientWidth;
    const h = sticky.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 760 ? 1.6 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const portrait = camera.aspect < 1;
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    if (portrait) {
      // fit the gate into the free band between the big words and the copy
      const sr = sticky.getBoundingClientRect();
      const wordsEl = root.querySelector<HTMLElement>('.hero__words');
      const copyEl = root.querySelector<HTMLElement>('.hero__content');
      const top = wordsEl ? wordsEl.getBoundingClientRect().bottom - sr.top + 10 : h * 0.25;
      const bottom = copyEl ? copyEl.getBoundingClientRect().top - sr.top - 14 : h * 0.7;
      const band = Math.max(bottom - top, h * 0.26);
      const GH = H + 0.25; // gate height + shadow room
      const frac = Math.min((band / h) * 0.94, ((0.58 * w) / h) * (GH / OW));
      camZ0 = GH / (frac * 2 * tanH);
      const centerPx = top + band / 2;
      const worldY = (1 - (2 * centerPx) / h) * camZ0 * tanH;
      const camTilt = 0.15 - (0.1 * camZ0) / 8; // camera starts slightly above, looking a touch down
      gateX = 0;
      gateY = worldY + camTilt + 0.15;
    } else {
      camZ0 = Math.max(9.2, 3.7 / (2 * tanH)); // gate ≈ 62% of height
      gateX = w > 1100 ? 1.3 : 1.15;
      gateY = -0.1;
    }
    gate.position.set(gateX, gateY, 0);
    // frame Van Gogh's great spiral inside the opening
    const k = (camZ0 + 16) / camZ0;
    sky.position.x = gateX * k + 0.07 * PW;
    sky.position.y = 0.15 + (gateY - 0.15) * k - 0.1 * PH;
    camera.updateProjectionMatrix();
  };
  layout();
  new ResizeObserver(layout).observe(sticky);

  /* ── interaction ── */
  const pointer = { x: 0, y: 0 };
  const drag = { active: false, startX: 0, vel: 0, rot: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    if (drag.active) {
      const dx = e.clientX - drag.startX;
      drag.startX = e.clientX;
      drag.vel = dx * 0.006;
      drag.rot = THREE.MathUtils.clamp(drag.rot + drag.vel, -1.1, 1.1);
    }
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => {
    drag.active = true;
    drag.startX = e.clientX;
    root.classList.add('is-dragging');
  });
  window.addEventListener('pointerup', () => {
    drag.active = false;
    root.classList.remove('is-dragging');
  });

  /* ── scroll: fly through the gate ── */
  const state = { p: 0 };
  const words = root.querySelectorAll<HTMLElement>('[data-hero-fly]');
  const insideEl = root.querySelector<HTMLElement>('[data-hero-inside]');
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  if (!reduce) {
    tl.to(state, { p: 1, duration: 1 }, 0);
    words.forEach((w) => {
      const dir = Number(w.dataset.heroFly || 0);
      tl.to(w, { xPercent: dir * 60, opacity: 0, duration: 0.32 }, 0.02);
    });
    if (insideEl) tl.fromTo(insideEl, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.18 }, 0.66);
    ScrollTrigger.create({
      trigger: root.querySelector('.hero__track'),
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      animation: tl,
    });
  }

  let inside = false;
  const setInside = (v: boolean) => {
    if (v === inside) return;
    inside = v;
    inner.forEach((m) => { m.stencilWrite = !v; m.needsUpdate = true; });
    frame.visible = mask.visible = shadow.visible = !v;
    escapees.forEach((e) => (e.s.visible = !v));
    root.classList.toggle('is-inside', v);
  };

  /* ── render loop ── */
  const clock = new THREE.Timer();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  let visible = true;
  let first = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 }).observe(sticky);

  let stir = 0;
  let lastPX = 0, lastPY = 0;
  window.addEventListener('pointermove', (e) => { stir = Math.min(1, stir + (Math.abs(e.clientX - lastPX) + Math.abs(e.clientY - lastPY)) / 600); lastPX = e.clientX; lastPY = e.clientY; }, { passive: true });
  const frameFn = () => {
    if (!visible || document.hidden) return;
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsed();
    const p = state.p;

    // camera path: approach (0 → 0.62), then drift inside
    const k = gsap.parseEase('power2.in')(Math.min(p / 0.62, 1));
    const zFront = DEPTH / 2 + BEVEL;
    const z = p < 0.62 ? THREE.MathUtils.lerp(camZ0, -1.6, k) : THREE.MathUtils.lerp(-1.6, -4.5, (p - 0.62) / 0.38);
    const cx = THREE.MathUtils.lerp(0, gateX, Math.min(k * 1.6, 1));
    const cy = THREE.MathUtils.lerp(0.15, gateY + 0.05, Math.min(k * 1.6, 1));
    const sway = 1 - Math.min(k * 2, 1);
    camPos.set(cx + pointer.x * 0.35 * sway + Math.sin(t * 0.35) * 0.05, cy - pointer.y * 0.22 * sway + Math.cos(t * 0.3) * 0.04, z);
    camera.position.lerp(camPos, first ? 1 : 0.12);
    look.set(THREE.MathUtils.lerp(gateX * 0.08, gateX, Math.min(k * 1.4, 1)), THREE.MathUtils.lerp(0.05, gateY, Math.min(k * 1.4, 1)), z - 8);
    camera.lookAt(look);
    setInside(camera.position.z < zFront - 0.05);

    // gate tilt toward pointer + drag spin with inertia
    if (!drag.active) drag.rot *= 0.93;
    gate.rotation.y = THREE.MathUtils.lerp(gate.rotation.y, pointer.x * 0.22 + drag.rot, 0.08);
    gate.rotation.x = THREE.MathUtils.lerp(gate.rotation.x, pointer.y * 0.06, 0.08);
    gate.position.y = gateY + Math.sin(t * 0.8) * 0.04;

    floaters.forEach((f) => {
      f.s.position.y += f.speed * dt;
      if (f.s.position.y > f.range[1]) f.s.position.y = f.range[0];
      f.s.position.x = f.x + Math.sin(t * 0.5 + f.phase) * 0.12;
      (f.s.material as THREE.SpriteMaterial).rotation += f.spin * dt;
    });
    escapees.forEach((e, i) => {
      e.s.position.y = e.base.y + Math.sin(t * 1.1 + e.phase) * e.amp;
      e.s.position.x = e.base.x + Math.cos(t * 0.7 + i) * e.amp * 0.6;
    });
    const u = (skyMat as THREE.ShaderMaterial).uniforms;
    u.uTime.value = t;
    // map the pointer onto the part of the painting seen through the gate
    const kk = (camZ0 + 16) / camZ0;
    const tx = 0.5 + (gateX * kk - sky.position.x) / PW + pointer.x * 0.07;
    const ty = 0.5 + (0.15 + (gateY - 0.15) * kk - sky.position.y) / PH - pointer.y * 0.06;
    u.uMouse.value.x += (tx - u.uMouse.value.x) * 0.08;
    u.uMouse.value.y += (ty - u.uMouse.value.y) * 0.08;
    stir = Math.max(0, stir - dt * 0.6);
    u.uStir.value = stir;

    renderer.render(scene, camera);
    if (first) {
      first = false;
      root.classList.add('is-ready');
    }
  };

  if (reduce) {
    // one still frame, no fly-through
    root.classList.add('is-static');
    const still = () => { frameFn(); };
    THREE.DefaultLoadingManager.onLoad = still;
    still();
  } else {
    renderer.setAnimationLoop(frameFn);
  }
}
