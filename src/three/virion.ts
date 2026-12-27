// The particle on the home page, drawn live with three.js. Its shape is an illustration: not to scale, colours made up.
// This module and three.js are loaded in the browser only, after the page is readable (see components/home).
import {
  BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DoubleSide, Euler, FrontSide, Group, IcosahedronGeometry, InstancedMesh, LinearSRGBColorSpace,
  Matrix3, Matrix4, Mesh, Object3D, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShaderMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
  type Side,
} from "three";
import shape from "./virion.json";

/** s: spike directions, m: small proteins, v: spike mesh (position, normal, shade), i: its triangles. */
type Shape = { s: number[]; m: number[]; v: number[]; i: number[] };
const DATA = shape as unknown as Shape;

const NOISE = `
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}
float gn(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
`;
const VERT = `
attribute float ao; attribute float hgt;
uniform float cut; uniform vec3 cutDir; uniform float mode;
varying vec3 vN, vV, vO; varying float vAo, vH;
void main(){
  vec3 p = position, n = normal; vAo = ao; vH = hgt;
  mat4 m = modelViewMatrix;
  #ifdef USE_INSTANCING
    vec3 dir = normalize(instanceMatrix[3].xyz);
    float hide = mode > .5 ? smoothstep(cos(cut + .12), cos(cut + .02), dot(dir, cutDir)) : 0.;
    p *= 1. - hide;
    m = modelViewMatrix * instanceMatrix;
    vO = (instanceMatrix * vec4(p, 1.)).xyz;
  #else
    vO = p;
  #endif
  vec4 mv = m * vec4(p, 1.);
  vN = normalize(mat3(m) * n); vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `${NOISE}
uniform vec3 lo, hi, rimC; uniform float rimK, bumpS, bumpF, cut, shell, glow; uniform vec3 cutDir;
uniform mat3 rot;
varying vec3 vN, vV, vO; varying float vAo, vH;
float hf(vec3 p){ return gn(p*bumpF)*.6 + gn(p*bumpF*2.3)*.28; }
void main(){
  if (shell > .5 && cut > .001 && dot(normalize(vO), cutDir) > cos(cut)) discard;
  vec3 N = normalize(vN), V = normalize(vV); if (!gl_FrontFacing) N = -N;
  if (bumpS > 0.) {
    float e = .35/bumpF, h = hf(vO); vec3 g = vec3(hf(vO+vec3(e,0,0))-h, hf(vO+vec3(0,e,0))-h, hf(vO+vec3(0,0,e))-h)/e;
    g = rot*g; N = normalize(N - bumpS*smoothstep(0., .55, dot(N, V))*(g - N*dot(g, N)));
  }
  vec3 base = mix(lo, hi, vH);
  float nv = clamp(dot(N, V), 0., 1.);
  vec3 K = normalize(vec3(-.55, .62, .56)), B = normalize(vec3(.8, .3, -.45)), F = normalize(vec3(.15, -.8, .5));
  float k = clamp((dot(N, K)+.25)/1.25, 0., 1.), b = clamp((dot(N, B)+.35)/1.35, 0., 1.), f = clamp((dot(N, F)+.4)/1.4, 0., 1.);
  float ao = mix(.12, 1., pow(vAo, 1.25));
  vec3 c = base*(k*k*1.75*vec3(1.,1.,.97) + b*b*.95*vec3(.45,1.,.85) + f*.20*vec3(.30,.70,1.1) + .09*vec3(.7,1.,1.15))*ao;
  c += base*pow(clamp(dot(V, -normalize(B + N*.4)), 0., 1.), 3.)*.5*ao;                 // light through thin parts
  float sp = pow(clamp(dot(N, normalize(K+V)), 0., 1.), 26.); c += mix(vec3(1.), hi*2., .6)*sp*(shell > .5 ? .05 : .13)*ao;
  c += rimC*pow(1.-nv, 2.6)*rimK*mix(.5, 1., ao);                                       // electron-microscope edge
  c += base*glow;
  c = c/(1.+max(max(c.r,c.g),c.b)*.22)*1.12;
  gl_FragColor = vec4(pow(clamp(c,0.,1.), vec3(1./2.2)), 1.);
}`;
const EDGE_VERT = `uniform float cut; varying vec2 u; varying vec3 vN;
void main(){ u = uv; float a = uv.x*6.28318, r = mix(.9, 1.008, uv.y); vec3 p = r*vec3(sin(cut)*cos(a), sin(cut)*sin(a), cos(cut));
  vN = normalMatrix*vec3(-cos(cut)*cos(a), -cos(cut)*sin(a), sin(cut)); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`;
// Cut edge: two rows of lipid heads with tails between them.
const EDGE_FRAG = `
uniform vec3 lo, hi; varying vec2 u; varying vec3 vN;
void main(){
  float a = u.x*150., r = u.y; float row = min(abs(r-.14), abs(r-.86));
  float head = smoothstep(.145, .10, length(vec2((fract(a)-.5)*.36, row)));
  float tail = smoothstep(.35, .15, abs(fract(a*2.)-.5))*step(.22, r)*step(r, .78);
  vec3 c = mix(lo*.55, hi*.42, tail*.8); c = mix(c, hi, head); c *= .8 + .25*normalize(vN).y;
  gl_FragColor = vec4(pow(clamp(c,0.,1.), vec3(1./2.2)), 1.);
}`;

const tint = (hex: string) => {
  const c = new Color(hex);
  return new Vector3(c.r, c.g, c.b);
};
/** Direction in which the particle opens. */
export const OPENS = new Vector3(-0.12, 0.3, 0.95).normalize();

const shade = (g: BufferGeometry, ao: number, height: number) => {
  const n = g.attributes.position.count;
  g.setAttribute("ao", new BufferAttribute(new Float32Array(n).fill(ao), 1));
  g.setAttribute("hgt", new BufferAttribute(new Float32Array(n).fill(height), 1));
  return g;
};
const points = (list: number[]) => Array.from({ length: list.length / 3 }, (_, i) => new Vector3(list[i * 3], list[i * 3 + 1], list[i * 3 + 2]).normalize());

type Look = { lo: string; hi: string; rim?: string; rimK?: number; bump?: number; bumpSize?: number; shell?: boolean; hide?: boolean; glow?: number; side?: Side };

/** Outer shell with soft shadows where the spikes stand. */
function envelopeGeometry(spikes: Vector3[], detail: number) {
  const g = new IcosahedronGeometry(1, detail);
  const at = g.attributes.position;
  const normal = g.attributes.normal;
  const ao = new Float32Array(at.count);
  const height = new Float32Array(at.count);
  const v = new Vector3();
  for (let i = 0; i < at.count; i++) {
    v.fromBufferAttribute(at, i).normalize();
    let o = 0;
    for (const s of spikes) {
      const q = v.distanceToSquared(s);
      if (q < 0.12) o += Math.exp(-q / 0.012) * 0.75 + Math.exp(-q / 0.05) * 0.28;
    }
    ao[i] = Math.max(0, 1 - o);
    height[i] = 0.5 + 0.5 * Math.sin(v.x * 4 + v.y * 3) * Math.cos(v.z * 5);
    const w = 1 + 0.018 * Math.sin(v.x * 3.1 + v.z * 2.2) * Math.cos(v.y * 3.7 - v.x * 1.3) + 0.008 * Math.sin(v.y * 8 + v.z * 7);
    at.setXYZ(i, v.x * w, v.y * w, v.z * w);
    normal.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute("ao", new BufferAttribute(ao, 1));
  g.setAttribute("hgt", new BufferAttribute(height, 1));
  return g;
}

function spikeGeometry() {
  const n = DATA.v.length / 7;
  const at = new Float32Array(n * 3);
  const normal = new Float32Array(n * 3);
  const ao = new Float32Array(n);
  const height = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) {
      at[i * 3 + j] = DATA.v[i * 7 + j] / 2000;
      normal[i * 3 + j] = DATA.v[i * 7 + 3 + j] / 127;
    }
    ao[i] = DATA.v[i * 7 + 6] / 127;
    height[i] = Math.min(1, Math.max(0, (at[i * 3 + 2] - 0.04) / 0.24));
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(at, 3));
  g.setAttribute("normal", new BufferAttribute(normal, 3));
  g.setAttribute("ao", new BufferAttribute(ao, 1));
  g.setAttribute("hgt", new BufferAttribute(height, 1));
  g.setIndex(DATA.i);
  return g;
}

function build(inside: boolean, detail: number) {
  const group = new Group();
  const shared = { cut: { value: 0 }, cutDir: { value: OPENS }, rot: { value: new Matrix3() } };
  const inner: Object3D[] = [];
  const material = (o: Look) =>
    new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: o.side ?? FrontSide,
      uniforms: {
        ...shared,
        lo: { value: tint(o.lo) },
        hi: { value: tint(o.hi) },
        rimC: { value: tint(o.rim ?? "#c9fff0") },
        rimK: { value: o.rimK ?? 0.5 },
        bumpS: { value: o.bump ?? 0 },
        bumpF: { value: o.bumpSize ?? 10 },
        shell: { value: o.shell ? 1 : 0 },
        mode: { value: o.hide ? 1 : 0 },
        glow: { value: o.glow ?? 0 },
      },
    });
  const spikes = points(DATA.s);
  group.add(new Mesh(envelopeGeometry(spikes, detail), material({ lo: "#04705a", hi: "#0b9c7b", rim: "#8ff5d6", rimK: 0.42, bump: 0.062, bumpSize: 17, shell: true })));

  const Z = new Vector3(0, 0, 1);
  const plant = (g: BufferGeometry, look: Look, spots: Vector3[], spin = false, size: (i: number) => number = () => 1) => {
    const mesh = new InstancedMesh(g, material({ ...look, hide: true }), spots.length);
    const o = new Object3D();
    const turn = new Quaternion();
    mesh.frustumCulled = false;
    spots.forEach((s, i) => {
      o.position.copy(s).multiplyScalar(0.985);
      o.quaternion.setFromUnitVectors(Z, s).multiply(turn.setFromAxisAngle(Z, spin ? (i * 2.4) % 6.283 : 0));
      o.scale.setScalar(size(i));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    group.add(mesh);
  };
  plant(spikeGeometry(), { lo: "#00614b", hi: "#52eabd", rim: "#b9ffe8", rimK: 0.4, bump: 0.012, bumpSize: 40 }, spikes, true, (i) => 0.92 + 0.16 * (((i * 7919) % 97) / 97));
  const small = points(DATA.m);
  plant(shade(new SphereGeometry(0.026, 14, 10), 1, 0.6), { lo: "#12b48c", hi: "#2fcfa6", rimK: 0.45 }, small.filter((_, i) => i % 9));
  plant(shade(new TorusGeometry(0.024, 0.013, 8, 14), 1, 0.6), { lo: "#7de8c8", hi: "#7de8c8", rimK: 0.4 }, small.filter((_, i) => i % 9 === 0));

  if (inside) {
    const lining = new Mesh(shade(new IcosahedronGeometry(0.9, 30), 0.55, 0.3), material({ lo: "#04604f", hi: "#0a8468", rim: "#0a8468", rimK: 0.1, bump: 0.04, bumpSize: 15, shell: true, side: BackSide }));
    const edge = new Mesh(
      new PlaneGeometry(1, 1, 180, 1),
      new ShaderMaterial({ side: DoubleSide, vertexShader: EDGE_VERT, fragmentShader: EDGE_FRAG, uniforms: { cut: shared.cut, lo: { value: tint("#0a8f73") }, hi: { value: tint("#c6fbe9") } } }),
    );
    edge.frustumCulled = false;
    edge.quaternion.setFromUnitVectors(Z, OPENS);

    // RNA wound with nucleocapsid protein: a helix that follows a knotted path.
    const knot = (t: number) =>
      new Vector3(Math.sin(3 * t + 0.4), Math.sin(4 * t + 1.9), Math.cos(5 * t)).multiplyScalar(0.36).add(new Vector3(Math.cos(2 * t), Math.sin(2 * t + 0.7), Math.sin(3 * t)).multiplyScalar(0.16));
    const raw = Array.from({ length: 400 }, (_, i) => knot((i / 400) * Math.PI * 2));
    const middle = raw.reduce((a, b) => a.add(b), new Vector3()).multiplyScalar(1 / 400);
    const reach = Math.max(...raw.map((q) => q.distanceTo(middle)));
    const path = (t: number) => knot(t).sub(middle).multiplyScalar(0.71 / reach);
    const N = 2600;
    const TURNS = 150;
    const up = new Vector3(0.31, 0.9, 0.2);
    const coil = Array.from({ length: N }, (_, i) => {
      const t = (i / N) * Math.PI * 2;
      const c = path(t);
      const along = path(t + 0.002).sub(c).normalize();
      const u = new Vector3().crossVectors(along, up).normalize();
      const w = new Vector3().crossVectors(along, u);
      const q = (i / N) * TURNS * Math.PI * 2;
      return c.addScaledVector(u, Math.cos(q) * 0.082).addScaledVector(w, Math.sin(q) * 0.082);
    });
    const rna = new Mesh(shade(new TubeGeometry(new CatmullRomCurve3(coil, true), 5200, 0.0085, 6, true), 0.9, 1), material({ lo: "#d6ffe9", hi: "#eafff4", rimK: 0.2, glow: 0.25 }));
    const BEADS = 1400;
    const beads = new InstancedMesh(shade(new SphereGeometry(0.029, 12, 9), 1, 0.5), material({ lo: "#13a37f", hi: "#13a37f", rim: "#b9ffe8", rimK: 0.6, bump: 0.01, bumpSize: 60 }), BEADS);
    const o = new Object3D();
    beads.frustumCulled = false;
    for (let i = 0; i < BEADS; i++) {
      const k = Math.floor((i / BEADS) * N);
      o.position.copy(coil[k]).lerp(path((k / N) * Math.PI * 2), 0.36);
      o.scale.setScalar(0.85 + 0.3 * (((i * 31) % 17) / 17));
      o.updateMatrix();
      beads.setMatrixAt(i, o.matrix);
    }
    inner.push(lining, edge, rna, beads);
    group.add(...inner);
  }
  return { group, inner, shared };
}

/** True when the browser can draw this with its graphics chip. Software drawing would be too slow, so the still picture stays. */
export function canDraw() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** Points on the model, in its own units, for the labels. */
const nearSpike = (x: number, y: number, z: number) => {
  const to = new Vector3(x, y, z);
  return points(DATA.s).reduce((a, b) => (b.dot(to) > a.dot(to) ? b : a)).multiplyScalar(1.22);
};
const SIDE = new Vector3().crossVectors(OPENS, new Vector3(0, 1, 0)).normalize().negate();
export const anchor = {
  spike: () => nearSpike(0.72, 0.5, 0.48),
  envelope: () => new Vector3(0.7, 0.16, 0.7),
  edge: (cut: number) => new Vector3().copy(OPENS).multiplyScalar(Math.cos(cut)).addScaledVector(SIDE, Math.sin(cut)).multiplyScalar(0.955),
  rna: () => new Vector3(0.22, -0.1, 0.55),
};

export type Spot = { x: number; y: number; r: number };
export type View = {
  width: number;
  height: number;
  rx: number;
  ry: number;
  cut: number;
  drag: boolean;
  /** Radius of the particle in the scene, to judge depth. */
  size: number;
  /** Ask for a new frame although nothing moved. */
  dirty: boolean;
  project: (p: Vector3) => { x: number; y: number; depth: number };
};
export type Options = {
  /** Also build what is inside the shell. */
  inside?: boolean;
  /** Element that takes the drag. */
  hit: HTMLElement;
  /** Middle and radius of the particle in CSS pixels, for a canvas of w x h. */
  place: (w: number, h: number) => Spot;
  tilt: { x: number; z: number };
  /** Turning speed at rest, radians per second. */
  spin: number;
  /** Return to the starting tilt after a drag. */
  settle?: boolean;
  still: () => boolean;
  step?: (v: View, dt: number) => void;
  onFrame?: (v: View) => void;
  onLost: () => void;
};

/** Starts drawing into the canvas and returns a function that stops and frees everything. */
export function mount(canvas: HTMLCanvasElement, o: Options): () => void {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = LinearSRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 50);
  camera.position.z = 10;
  const model = build(Boolean(o.inside), window.innerWidth <= 760 ? 30 : 44);
  scene.add(model.group);

  const point = new Vector3();
  const v: View = {
    width: 1, height: 1, rx: o.tilt.x, ry: 0, cut: 0, drag: false, size: 1, dirty: true,
    project: (p) => {
      point.copy(p).applyMatrix4(model.group.matrixWorld);
      const depth = point.z - model.group.position.z;
      point.project(camera);
      return { x: ((point.x + 1) / 2) * v.width, y: ((1 - point.y) / 2) * v.height, depth };
    },
  };
  let vx = 0;
  let vy = 0;
  let frame = 0;
  let last = 0;
  let seen = false;
  let dead = false;
  const euler = new Euler();
  const matrix = new Matrix4();
  const drawn = { rx: NaN, ry: NaN, cut: NaN };

  const draw = () => {
    if (!v.dirty && drawn.rx === v.rx && drawn.ry === v.ry && drawn.cut === v.cut) return;
    v.dirty = false;
    Object.assign(drawn, { rx: v.rx, ry: v.ry, cut: v.cut });
    const p = o.place(v.width, v.height);
    const hh = Math.tan((12 * Math.PI) / 180) * 10;
    const ww = (hh * v.width) / v.height;
    v.size = (p.r / (v.height / 2)) * hh;
    model.group.position.set(((p.x / v.width) * 2 - 1) * ww, (1 - (p.y / v.height) * 2) * hh, 0);
    model.group.scale.setScalar(v.size);
    model.group.quaternion.setFromEuler(euler.set(v.rx, v.ry, o.tilt.z, "XYZ"));
    model.shared.cut.value = v.cut;
    for (const part of model.inner) part.visible = v.cut > 0.02;
    model.group.updateMatrixWorld();
    model.shared.rot.value.setFromMatrix4(matrix.makeRotationFromQuaternion(model.group.quaternion));
    renderer.render(scene, camera);
    o.onFrame?.(v);
  };
  const tick = (now: number) => {
    frame = 0;
    if (dead || !seen) return;
    const real = Math.min(0.3, (now - last) / 1000 || 0.016);
    const dt = Math.min(0.05, real);
    last = now;
    if (!v.drag) {
      if (o.still()) vx = vy = 0;
      else {
        vy += (o.spin - vy) * dt * 1.6;
        vx *= 1 - dt * 2;
        if (o.settle) v.rx += (o.tilt.x - v.rx) * dt * 0.5;
      }
      v.ry += vy * dt;
      v.rx += vx * dt;
    }
    o.step?.(v, real);
    draw();
    frame = requestAnimationFrame(tick);
  };
  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    v.width = w;
    v.height = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    v.dirty = true;
    draw();
  };
  // Only draws while the canvas is on the screen.
  const eye = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  });
  const fit = new ResizeObserver(size);
  size();
  eye.observe(canvas);
  fit.observe(canvas);

  let px = 0;
  let py = 0;
  let pt = 0;
  const down = (e: PointerEvent) => {
    if (e.button || (e.target as HTMLElement).closest("a,button")) return;
    const r = canvas.getBoundingClientRect();
    const p = o.place(v.width, v.height);
    if (Math.hypot(e.clientX - r.left - p.x, e.clientY - r.top - p.y) > p.r * 1.3) return;
    v.drag = true;
    px = e.clientX;
    py = e.clientY;
    pt = e.timeStamp;
    o.hit.setPointerCapture(e.pointerId);
    o.hit.dataset.drag = "1";
  };
  const move = (e: PointerEvent) => {
    if (!v.drag) return;
    const dx = (e.clientX - px) * 0.007;
    const dy = (e.clientY - py) * 0.005;
    const dt = Math.max(0.008, (e.timeStamp - pt) / 1000);
    px = e.clientX;
    py = e.clientY;
    pt = e.timeStamp;
    v.ry += dx;
    if (e.pointerType === "mouse") v.rx = Math.max(-1.3, Math.min(1.3, v.rx + dy));
    vy = Math.max(-3, Math.min(3, dx / dt));
    vx = 0;
  };
  const up = () => {
    v.drag = false;
    delete o.hit.dataset.drag;
  };
  const stop = () => {
    if (dead) return;
    dead = true;
    if (frame) cancelAnimationFrame(frame);
    eye.disconnect();
    fit.disconnect();
    up();
    o.hit.removeEventListener("pointerdown", down);
    o.hit.removeEventListener("pointermove", move);
    o.hit.removeEventListener("pointerup", up);
    o.hit.removeEventListener("pointercancel", up);
    canvas.removeEventListener("webglcontextlost", lost);
    scene.traverse((x) => {
      if (x instanceof Mesh) {
        x.geometry.dispose();
        x.material.dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
  };
  const lost = () => {
    stop();
    o.onLost();
  };
  o.hit.addEventListener("pointerdown", down);
  o.hit.addEventListener("pointermove", move);
  o.hit.addEventListener("pointerup", up);
  o.hit.addEventListener("pointercancel", up);
  canvas.addEventListener("webglcontextlost", lost);
  return stop;
}
