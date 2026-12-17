/**
 * HERO GATE — an archway made of clouds.
 * Through it runs a corridor whose walls are lettered "upgate" (the real wordmark) and "creative";
 * at its far end waits Van Gogh's Starry Night (1889, public domain), alive.
 * Scroll: the clouds part, the camera flies through the arch, down the corridor and out into the painting.
 * Everything beyond the arch is drawn through a stencil portal, so it only exists inside the opening.
 */
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── dimensions (gate-local units; the opening is centred on 0,0) ── */
const IW = 1.7;
const IR = IW / 2;
const LEG = 1.75;
const IH = LEG + IR;
const Y0 = -IH / 2; // bottom of the opening
const TW = 4.4, TH = 3.4; // corridor cross-section
const Z1 = -30; // the corridor's far wall
const EW = 2.2, ER = EW / 2, ELEG = 1.8; // the way out, an arch in the far wall
const EY0 = -(ELEG + ER) / 2;
const END_Z = Z1 - 2.1; // where the camera comes to rest
const ZP = END_Z - 26; // the painting
const D_EXIT = Z1 + 1.2 - ZP; // camera → painting as it starts to leave the corridor
const PW = 26, PH = PW / 1.262;

/* ── a small seeded value noise, for the cloud texture ── */
function makeNoise(seed = 7) {
  const P = new Uint8Array(512);
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const perm = [...Array(256).keys()].sort(() => rnd() - 0.5);
  for (let i = 0; i < 512; i++) P[i] = perm[i & 255];
  const h = (x: number, y: number) => P[(P[x & 255] + y) & 511] / 255;
  const n = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => 0.5 * n(x, y) + 0.3 * n(x * 2.1, y * 2.1) + 0.2 * n(x * 4.3, y * 4.3);
}

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Four cumulus puffs in a 2×2 atlas, painted in a canvas: billowy edges, sunny tops, lavender undersides. */
function cloudAtlas() {
  const S = 192;
  const c = document.createElement('canvas');
  c.width = c.height = S * 2;
  const g = c.getContext('2d')!;
  const img = g.createImageData(S * 2, S * 2);
  const px = img.data;
  const fbm = makeNoise(11);
  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let v = 0; v < 4; v++) {
    const blobs: number[][] = [];
    const nb = 8 + Math.floor(rnd() * 6);
    for (let i = 0; i < nb; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.2;
      blobs.push([0.5 + Math.cos(a) * r * 1.15, 0.56 + Math.sin(a) * r * 0.55, 0.12 + rnd() * 0.13]);
    }
    const D = new Float32Array(S * S);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const u = x / S, w = y / S;
        let d = 0;
        for (const [bx, by, br] of blobs) {
          const dx = (u - bx) / br, dy = (w - by) / br;
          const q = 1 - dx * dx - dy * dy;
          if (q > 0) d += q * q;
        }
        d *= 1 - 0.85 * sstep(0.66, 0.84, w); // a flatter base
        D[y * S + x] = d * (0.6 + 0.8 * fbm(u * 6 + v * 3.7, w * 6 + v * 1.3));
      }
    }
    const A = D.map((d) => sstep(0.05, 0.6, d)); // coverage
    const cov = (x: number, y: number) => (x < 0 || y < 0 || x >= S || y >= S ? 0 : A[(y | 0) * S + (x | 0)]);
    const ox = (v % 2) * S, oy = (v >> 1) * S;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const a = A[y * S + x];
        if (a <= 0) continue;
        // light from above: white where little cloud sits over a point, a soft lavender belly underneath
        let path = 0;
        for (let k = 1; k <= 4; k++) path += cov(x - k * S * 0.012, y - k * S * 0.05);
        const lit = 1 - sstep(1.6, 4, path);
        const i = ((oy + y) * S * 2 + ox + x) * 4;
        px[i] = 255 * (0.88 + 0.12 * lit);
        px[i + 1] = 255 * (0.87 + 0.13 * lit);
        px[i + 2] = 255 * (0.97 + 0.03 * lit);
        px[i + 3] = 255 * a;
      }
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.premultiplyAlpha = true; // no grey fringes in the mipmaps
  return t;
}

type Puff = { v: number; p: [number, number, number]; size: number; rot: number; spin: number; alpha: number; dir: [number, number, number]; col: [number, number, number] };

/** Camera-facing cloud puffs in one draw call; uOpen pushes them outward, so the clouds part. */
function cloudMesh(puffs: Puff[], tex: THREE.Texture) {
  puffs.sort((a, b) => a.p[2] - b.p[2]); // far ones first
  const geo = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1, 1);
  geo.index = quad.index;
  geo.setAttribute('position', quad.attributes.position);
  geo.setAttribute('uv', quad.attributes.uv);
  const n = puffs.length;
  const vv = new Float32Array(n), off = new Float32Array(n * 3), dat = new Float32Array(n * 4), dir = new Float32Array(n * 3), col = new Float32Array(n * 3);
  puffs.forEach((q, i) => {
    vv[i] = q.v;
    off.set(q.p, i * 3);
    dat.set([q.size, q.rot, q.spin, q.alpha], i * 4);
    dir.set(q.dir, i * 3);
    col.set(q.col, i * 3);
  });
  geo.setAttribute('aVar', new THREE.InstancedBufferAttribute(vv, 1));
  geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(off, 3));
  geo.setAttribute('aData', new THREE.InstancedBufferAttribute(dat, 4));
  geo.setAttribute('aDir', new THREE.InstancedBufferAttribute(dir, 3));
  geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(col, 3));
  geo.instanceCount = n;
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTex: { value: tex }, uTime: { value: 0 }, uOpen: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute float aVar; attribute vec3 aOffset; attribute vec4 aData; attribute vec3 aDir; attribute vec3 aColor;
      uniform float uTime; uniform float uOpen;
      varying vec2 vUv; varying vec3 vColor; varying float vAlpha;
      void main(){
        vUv = vec2(uv.x + mod(aVar, 2.0), uv.y + 1.0 - floor(aVar / 2.0)) * 0.5;
        float parting = clamp(length(aDir), 0.0, 1.0);
        float drift = sin(uTime * 0.25 + aOffset.x * 1.7 + aOffset.y) * 0.06;
        vec3 o = aOffset + vec3(drift, drift * 0.5, 0.0) + aDir * uOpen * (0.9 + aData.x);
        vec4 mv = modelViewMatrix * vec4(o, 1.0);
        float r = aData.y + sin(uTime * 0.1 + aOffset.x) * aData.z * 4.0;
        vec2 q = position.xy * aData.x * (1.0 + 0.4 * uOpen * parting);
        mv.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * q;
        gl_Position = projectionMatrix * mv;
        vColor = aColor;
        // fade right at the lens, and thin out as they part
        vAlpha = aData.w * smoothstep(0.25, 1.6, -mv.z) * (1.0 - 0.75 * uOpen * parting);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTex;
      varying vec2 vUv; varying vec3 vColor; varying float vAlpha;
      void main(){
        vec4 t = texture2D(uTex, vUv); // premultiplied
        float k = vAlpha;
        if (t.a * k < 0.004) discard;
        gl_FragColor = vec4(t.rgb * vColor * k, t.a * k);
      }`,
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return mesh;
}

/** An arch outline with outward normals: up the left side, over the top, down the right. */
function archOutline(r: number, leg: number, y0: number, n = 120) {
  const pts: { x: number; y: number; nx: number; ny: number }[] = [];
  const L = 2 * leg + Math.PI * r;
  for (let i = 0; i <= n; i++) {
    const s = (i / n) * L;
    if (s < leg) pts.push({ x: -r, y: y0 + s, nx: -1, ny: 0 });
    else if (s < leg + Math.PI * r) {
      const a = Math.PI - (s - leg) / r;
      pts.push({ x: Math.cos(a) * r, y: y0 + leg + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) });
    } else pts.push({ x: r, y: y0 + leg - (s - leg - Math.PI * r), nx: 1, ny: 0 });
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
  // without motion the statement stays below the gate; with it, it waits over the painting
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
  const skyG = new THREE.Group(); // the far clouds; never turn
  gate.add(spin, skyG);
  scene.add(gate);

  /* ── everything beyond the arch is stencilled ── */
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

  /* ── the portal mask: writes stencil 1 inside the arch ── */
  const mask = new THREE.Mesh(
    new THREE.ShapeGeometry(archShape(IR, LEG, Y0), 72),
    new THREE.MeshBasicMaterial({
      colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1,
      stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
    })
  );
  mask.renderOrder = 1;
  spin.add(mask);

  // a fine line of light traces the arch (the clouds drift over it)
  const outline = archOutline(IR, LEG, Y0, 140);
  const rimCurve = new THREE.CatmullRomCurve3(outline.map((q) => new THREE.Vector3(q.x, q.y, 0.01)));
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, fog: false });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false, fog: false });
  const rimLine = new THREE.Mesh(new THREE.TubeGeometry(rimCurve, 220, 0.01, 8), rimMat);
  const rimGlow = new THREE.Mesh(new THREE.TubeGeometry(rimCurve, 220, 0.03, 8), glowMat);
  rimLine.renderOrder = rimGlow.renderOrder = 4;
  spin.add(rimLine, rimGlow);

  /* ── clouds ── */
  const ctex = cloudAtlas();
  let seed = 21;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pick = () => Math.floor(rnd() * 4);
  const lav: [number, number, number] = [0.9, 0.88, 0.99];
  const white: [number, number, number] = [1, 1, 1];
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
  // cumulus heaped around the arch, heavier towards the base
  const ring: Puff[] = [];
  const RN = isSmall ? 100 : 150;
  for (let i = 0; i < RN; i++) {
    const q = outline[Math.floor(rnd() * outline.length)];
    const d = Math.pow(rnd(), 1.2) * 0.45 - 0.04;
    const y = q.y + q.ny * d;
    const low = THREE.MathUtils.clamp(0.55 - (y - Y0) / IH, 0, 1);
    ring.push({
      v: pick(),
      p: [q.x + q.nx * d, y, -0.2 + rnd() * 0.5],
      size: 0.5 + rnd() * 0.4 + d * 0.5 + low * 0.3,
      rot: (rnd() - 0.5) * 0.35,
      spin: (rnd() - 0.5) * 0.06,
      alpha: 0.85 + rnd() * 0.15,
      dir: [q.nx * (0.8 + rnd() * 0.4), q.ny * (0.8 + rnd() * 0.4), 0.25 * rnd()],
      col: mix(white, lav, low * 0.5 + rnd() * 0.12),
    });
  }
  // the bank of cloud the arch stands in
  const BN = isSmall ? 36 : 56;
  for (let i = 0; i < BN; i++) {
    const x = (rnd() + rnd() + rnd() - 1.5) * 2.0;
    ring.push({
      v: pick(),
      p: [x, Y0 - 0.1 + rnd() * 0.36 - Math.abs(x) * 0.08, -0.6 + rnd() * 1.4],
      size: 0.75 + rnd() * 0.7,
      rot: (rnd() - 0.5) * 0.3,
      spin: (rnd() - 0.5) * 0.05,
      alpha: 0.9 + rnd() * 0.1,
      dir: Math.abs(x) < 1.3 ? [x * 0.25, -0.12, 0.05] : [Math.sign(x) * (0.7 + rnd() * 0.5), -0.5, 0.3], // the floor under the arch stays put
      col: mix(white, lav, 0.15 + rnd() * 0.3),
    });
  }
  const clouds = cloudMesh(ring, ctex);
  clouds.renderOrder = 5;
  spin.add(clouds);

  // whole clouds drifting across the sky (kept clear of the corridor), and a few close ones to fly past
  const sky: Puff[] = [];
  const SN = isSmall ? 9 : 14;
  for (let i = 0; i < SN; i++) {
    let x = 0, y = 0;
    do {
      x = (rnd() - 0.5) * 24;
      y = -2.5 + rnd() * 7.5;
    } while (Math.abs(x) < TW / 2 + 3.2 && Math.abs(y) < TH / 2 + 1.8);
    const z = -18 + rnd() * 12, n = 4 + Math.floor(rnd() * 4), w = 1.6 + rnd() * 2.2, tint = 0.15 + rnd() * 0.35;
    for (let k = 0; k < n; k++) {
      const f = k / (n - 1) - 0.5;
      const hump = 0.5 - Math.abs(f);
      sky.push({ v: pick(), p: [x + f * w * 1.6, y + hump * 0.7 * rnd(), z + rnd() * 0.3], size: 1.4 + rnd() * 1.2 + hump * 1.4, rot: (rnd() - 0.5) * 0.3, spin: (rnd() - 0.5) * 0.02, alpha: 0.5 + rnd() * 0.25, dir: [0, 0, 0], col: mix(white, lav, tint) });
    }
  }
  for (let i = 0; i < (isSmall ? 6 : 10); i++) {
    const sx = i % 2 ? 1 : -1, sy = i % 4 < 2 ? 1 : -1;
    sky.push({ v: pick(), p: [sx * (1.5 + rnd() * 1.3), sy * (1.2 + rnd() * 0.8), 2 + rnd() * 3], size: 0.9 + rnd() * 0.7, rot: (rnd() - 0.5) * 0.3, spin: (rnd() - 0.5) * 0.04, alpha: 0.8 + rnd() * 0.2, dir: [0, 0, 0], col: mix(white, lav, sy < 0 ? 0.35 : 0.1) });
  }
  const skyClouds = cloudMesh(sky, ctex);
  skyClouds.renderOrder = 0;
  skyG.add(skyClouds);

  /* ── the corridor ── */
  const tunnel = new THREE.Group();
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
  const Z0 = -0.05;
  const len = Z0 - Z1, mid = (Z0 + Z1) / 2;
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

  /* ── beyond: The Starry Night, alive ── */
  const paintTex = new THREE.TextureLoader().load(`${base}art/starry.webp`);
  paintTex.colorSpace = THREE.SRGBColorSpace;
  paintTex.anisotropy = 8;
  const paintMat = stencilled(
    new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uTex: { value: paintTex }, uMouse: { value: new THREE.Vector2(0.45, 0.6) }, uStir: { value: 0 } },
      vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform float uTime; uniform sampler2D uTex; uniform vec2 uMouse; uniform float uStir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y); }
        void main(){
          vec2 uv = vUv;
          float t = uTime * 0.05;
          vec2 q = uv * 5.0;
          vec2 flow = vec2(noise(q + vec2(t, -t)) - 0.5, noise(q * 1.6 + vec2(-t * 1.4, t) + 7.0) - 0.5) * 0.010;
          vec2 d = uv - vec2(0.43, 0.6); float r = length(d);
          flow += vec2(-d.y, d.x) * (0.06 + 0.04 * sin(uTime * 0.3)) * exp(-r * 7.0);
          vec2 dm = uv - vec2(0.87, 0.86);
          flow += dm * 0.05 * sin(uTime * 0.7) * exp(-length(dm) * 14.0);
          vec2 dc = uv - uMouse; float md = length(dc);
          flow += (dc / (md + 0.001)) * (0.006 + 0.012 * uStir) * sin(md * 90.0 - uTime * 3.5) * exp(-md * 14.0);
          vec3 col = texture2D(uTex, uv + flow).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float star = smoothstep(0.32, 0.75, lum) * smoothstep(0.45, 0.75, uv.y);
          col += col * star * 0.5 * (0.5 + 0.5 * sin(uTime * 2.0 + uv.x * 37.0 + uv.y * 21.0));
          float edge = smoothstep(0.0, 0.04, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
          col = mix(vec3(0.012, 0.025, 0.125), col, edge);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,
      depthWrite: false,
    })
  );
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
    along(word, TH * 0.56, 1.3, R_LEFT, (z) => new THREE.Vector3(-TW / 2 + 0.01, 0.04, z), -0.7, 1.6);
    along(word, TH * 0.56, 1.3, R_RIGHT, (z) => new THREE.Vector3(TW / 2 - 0.01, 0.04, z), -5, 1.6);
    const cr = drawWord('creative', hPx, '#6d4bc3');
    across(cr, TW * 0.8, 2.6, R_FLOOR_X, -TH / 2 + 0.01, [-3.5, -11, -18.5, -26]);
    across(cr, TW * 0.8, 2.6, R_CEIL_X, TH / 2 - 0.01, [-7, -14.5, -22]);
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
  let gateX = 0, gateY = 0, camZ0 = 10, portrait = false, lookY0 = 0.05;
  const G_HALF_W = IR + 0.75, G_TOP = Y0 + IH + 0.7, G_BOT = Y0 - 0.55;
  const project = (x: number, y: number) => {
    const cam = camera.clone();
    cam.fov = FOV0;
    cam.position.set(0, 0.15, camZ0);
    cam.lookAt(gateX * 0.08, lookY0, camZ0 - 8);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const v = new THREE.Vector3(x + gateX, y + gateY, 0.3).project(cam);
    return { x: ((v.x + 1) / 2) * sticky.clientWidth, y: ((1 - v.y) / 2) * sticky.clientHeight };
  };
  const placeNotes = () => {
    const w = sticky.clientWidth, h = sticky.clientHeight;
    const c = project(0, 0);
    sticky.style.setProperty('--gx', `${((c.x / w) * 100).toFixed(1)}%`);
    sticky.style.setProperty('--gy', `${((c.y / h) * 100).toFixed(1)}%`);
    if (portrait) return;
    const pts = [[-G_HALF_W, G_BOT], [G_HALF_W, G_BOT], [-G_HALF_W, G_TOP], [G_HALF_W, G_TOP]].map(([x, y]) => project(x, y));
    const L = Math.min(...pts.map((p) => p.x)), R = Math.max(...pts.map((p) => p.x));
    const T = Math.min(...pts.map((p) => p.y)), B = Math.max(...pts.map((p) => p.y));
    [hint, dragHint].forEach((el) => el && Object.assign(el.style, { right: 'auto', bottom: 'auto' }));
    if (hint) {
      hint.style.translate = '-50% 0';
      hint.style.left = `${(L + R) / 2}px`;
      hint.style.top = `${Math.min(B + 4, h - 44)}px`;
    }
    if (dragHint) {
      dragHint.style.left = `${R + 10}px`;
      dragHint.style.top = `${T + (B - T) * 0.36}px`;
      dragHint.style.visibility = w - R < 130 ? 'hidden' : '';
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
    const GH = G_TOP - G_BOT, GC = (G_TOP + G_BOT) / 2;
    if (portrait) {
      const sr = sticky.getBoundingClientRect();
      const copyEl = root.querySelector<HTMLElement>('.hero__content');
      const header = document.querySelector<HTMLElement>('[data-header]');
      const top = (header ? header.getBoundingClientRect().bottom - sr.top : 70) + 10;
      const bottom = copyEl ? copyEl.getBoundingClientRect().top - sr.top - 10 : h * 0.62;
      const band = Math.max(bottom - top, h * 0.3);
      const frac = Math.min((band / h) * 0.98, ((0.86 * w) / h) * (GH / (2 * G_HALF_W)));
      camZ0 = GH / (frac * 2 * tanH);
      const centerPx = top + band / 2;
      const worldY = (1 - (2 * centerPx) / h) * camZ0 * tanH;
      gateX = 0;
      gateY = worldY + 0.15 - GC;
    } else {
      camZ0 = Math.max(9.2, GH / (2 * tanH * 0.8));
      gateX = w > 1100 ? 1.45 : 1.25;
      gateY = 0.02 - GC * 0.7;
    }
    gate.position.set(gateX, gateY, 0);
    camera.fov = FOV0;
    camera.updateProjectionMatrix();
    fitPainting();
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
  const uvTarget = new THREE.Vector2(0.45, 0.6);
  let stir = 0, lastPX = 0, lastPY = 0;
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    stir = Math.min(1, stir + (Math.abs(e.clientX - lastPX) + Math.abs(e.clientY - lastPY)) / 600);
    lastPX = e.clientX;
    lastPY = e.clientY;
    if (drag.active) {
      drag.rot = THREE.MathUtils.clamp(drag.rot + (e.clientX - drag.startX) * 0.005, -0.8, 0.8);
      drag.startX = e.clientX;
    }
    if (!inside) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(painting, false)[0];
    if (hit && hit.uv) uvTarget.copy(hit.uv);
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
    mask.visible = clouds.visible = skyClouds.visible = rimLine.visible = rimGlow.visible = !v;
    if (v) canvas.removeAttribute('data-cursor');
    else canvas.setAttribute('data-cursor', 'drag');
    root.classList.toggle('is-inside', v);
  }

  /* ── render loop ── */
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const smooth = (x: number) => x * x * (3 - 2 * x);
  const clock = new THREE.Timer();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  let visible = true;
  let first = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 }).observe(sticky);
  const cu = (clouds.material as THREE.ShaderMaterial).uniforms;
  const su = (skyClouds.material as THREE.ShaderMaterial).uniforms;

  const frameFn = () => {
    if (!visible || document.hidden) return;
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsed();
    const p = state.p;

    // the clouds part
    const open = smooth(clamp01((p - 0.04) / 0.24));
    cu.uOpen.value = open;
    cu.uTime.value = su.uTime.value = t;
    rimMat.opacity = 0.95 * (1 - open * 0.4);
    glowMat.opacity = 0.18 + 0.22 * Math.sin(open * Math.PI);

    // approach → corridor → out into the painting
    const a = clamp01((p - 0.04) / 0.28);
    let z: number;
    if (p < 0.32) z = THREE.MathUtils.lerp(camZ0, 0.6, a * a);
    else if (p < 0.82) {
      const tt = (p - 0.32) / 0.5;
      z = 0.6 + (Z1 + 1.2 - 0.6) * (tt * 0.8 + 0.2 * (1 - (1 - tt) * (1 - tt)));
    } else if (p < 0.94) {
      const te = (p - 0.82) / 0.12;
      z = Z1 + 1.2 - 2.8 * (1 - (1 - te) * (1 - te));
    } else z = THREE.MathUtils.lerp(Z1 - 1.6, END_Z, (p - 0.94) / 0.06);
    const c = smooth(clamp01(a * 1.4));
    const sway = 1 - c;
    const leaving = smooth(clamp01((p - 0.78) / 0.08));
    const inPainting = smooth(clamp01((p - 0.86) / 0.08));
    camPos.set(
      THREE.MathUtils.lerp(0, gateX, c) + pointer.x * 0.35 * sway + Math.sin(t * 0.35) * 0.05 * sway,
      THREE.MathUtils.lerp(0.15, gateY, c) - pointer.y * 0.22 * sway + Math.cos(t * 0.3) * 0.04 * sway,
      z
    );
    camera.position.lerp(camPos, first ? 1 : 0.12);
    const lookAround = 0.8 * c * (1 - leaving) + 0.35 * inPainting;
    look.set(
      THREE.MathUtils.lerp(gateX * 0.08, gateX, c) + pointer.x * lookAround,
      THREE.MathUtils.lerp(lookY0, gateY, c) - pointer.y * lookAround * 0.6,
      camera.position.z - 8
    );
    camera.lookAt(look);
    const fov = THREE.MathUtils.lerp(FOV0, fovIn, smooth(clamp01((p - 0.2) / 0.14)));
    if (Math.abs(fov - camera.fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    setInside(camera.position.z < 0.3);

    if (!drag.active) drag.rot *= 0.93;
    spin.rotation.y = THREE.MathUtils.lerp(spin.rotation.y, (pointer.x * 0.16 + drag.rot) * sway, 0.08);
    spin.rotation.x = THREE.MathUtils.lerp(spin.rotation.x, pointer.y * 0.05 * sway, 0.08);
    gate.position.y = gateY + Math.sin(t * 0.7) * 0.04 * sway;
    skyG.position.x = Math.sin(t * 0.03) * 0.8;

    const u = paintMat.uniforms;
    u.uTime.value = t;
    u.uMouse.value.lerp(uvTarget, 0.08);
    stir = Math.max(0, stir - dt * 0.6);
    u.uStir.value = stir;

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
