/**
 * HERO — a white window, open in a dusk sky.
 * The sky and the window are paintings from the studio's moodboard, upscaled for sharp screens.
 * Through the window hangs Van Gogh's Starry Night (1889, public domain), alive: the paint flows, the stars twinkle,
 * the sky ripples wherever the cursor moves, and a tap sends out a ring.
 * Scroll: through the window and into the great swirl — it winds up and opens on light — down a corridor lettered
 * "upgate" (the real wordmark) and "creative", and out into the painting again, all around you now.
 * Everything beyond the opening is drawn through a stencil portal, so it only exists inside the window.
 */
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── the window painting (hero/window.webp, 2572 × 2764) ── */
const WIN_W = 2.3;
const WIN_H = (WIN_W * 2764) / 2572;
const wx = (u: number) => (u - 0.5) * WIN_W; // texture uv (top-left origin) → window-local units
const wy = (v: number) => (0.5 - v) * WIN_H;
// the opening, tucked just under the frame
const OPENING: [number, number][] = [[0.0917, 0.106], [0.8441, 0.0356], [0.8441, 0.8933], [0.0917, 0.8933]];
const ENTRY = { x: wx(0.344), y: wy(0.473) }; // a clear patch of the opening, between the casement and the plant
const FLY = { x: wx(0.3299), y: wy(0.3698), w: 0.1357 * WIN_W, h: 0.1201 * WIN_H }; // the painted butterfly

/* ── the night beyond the window: The Starry Night (art/starry.webp, 1280 × 1014) ── */
const STARRY_AR = 1280 / 1014;
const SWIRL = { u: 0.43, v: 0.6 }; // the great swirl (uv, bottom-left origin): the way in
const NIGHT_D = 2.4; // how far behind the window it hangs
const NIGHT_W = 4.2, NIGHT_H = NIGHT_W / STARRY_AR; // its size at rest; it grows as you near it
const NIGHT_EXT = 3; // the plane runs on past the canvas edges into soft night
const DIVE = { x: ENTRY.x, y: ENTRY.y }; // the swirl, right behind the clear pane as seen from the start (set by layout)

/* ── the corridor and the painting ── */
const TW = 4.4, TH = 3.4; // corridor cross-section
const ZC0 = -(NIGHT_D + 0.12); // it starts just behind the swirl
const Z1 = -30; // its far wall
const EW = 2.2, ER = EW / 2, ELEG = 1.8; // the way out, an arch in the far wall
const EY0 = -(ELEG + ER) / 2;
const END_Z = Z1 - 2.1; // where the camera comes to rest
const ZP = END_Z - 26; // the painting
const D_EXIT = Z1 + 1.2 - ZP; // camera → painting as it starts to leave the corridor
const PW = 26, PH = PW / 1.262;

const NOISE = /* glsl */ `
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }`;
const VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/** The Starry Night, alive: the paint flows, the moon pulses, the stars twinkle, the cursor stirs ripples and a tap
 *  sends out a ring. With EXTEND the canvas runs on into a soft night, and its great swirl can wind up and open. */
const STARRY_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTex; uniform float uTime; uniform vec2 uMouse; uniform float uStir; uniform vec3 uDrop;
  uniform float uExt; uniform float uSpin; uniform float uHole;
  ${NOISE}
  const vec2 AR = vec2(${STARRY_AR.toFixed(4)}, 1.0);
  const vec2 SW = vec2(${SWIRL.u}, ${SWIRL.v});
  vec2 mirror(vec2 x){ return 1.0 - abs(mod(x, 2.0) - 1.0); }
  void main(){
    float t = uTime;
    vec2 uv = (vUv - 0.5) * uExt + 0.5; // painting uv; past 0..1 lies the night
    vec2 d0 = (uv - SW) * AR; float r0 = length(d0);
    // the great swirl winds up as you come near
    float a = uSpin * (2.4 + 0.5 * sin(t * 1.3)) * exp(-r0 * 2.6);
    uv = SW + mat2(cos(a), sin(a), -sin(a), cos(a)) * d0 / AR;
    // the paint flows
    float tt = t * 0.05;
    vec2 q = uv * 5.0;
    vec2 flow = vec2(noise(q + vec2(tt, -tt)) - 0.5, noise(q * 1.6 + vec2(-tt * 1.4, tt) + 7.0) - 0.5) * 0.010;
    vec2 ds = uv - SW;
    flow += vec2(-ds.y, ds.x) * (0.06 + 0.04 * sin(t * 0.3)) * exp(-length(ds) * 7.0);
    vec2 dm = uv - vec2(0.87, 0.86);
    flow += dm * 0.05 * sin(t * 0.7) * exp(-length(dm) * 14.0);
    // ripples wherever the cursor moves…
    vec2 dc = (uv - uMouse) * AR; float md = length(dc);
    flow += dc / (md + 0.001) / AR * (0.004 + 0.012 * uStir) * sin(md * 64.0 - t * 4.0) * exp(-md * 8.0);
    // …and a ring wherever it taps
    float age = t - uDrop.z;
    vec2 dd = (uv - uDrop.xy) * AR; float dr = length(dd); float ring = dr - age * 0.3;
    flow += dd / (dr + 0.001) / AR * 0.012 * sin(ring * 70.0) * exp(-ring * ring * 150.0) * exp(-age * 1.2) * step(0.0, age);
    vec2 su = uv + flow;
    float beyond = max(max(-su.x, su.x - 1.0), max(-su.y, su.y - 1.0));
    vec3 col = texture2D(uTex, mirror(su), clamp(beyond * 10.0, 0.0, 4.0)).rgb;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float star = smoothstep(0.32, 0.75, lum) * smoothstep(0.45, 0.75, uv.y) * step(beyond, 0.0);
    col += col * star * 0.5 * (0.5 + 0.5 * sin(t * 2.0 + uv.x * 37.0 + uv.y * 21.0));
    vec3 night = vec3(0.012, 0.025, 0.125);
    float alpha = 1.0;
    #ifdef EXTEND
      col = mix(col, night, smoothstep(0.0, 0.5, beyond) * 0.8);
      // the way in: the swirl opens on light
      if (uHole > 0.0) {
        float n = noise(vec2(atan(d0.y, d0.x) * 2.0 + t * 0.7, r0 * 6.0 - t * 0.9));
        float R = uHole * (0.82 + 0.36 * n);
        float w = 0.012 + uHole * 0.1;
        float glow = exp(-pow((r0 - R) / w, 2.0));
        col = mix(col, vec3(1.0, 0.95, 0.8), glow * 0.9);
        alpha = max(smoothstep(R - w * 0.5, R + w * 0.2, r0), glow * 0.85);
      }
    #else
      float edge = smoothstep(0.0, 0.04, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
      col = mix(night, col, edge);
    #endif
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * alpha, alpha);
  }`;

/** An arch outline: up the left side, over the top, down the right. */
function archOutline(r: number, leg: number, y0: number, n = 120) {
  const pts: { x: number; y: number }[] = [];
  const L = 2 * leg + Math.PI * r;
  for (let i = 0; i <= n; i++) {
    const s = (i / n) * L;
    if (s < leg) pts.push({ x: -r, y: y0 + s });
    else if (s < leg + Math.PI * r) {
      const a = Math.PI - (s - leg) / r;
      pts.push({ x: Math.cos(a) * r, y: y0 + leg + Math.sin(a) * r });
    } else pts.push({ x: r, y: y0 + leg - (s - leg - Math.PI * r) });
  }
  return pts;
}

function archShape(r: number, leg: number, y0: number) {
  const s = new THREE.Shape();
  s.moveTo(-r, y0);
  s.lineTo(-r, y0 + leg);
  s.absarc(0, y0 + leg, r, Math.PI, 0, true);
  s.lineTo(r, y0);
  s.lineTo(-r, y0);
  return s;
}

/** Monotone cubic through [x, y] keys (Fritsch–Carlson): smooth, and it never overshoots. */
function monotone(keys: [number, number][]) {
  const n = keys.length;
  const xs = keys.map((k) => k[0]), ys = keys.map((k) => k[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
      m[i] = k * a * d[i];
      m[i + 1] = k * b * d[i];
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

function init(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas.hero__canvas')!;
  const sticky = root.querySelector<HTMLElement>('.hero__sticky')!;
  const base = root.dataset.base || '/';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = window.matchMedia('(max-width: 760px)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
  } catch {
    root.classList.add('no-webgl', 'is-static');
    return;
  }
  // without motion the statement stays below the window; with it, it waits over the painting
  const insideEl = root.querySelector<HTMLElement>('[data-hero-inside]');
  if (reduce) root.classList.add('is-static');
  else if (insideEl) {
    sticky.append(insideEl);
    insideEl.classList.add('is-live');
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf7f4fb, 6, 40);
  const FOV0 = 30;
  const camera = new THREE.PerspectiveCamera(FOV0, 1, 0.05, 220);
  let fovIn = FOV0;

  const gate = new THREE.Group(); // placed by layout()
  const spin = new THREE.Group(); // turns with the pointer / a drag
  gate.add(spin);
  scene.add(gate);

  // the paintings are drawn as they are: no colour conversion in, none out
  const loader = new THREE.TextureLoader();
  const tex = (path: string, premultiply = false) => {
    const t = loader.load(base + path);
    t.anisotropy = Math.min(8, maxAniso);
    t.premultiplyAlpha = premultiply;
    return t;
  };

  /* ── everything beyond the window is stencilled ── */
  const inner: THREE.Material[] = [];
  const stencilled = <T extends THREE.Material>(m: T): T => {
    m.stencilWrite = true;
    m.stencilRef = 1;
    m.stencilFunc = THREE.EqualStencilFunc;
    m.stencilFail = THREE.KeepStencilOp;
    m.stencilZFail = THREE.KeepStencilOp;
    m.stencilZPass = THREE.KeepStencilOp;
    inner.push(m);
    return m;
  };

  /* ── the sky: a painted dusk, its clouds slowly breathing ── */
  const SKIES = {
    l: { path: 'hero/sky-l.webp', img: 3608 / 3039, moon: [0.4357, 0.3091] },
    p: { path: 'hero/sky-p.webp', img: 1804 / 3998, moon: [0.42, 0.375] },
  } as const;
  const skyTex: { l?: THREE.Texture; p?: THREE.Texture } = {};
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      uTex: { value: null },
      uSpan: { value: new THREE.Vector2(1, 1) },
      uCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uImg: { value: 1 },
      uMoon: { value: new THREE.Vector2(0.42, 0.3) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uSpan; uniform vec2 uCenter; uniform float uImg; uniform vec2 uMoon; uniform float uTime;
      ${NOISE}
      void main(){
        vec2 uv = uCenter + (vec2(vUv.x, 1.0 - vUv.y) - 0.5) * uSpan; // image uv, top-left origin
        vec2 px = vec2(uImg, 1.0);
        float md = length((uv - uMoon) * px);
        float t = uTime * 0.035;
        vec2 q = uv * px * 3.2;
        vec2 flow = vec2(noise(q + vec2(t, -t * 0.6)) - 0.5, noise(q * 1.4 + vec2(-t * 0.8, t) + 9.0) - 0.5);
        uv += flow * 0.009 * smoothstep(0.02, 0.07, md); // the clouds drift; the moon holds still
        vec3 col = texture2D(uTex, vec2(uv.x, 1.0 - uv.y)).rgb;
        col += vec3(1.0, 0.94, 0.99) * exp(-md * md / 0.0022) * (0.12 + 0.05 * sin(uTime * 0.9));
        gl_FragColor = vec4(col, 1.0);
      }`,
    depthTest: false,
    depthWrite: false,
  });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  scene.add(sky);
  let skyKey: 'l' | 'p' | null = null;
  const skyBase = { cx: 0.5, cy: 0.5, sx: 1, sy: 1 };

  /* ── the portal: writes stencil 1 inside the opening ── */
  const mask = new THREE.Mesh(
    new THREE.ShapeGeometry(new THREE.Shape(OPENING.map(([u, v]) => new THREE.Vector2(wx(u), wy(v))))),
    new THREE.MeshBasicMaterial({
      colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1,
      stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
    })
  );
  mask.renderOrder = 1;
  spin.add(mask);

  /* ── the window itself: frame, casement, sill, a plant breathing in the breeze ── */
  const winMat = new THREE.ShaderMaterial({
    uniforms: { uTex: { value: tex(isSmall ? 'hero/window-s.webp' : 'hero/window.webp', true) }, uTime: { value: 0 } },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform sampler2D uTex; uniform float uTime;
      void main(){
        vec2 uv = vUv;
        float v = 1.0 - uv.y;
        float leaf = smoothstep(0.40, 0.48, uv.x) * (1.0 - smoothstep(0.78, 0.84, uv.x)) * (1.0 - smoothstep(0.30, 0.70, v)) * smoothstep(0.05, 0.12, v);
        uv.x += sin(uTime * 1.1 + v * 6.0) * 0.0018 * leaf * (1.0 - v);
        vec4 c = texture2D(uTex, uv); // premultiplied
        if (c.a < 0.003) discard;
        gl_FragColor = c;
      }`,
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(WIN_W, WIN_H), winMat);
  win.renderOrder = 6;
  spin.add(win);

  // the butterfly from the painting, set free
  const flyMat = new THREE.ShaderMaterial({
    uniforms: { uTex: { value: tex('hero/fly.webp', true) }, uFlap: { value: 1 }, uAlpha: { value: 1 } },
    vertexShader: /* glsl */ `varying vec2 vUv; uniform float uFlap; void main(){ vUv = uv; vec3 p = position; p.x *= uFlap; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uTex; uniform float uAlpha;
      void main(){ vec4 c = texture2D(uTex, vUv) * uAlpha; if (c.a < 0.003) discard; gl_FragColor = c; }`,
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const fly = new THREE.Mesh(new THREE.PlaneGeometry(FLY.w, FLY.h), flyMat);
  fly.renderOrder = 7;
  fly.position.set(FLY.x, FLY.y, 0.06);
  spin.add(fly);

  /* ── The Starry Night, alive: the same canvas through the window and at the end of the corridor ── */
  const paintTex = loader.load(`${base}art/starry.webp`);
  paintTex.colorSpace = THREE.SRGBColorSpace;
  paintTex.anisotropy = Math.min(8, maxAniso);
  const starry = (extend: boolean) =>
    stencilled(
      new THREE.ShaderMaterial({
        defines: extend ? { EXTEND: 1 } : {},
        uniforms: {
          uTex: { value: paintTex },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(SWIRL.u, SWIRL.v) },
          uStir: { value: 0 },
          uDrop: { value: new THREE.Vector3(0.5, 0.5, -99) },
          uExt: { value: extend ? NIGHT_EXT : 1 },
          uSpin: { value: 0 },
          uHole: { value: 0 },
        },
        vertexShader: VERT,
        fragmentShader: STARRY_FRAG,
        transparent: extend,
        premultipliedAlpha: true,
        depthWrite: false,
      })
    );

  // through the window: the night, pinned at its great swirl so it can grow around it
  const nightMat = starry(true);
  const nightRig = new THREE.Group();
  const nightMesh = new THREE.Mesh(new THREE.PlaneGeometry(NIGHT_W * NIGHT_EXT, NIGHT_H * NIGHT_EXT), nightMat);
  nightMesh.position.set(-(SWIRL.u - 0.5) * NIGHT_W, -(SWIRL.v - 0.5) * NIGHT_H, 0);
  nightMesh.renderOrder = 3.5;
  nightRig.add(nightMesh);
  spin.add(nightRig);

  /* ── the corridor ── */
  const tunnel = new THREE.Group();
  tunnel.position.set(DIVE.x, DIVE.y, 0);
  spin.add(tunnel);
  const basis = (right: THREE.Vector3, up: THREE.Vector3) => {
    const nrm = new THREE.Vector3().crossVectors(right, up);
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, nrm));
  };
  const R_LEFT = basis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0));
  const R_RIGHT = basis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
  const R_CEIL = basis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0));
  const R_FLOOR = basis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0));
  // lettering across the floor / ceiling, reading left-to-right as you fly in
  const R_FLOOR_X = basis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1));
  const R_CEIL_X = basis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1));
  const wallTex = (() => {
    const c = document.createElement('canvas');
    c.width = 8;
    c.height = 256;
    const g = c.getContext('2d')!;
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, '#dcd3ee');
    grd.addColorStop(0.12, '#ffffff');
    grd.addColorStop(0.88, '#ffffff');
    grd.addColorStop(1, '#dcd3ee');
    g.fillStyle = grd;
    g.fillRect(0, 0, 8, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const len = ZC0 - Z1, mid = (ZC0 + Z1) / 2;
  const wall = (w: number, h: number, color: number, quat: THREE.Quaternion, p: THREE.Vector3) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), stencilled(new THREE.MeshBasicMaterial({ color, map: wallTex })));
    m.quaternion.copy(quat);
    m.position.copy(p);
    m.renderOrder = 2;
    tunnel.add(m);
  };
  wall(len, TH, 0xf6f3fc, R_LEFT, new THREE.Vector3(-TW / 2, 0, mid));
  wall(len, TH, 0xf6f3fc, R_RIGHT, new THREE.Vector3(TW / 2, 0, mid));
  wall(len, TW, 0xede7f8, R_CEIL, new THREE.Vector3(0, TH / 2, mid));
  wall(len, TW, 0xe3dcf2, R_FLOOR, new THREE.Vector3(0, -TH / 2, mid));

  // the far wall, with an arched way out into the painting
  const far = new THREE.Shape();
  far.moveTo(-TW / 2, -TH / 2);
  far.lineTo(TW / 2, -TH / 2);
  far.lineTo(TW / 2, TH / 2);
  far.lineTo(-TW / 2, TH / 2);
  far.lineTo(-TW / 2, -TH / 2);
  far.holes.push(archShape(ER, ELEG, EY0));
  const farWall = new THREE.Mesh(new THREE.ShapeGeometry(far, 48), stencilled(new THREE.MeshBasicMaterial({ color: 0xede7f8 })));
  farWall.position.z = Z1;
  farWall.renderOrder = 2;
  tunnel.add(farWall);
  const exitRim = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archOutline(ER, ELEG, EY0, 100).map((q) => new THREE.Vector3(q.x, q.y, Z1 + 0.01))), 160, 0.025, 8),
    stencilled(new THREE.MeshBasicMaterial({ color: 0x6d4bc3, fog: false }))
  );
  exitRim.renderOrder = 3;
  tunnel.add(exitRim);

  /* ── beyond: The Starry Night again, all around you now ── */
  const paintMat = starry(false);
  const painting = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), paintMat);
  painting.renderOrder = 1.5;
  tunnel.add(painting);
  // deep night beyond the canvas edges, should anyone peek past them
  const night = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), stencilled(new THREE.MeshBasicMaterial({ color: 0x1d2c63, fog: false, depthWrite: false })));
  night.position.z = ZP - 1;
  night.renderOrder = 1.4;
  tunnel.add(night);

  /* ── "upgate" along the walls: the real wordmark, drawn from the brand sprite ── */
  const drawWordmark = (d: string, hPx: number) => {
    const c = document.createElement('canvas');
    const s = hPx / 290;
    c.width = Math.ceil(910 * s);
    c.height = hPx;
    const g = c.getContext('2d')!;
    g.scale(s, s);
    const facet = (pts: number[], from: string, to: string) => {
      const xs = pts.filter((_, i) => i % 2 === 0), ys = pts.filter((_, i) => i % 2 === 1);
      const lg = g.createLinearGradient(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
      lg.addColorStop(0, from);
      lg.addColorStop(1, to);
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
      g.closePath();
      g.fill();
    };
    facet([152, 6, 110, 65, 152, 52], '#4b51d9', '#6d4bc3');
    facet([152, 6, 152, 52, 194, 65], '#8a6fd6', '#b35aa8');
    g.fillStyle = '#1c194e';
    g.fill(new Path2D(d));
    const dg = g.createLinearGradient(846, 168, 888, 210);
    dg.addColorStop(0, '#6d4bc3');
    dg.addColorStop(1, '#b35aa8');
    g.fillStyle = dg;
    g.beginPath();
    g.arc(867, 189, 20.5, 0, Math.PI * 2);
    g.fill();
    return c;
  };
  const drawWord = (text: string, hPx: number, color: string) => {
    const c = document.createElement('canvas');
    const g = c.getContext('2d')!;
    const font = `italic 340 ${Math.round(hPx * 1.02)}px "Fraunces Variable", Georgia, serif`;
    g.font = font;
    c.width = Math.ceil(g.measureText(text).width + hPx * 0.2);
    c.height = hPx;
    g.font = font;
    g.fillStyle = color;
    g.fillText(text, hPx * 0.1, hPx * 0.78);
    return c;
  };
  const texOf = (cv: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return stencilled(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  };
  // along a side wall: H tall, stretched along the corridor so it reads at a glance
  const along = (cv: HTMLCanvasElement, H: number, stretch: number, quat: THREE.Quaternion, at: (z: number) => THREE.Vector3, start: number, gap: number) => {
    const mat = texOf(cv);
    const L = ((H * cv.width) / cv.height) * stretch;
    const geo = new THREE.PlaneGeometry(L, H);
    for (let z = start; z - L > Z1 + 0.6; z -= L + gap) {
      const m = new THREE.Mesh(geo, mat);
      m.quaternion.copy(quat);
      m.position.copy(at(z - L / 2));
      m.renderOrder = 3;
      tunnel.add(m);
    }
  };
  // across the floor / ceiling: W wide, drawn long like road lettering so it reads from a glancing angle
  const across = (cv: HTMLCanvasElement, W: number, stretch: number, quat: THREE.Quaternion, y: number, zs: number[]) => {
    const mat = texOf(cv);
    const H = ((W * cv.height) / cv.width) * stretch;
    const geo = new THREE.PlaneGeometry(W, H);
    zs.forEach((z) => {
      const m = new THREE.Mesh(geo, mat);
      m.quaternion.copy(quat);
      m.position.set(0, y, z);
      m.renderOrder = 3;
      tunnel.add(m);
    });
  };
  const hPx = isSmall ? 220 : 320;
  let built = false;
  const buildWords = (d: string | null) => {
    if (built) return;
    built = true;
    const word = d ? drawWordmark(d, hPx) : drawWord('upgate', hPx, '#1c194e');
    along(word, TH * 0.56, 1.3, R_LEFT, (z) => new THREE.Vector3(-TW / 2 + 0.01, 0.04, z), ZC0 - 0.6, 1.6);
    along(word, TH * 0.56, 1.3, R_RIGHT, (z) => new THREE.Vector3(TW / 2 - 0.01, 0.04, z), ZC0 - 4.9, 1.6);
    const cr = drawWord('creative', hPx, '#6d4bc3');
    across(cr, TW * 0.8, 2.6, R_FLOOR_X, -TH / 2 + 0.01, [-7.5, -14.5, -21.5, -27.5]);
    across(cr, TW * 0.8, 2.6, R_CEIL_X, TH / 2 - 0.01, [-11, -18, -25]);
    if (inside) setInside(true, true);
    if (reduce) frameFn();
  };
  const wordmark = fetch(`${base}brand/upgate-sprite.svg`)
    .then((r) => r.text())
    .then((s) => s.match(/ d="([^"]+)"/)?.[1] ?? null)
    .catch(() => null);
  const fontReady = document.fonts.load('italic 340 100px "Fraunces Variable"').catch(() => null);
  Promise.all([wordmark, fontReady]).then(([d]) => buildWords(d));
  setTimeout(() => wordmark.then((d) => buildWords(d)), 3500); // never wait on a slow font forever

  /* ── layout ── */
  const hint = root.querySelector<HTMLElement>('.hero__hint');
  const dragHint = root.querySelector<HTMLElement>('.hero__drag');
  const copy = root.querySelector<HTMLElement>('.hero__content');
  const header = document.querySelector<HTMLElement>('[data-header]');
  let gateX = 0, gateY = 0, camZ0 = 9, portrait = false, lookY0 = 0.05;
  let zPath = (p: number) => camZ0 + p * 0;
  const project = (x: number, y: number) => {
    const cam = camera.clone();
    cam.fov = FOV0;
    cam.position.set(0, 0.15, camZ0);
    cam.lookAt(gateX * 0.08, lookY0, camZ0 - 8);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const v = new THREE.Vector3(x + gateX, y + gateY, 0).project(cam);
    return { x: ((v.x + 1) / 2) * sticky.clientWidth, y: ((1 - v.y) / 2) * sticky.clientHeight };
  };
  const box = { L: 0, R: 0, T: 0, B: 0 };
  const placeNotes = () => {
    const w = sticky.clientWidth, h = sticky.clientHeight;
    const c = project(0, 0);
    const pts = [[-WIN_W / 2, -WIN_H / 2], [WIN_W / 2, -WIN_H / 2], [-WIN_W / 2, WIN_H / 2], [WIN_W / 2, WIN_H / 2]].map(([x, y]) => project(x, y));
    const L = Math.min(...pts.map((q) => q.x)), R = Math.max(...pts.map((q) => q.x));
    const T = Math.min(...pts.map((q) => q.y)), B = Math.max(...pts.map((q) => q.y));
    Object.assign(box, { L, R, T, B });
    sticky.style.setProperty('--gx', `${((c.x / w) * 100).toFixed(1)}%`);
    sticky.style.setProperty('--gy', `${((c.y / h) * 100).toFixed(1)}%`);
    sticky.style.setProperty('--gh', `${(B - T).toFixed(0)}px`);
    if (portrait) return;
    [hint, dragHint].forEach((el) => el && Object.assign(el.style, { right: 'auto', bottom: 'auto' }));
    if (hint) {
      hint.style.translate = '-50% 0';
      hint.style.left = `${(L + R) / 2}px`;
      hint.style.top = `${Math.min(B + 2, h - 44)}px`;
    }
    if (dragHint) {
      dragHint.style.left = `${R + 6}px`;
      dragHint.style.top = `${T + (B - T) * 0.36}px`;
      dragHint.style.visibility = w - R < 120 ? 'hidden' : '';
    }
  };
  const fitPainting = () => {
    // cover the screen from the corridor's mouth to the end, with room to look around
    const tanH = Math.tan(THREE.MathUtils.degToRad(fovIn / 2));
    const vh = 2 * D_EXIT * tanH, vw = vh * camera.aspect;
    const s = Math.max((1.1 * vw) / PW, (1.2 * vh) / PH);
    painting.scale.set(s, s, 1);
    const cu = portrait ? 0.36 : 0.5, cv = portrait ? 0.56 : 0.6;
    painting.position.set(-(cu - 0.5) * PW * s, -(cv - 0.5) * PH * s, ZP);
  };
  const fitSky = (w: number, h: number) => {
    const key = portrait ? 'p' : 'l';
    const S = SKIES[key];
    if (skyKey !== key) {
      skyKey = key;
      skyTex[key] ??= tex(S.path);
      skyMat.uniforms.uTex.value = skyTex[key];
      skyMat.uniforms.uImg.value = S.img;
      skyMat.uniforms.uMoon.value.set(S.moon[0], S.moon[1]);
    }
    const view = w / h, zoom = portrait ? 1.3 : 1.06;
    const sx = view > S.img ? 1 / zoom : view / S.img / zoom;
    const sy = view > S.img ? S.img / view / zoom : 1 / zoom;
    // the moon sits up in the gap between the words and the window (top left on phones)
    const want = portrait ? [0.24, 0.17] : [0.47, 0.18];
    skyBase.sx = sx;
    skyBase.sy = sy;
    skyBase.cx = THREE.MathUtils.clamp(S.moon[0] - (want[0] - 0.5) * sx, sx / 2, 1 - sx / 2);
    skyBase.cy = THREE.MathUtils.clamp(S.moon[1] - (want[1] - 0.5) * sy, sy / 2, 1 - sy / 2);
    // the CSS sky underneath shows the same view, so the hand-over is seamless
    const iw = w / sx, ih = iw / S.img;
    sticky.style.backgroundSize = `${iw.toFixed(0)}px ${ih.toFixed(0)}px`;
    sticky.style.backgroundPosition = `${(-(skyBase.cx - sx / 2) * iw).toFixed(0)}px ${(-(skyBase.cy - sy / 2) * ih).toFixed(0)}px`;
  };
  const layout = () => {
    const w = sticky.clientWidth;
    const h = sticky.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 760 ? 1.6 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    portrait = camera.aspect < 1;
    lookY0 = portrait ? 0.15 : 0.05;
    fovIn = portrait ? 58 : 34; // a wider eye inside, so the lettered walls stay in view on phones
    const tanH = Math.tan(THREE.MathUtils.degToRad(FOV0 / 2));
    const sr = sticky.getBoundingClientRect();
    const top = (header ? header.getBoundingClientRect().bottom - sr.top : 70) + 10;
    if (portrait) {
      const bottom = copy ? copy.getBoundingClientRect().top - sr.top - 10 : h * 0.62;
      const band = Math.max(bottom - top, h * 0.3);
      const frac = Math.min((band / h) * 0.96, ((0.88 * w) / h) * (WIN_H / WIN_W));
      camZ0 = WIN_H / (frac * 2 * tanH);
      const centerPx = top + band / 2;
      gateX = 0;
      gateY = (1 - (2 * centerPx) / h) * camZ0 * tanH + 0.15;
    } else {
      // the window stands between the words and the right edge, a little over half the screen tall
      const copyR = copy ? Math.max(...[...copy.children].map((el) => el.getBoundingClientRect().right)) - sr.left : w * 0.45;
      const left = Math.max(copyR + 28, w * 0.5), right = w - Math.max(28, w * 0.045);
      const avail = Math.max(0.2, (right - left) / w);
      camZ0 = Math.max(WIN_H / (2 * tanH * 0.66), WIN_W / (2 * tanH * camera.aspect * avail));
      gateX = (((left + right) / 2 / w) - 0.5) * 2 * camZ0 * tanH * camera.aspect;
      const centerPx = (top + h) / 2;
      gateY = (1 - (2 * centerPx) / h) * camZ0 * tanH + 0.12;
    }
    gate.position.set(gateX, gateY, 0);
    // the great swirl hangs right behind the clear pane, as seen from where you start
    const k = (camZ0 + NIGHT_D) / camZ0, cx = -gateX, cy = 0.15 - gateY;
    DIVE.x = cx + (ENTRY.x - cx) * k;
    DIVE.y = cy + (ENTRY.y - cy) * k + 0.15; // a touch high, so the canvas's top edge clears the opening
    nightRig.position.set(DIVE.x, DIVE.y, -NIGHT_D);
    tunnel.position.set(DIVE.x, DIVE.y, 0);
    zPath = monotone([
      [0, camZ0],
      [0.03, camZ0],
      [0.17, camZ0 - (camZ0 - 0.6) * 0.3],
      [0.3, 0.6],
      [0.35, -0.5],
      [0.47, -(NIGHT_D + 0.35)],
      [0.84, Z1 + 1.2],
      [0.94, Z1 - 1.6],
      [1, END_Z],
    ]);
    camera.fov = FOV0;
    camera.updateProjectionMatrix();
    fitPainting();
    fitSky(w, h);
    placeNotes();
  };
  layout();
  new ResizeObserver(() => {
    layout();
    if (reduce) frameFn(); // a resize clears the canvas
  }).observe(sticky);

  /* ── interaction ── */
  const pointer = { x: 0, y: 0 };
  const drag = { active: false, startX: 0, rot: 0 };
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  // stir the paint exactly under the cursor: the night through the window, then the painting at the end
  const nightUv = new THREE.Vector2(SWIRL.u, SWIRL.v);
  const paintUv = new THREE.Vector2(0.45, 0.6);
  const aim = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const end = camera.position.z < -NIGHT_D;
    const hit = ray.intersectObject(end ? painting : nightMesh, false)[0];
    if (!hit || !hit.uv) return null;
    if (end) return { mat: paintMat, uv: paintUv.copy(hit.uv) };
    return { mat: nightMat, uv: nightUv.set((hit.uv.x - 0.5) * NIGHT_EXT + 0.5, (hit.uv.y - 0.5) * NIGHT_EXT + 0.5) };
  };
  let stir = 0, lastPX = 0, lastPY = 0;
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    stir = Math.min(1, stir + (Math.abs(e.clientX - lastPX) + Math.abs(e.clientY - lastPY)) / 600);
    lastPX = e.clientX;
    lastPY = e.clientY;
    if (drag.active) {
      drag.rot = THREE.MathUtils.clamp(drag.rot + (e.clientX - drag.startX) * 0.004, -0.6, 0.6);
      drag.startX = e.clientX;
    }
    aim(e.clientX, e.clientY);
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => {
    drag.active = true;
    drag.startX = e.clientX;
    root.classList.add('is-dragging');
  });
  // a tap drops a ring into the paint
  sticky.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('a, button')) return;
    const hit = aim(e.clientX, e.clientY);
    if (hit) hit.mat.uniforms.uDrop.value.set(hit.uv.x, hit.uv.y, clock.getElapsed());
  });
  window.addEventListener('pointerup', () => {
    drag.active = false;
    root.classList.remove('is-dragging');
  });

  /* ── scroll ── */
  const state = { p: 0 };
  const flyers = root.querySelectorAll<HTMLElement>('[data-hero-fly]');
  if (!reduce) {
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(state, { p: 1, duration: 1 }, 0);
    flyers.forEach((el) => tl.to(el, { yPercent: -18, opacity: 0, duration: 0.12 }, 0.012));
    if (insideEl) tl.fromTo(insideEl, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.875);
    ScrollTrigger.create({
      trigger: root.querySelector('.hero__track'),
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.7,
      animation: tl,
    });
  }

  let inside = false;
  function setInside(v: boolean, force = false) {
    if (v === inside && !force) return;
    inside = v;
    inner.forEach((m) => {
      m.stencilWrite = !v;
      m.needsUpdate = true;
    });
    mask.visible = win.visible = fly.visible = sky.visible = !v;
    if (v) canvas.removeAttribute('data-cursor');
    else canvas.setAttribute('data-cursor', 'drag');
    root.classList.toggle('is-inside', v);
  }

  /* ── render loop ── */
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const smooth = (x: number) => x * x * (3 - 2 * x);
  const lerp = THREE.MathUtils.lerp;
  const clock = new THREE.Timer();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  let visible = true;
  let first = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 }).observe(sticky);
  const flyPrev = { x: FLY.x, tilt: 0 };

  const frameFn = () => {
    if (!visible || document.hidden) return;
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsed();
    const p = state.p;

    // the window → into the swirl → down the corridor → out into the painting
    const a = clamp01((p - 0.03) / 0.27);
    const c = smooth(clamp01(a * 1.3));
    const sway = 1 - c;
    const r = smooth(clamp01((p - 0.31) / 0.12));
    const rLook = smooth(clamp01((p - 0.28) / 0.12));
    const ex = gateX + ENTRY.x, ey = gateY + ENTRY.y, dx = gateX + DIVE.x, dy = gateY + DIVE.y;
    const leaving = smooth(clamp01((p - 0.78) / 0.08));
    const inPainting = smooth(clamp01((p - 0.86) / 0.08));
    camPos.set(
      lerp(0, lerp(ex, dx, r), c) + pointer.x * 0.35 * sway + Math.sin(t * 0.35) * 0.05 * sway,
      lerp(0.15, lerp(ey, dy, r), c) - pointer.y * 0.22 * sway + Math.cos(t * 0.3) * 0.04 * sway,
      zPath(p)
    );
    camera.position.lerp(camPos, first ? 1 : 0.12);
    const lookAround = 0.8 * c * (1 - leaving) + 0.35 * inPainting;
    look.set(
      lerp(gateX * 0.08, lerp(ex, dx, rLook), c) + pointer.x * lookAround,
      lerp(lookY0, lerp(ey, dy, rLook), c) - pointer.y * lookAround * 0.6,
      camera.position.z - 8
    );
    camera.lookAt(look);
    const fov = lerp(FOV0, fovIn, smooth(clamp01((p - 0.2) / 0.14)));
    if (Math.abs(fov - camera.fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    setInside(camera.position.z < 0.3);

    if (!drag.active) drag.rot *= 0.93;
    spin.rotation.y = lerp(spin.rotation.y, (pointer.x * 0.1 + drag.rot) * sway, 0.08);
    spin.rotation.x = lerp(spin.rotation.x, pointer.y * 0.04 * sway, 0.08);
    gate.position.y = gateY + Math.sin(t * 0.7) * 0.035 * sway;

    // the sky leans in as you approach, and drifts with the pointer
    const zoom = 1 + 0.18 * c;
    const sx = skyBase.sx / zoom, sy = skyBase.sy / zoom;
    skyMat.uniforms.uSpan.value.set(sx, sy);
    skyMat.uniforms.uCenter.value.set(
      THREE.MathUtils.clamp(skyBase.cx + pointer.x * 0.01 + (portrait ? 0 : 0.04 * c), sx / 2, 1 - sx / 2),
      THREE.MathUtils.clamp(skyBase.cy + pointer.y * 0.008, sy / 2, 1 - sy / 2)
    );
    skyMat.uniforms.uTime.value = t;
    winMat.uniforms.uTime.value = t;

    // the night grows around its swirl as you come near; the swirl winds up, then opens on light
    const grow = 1 + 0.9 * smooth(clamp01((p - 0.08) / 0.3));
    nightRig.scale.set(grow, grow, 1);
    const nu = nightMat.uniforms;
    nu.uSpin.value = smooth(clamp01((p - 0.27) / 0.16));
    const dn = Math.max(0, camera.position.z + NIGHT_D); // how far the night is now
    const q = clamp01((p - 0.355) / 0.085);
    const holeScreen = 3.2 * Math.pow(q, 2.2) * dn * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    nu.uHole.value = Math.max(holeScreen, smooth(clamp01((p - 0.425) / 0.025)) * 3) / (NIGHT_H * grow);
    nu.uMouse.value.lerp(nightUv, 0.08);

    // the butterfly flutters by the casement, then flies in ahead of you
    const k = smooth(clamp01((p - 0.015) / 0.22));
    const ix = FLY.x + Math.sin(t * 0.8) * 0.13 + Math.sin(t * 2.3) * 0.025;
    const iy = FLY.y + Math.cos(t * 1.05) * 0.08 + Math.sin(t * 3.1) * 0.02;
    const fx = lerp(ix, ENTRY.x + 0.15, k);
    fly.position.set(fx, lerp(iy, ENTRY.y + 0.25, k), lerp(0.06, -2.2, k));
    flyPrev.tilt += (THREE.MathUtils.clamp((fx - flyPrev.x) * 60, -0.45, 0.45) - flyPrev.tilt) * 0.1;
    flyPrev.x = fx;
    fly.rotation.z = -flyPrev.tilt;
    flyMat.uniforms.uFlap.value = 0.22 + 0.78 * Math.abs(Math.cos(t * (9 + 6 * k)));
    flyMat.uniforms.uAlpha.value = 1 - smooth(clamp01((p - 0.22) / 0.07));

    paintMat.uniforms.uMouse.value.lerp(paintUv, 0.08);
    stir = Math.max(0, stir - dt * 0.6);
    for (const m of [nightMat, paintMat]) {
      m.uniforms.uTime.value = t;
      m.uniforms.uStir.value = stir;
    }

    renderer.render(scene, camera);
    if (first) {
      first = false;
      root.classList.add('is-ready');
    }
  };

  if (reduce) {
    THREE.DefaultLoadingManager.onLoad = frameFn;
    frameFn();
  } else {
    renderer.setAnimationLoop(frameFn);
  }
}

// run last, so every module-level constant above is initialised
const heroRoot = document.querySelector<HTMLElement>('[data-hero-gate]');
if (heroRoot) init(heroRoot);
