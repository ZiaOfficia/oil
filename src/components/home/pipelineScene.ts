import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * The 3D pipeline on the home page: wellhead, valve station, chemical dosing,
 * water treatment, port. `setProgress(0..1)` moves the camera along it and
 * pushes the fluid front down the pipe. Everything is built from primitives,
 * so there are no model files to download.
 */
export type PipelineScene = {
  setProgress(p: number): void;
  setPlaying(on: boolean): void;
  setVisible(on: boolean): void;
  dispose(): void;
};

type V3 = [number, number, number];

const SKY = 0x0b3b57;
const PIPE_Y = 1.3;
/** x position of each stop, and where the fluid front rests at that stop */
const STOPS = [0, 24, 48, 72, 98];
const FRONTS = [5, 29.5, 54, 79, 101];

const CAMERA: { pos: V3; look: V3 }[] = [
  { pos: [2.5, 4.2, 14], look: [-1.6, 2.7, 0] },
  { pos: [28, 4.4, 9], look: [24.6, 2.1, -0.6] },
  { pos: [43.5, 5, 11], look: [48.4, 1.9, -1.8] },
  { pos: [66, 9.5, 13], look: [73, 0.9, -4.5] },
  { pos: [90, 8.5, 20], look: [100, 2.8, -6] },
];

/** Scroll position in stops (0..4), holding still for a moment at each one. */
function toStops(p: number) {
  const f = THREE.MathUtils.clamp(p, 0, 1) * (STOPS.length - 1);
  const i = Math.min(Math.floor(f), STOPS.length - 2);
  return i + THREE.MathUtils.smoothstep(f - i, 0.18, 0.82);
}

function sample(values: number[], s: number) {
  const i = Math.min(Math.floor(s), values.length - 2);
  return THREE.MathUtils.lerp(values[i], values[i + 1], s - i);
}

export function createPipelineScene(host: HTMLElement, reducedMotion: boolean): PipelineScene {
  const small = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); // throws without WebGL
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY);
  const fog = new THREE.Fog(SKY, 22, 78);
  scene.fog = fog;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;
  room.dispose();
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xbfe6ff, 0x0a2a3a, 0.9));
  const sun = new THREE.DirectionalLight(0xfff1dc, 3);
  sun.castShadow = !small;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 18, bottom: -18, near: 1, far: 70 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  /* ---------- materials ---------- */
  const std = (color: number, metalness: number, roughness: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const steel = std(0xb9c6cf, 0.85, 0.32);
  const dark = std(0x24404f, 0.6, 0.5);
  const white = std(0xe8f0f3, 0.1, 0.5);
  const blue = std(0x0084d6, 0.25, 0.42);
  const green = std(0x18a50d, 0.25, 0.42);
  const ground = std(0x154660, 0, 0.95);
  const concrete = std(0x6d8593, 0, 0.9);
  const water = std(0x0a8fd0, 0.35, 0.14);
  const sea = std(0x07679a, 0.45, 0.24);
  const needleMat = std(0xc0281c, 0, 0.6);

  /* ---------- helpers ---------- */
  const cyl = (r1: number, r2: number, h: number, seg = 28, open = false) => new THREE.CylinderGeometry(r1, r2, h, seg, 1, open);
  const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);
  function add(geo: THREE.BufferGeometry, mat: THREE.Material, pos: V3, parent: THREE.Object3D = scene, rot: V3 = [0, 0, 0]) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  const UP = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  /** Place a unit-height cylinder between two points. */
  function span(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
    dir.subVectors(b, a);
    m.position.addVectors(a, b).multiplyScalar(0.5);
    m.scale.y = dir.length();
    m.quaternion.setFromUnitVectors(UP, dir.normalize());
  }
  function strut(a: V3, b: V3, r: number, mat: THREE.Material, parent: THREE.Object3D = scene) {
    const m = add(cyl(r, r, 1, 14), mat, [0, 0, 0], parent);
    span(m, new THREE.Vector3(...a), new THREE.Vector3(...b));
    return m;
  }
  function handwheel(r: number, mat: THREE.Material, pos: V3, parent: THREE.Object3D = scene) {
    const g = new THREE.Group();
    add(new THREE.TorusGeometry(r, r * 0.09, 12, 40), mat, [0, 0, 0], g, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 3; i++) add(cyl(r * 0.055, r * 0.055, r * 2, 10), mat, [0, 0, 0], g, [Math.PI / 2, 0, (i * Math.PI) / 3]);
    add(cyl(r * 0.16, r * 0.16, r * 0.3), steel, [0, 0, 0], g);
    g.position.set(...pos);
    parent.add(g);
    return g;
  }
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  function instances(geo: THREE.BufferGeometry, mat: THREE.Material, items: { p: V3; s?: V3; c?: number; q?: THREE.Quaternion }[]) {
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    const o = new THREE.Object3D();
    const colour = new THREE.Color();
    items.forEach((it, i) => {
      o.position.set(...it.p);
      o.scale.set(...(it.s ?? ([1, 1, 1] as V3)));
      o.quaternion.copy(it.q ?? new THREE.Quaternion());
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      if (it.c !== undefined) mesh.setColorAt(i, colour.set(it.c));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  /* ---------- ground and sea ---------- */
  add(new THREE.PlaneGeometry(400, 240), ground, [50, 0, -40], scene, [-Math.PI / 2, 0, 0]);
  add(new THREE.PlaneGeometry(160, 160), sea, [166, 0.04, -86.5], scene, [-Math.PI / 2, 0, 0]);
  add(box(60, 0.5, 1), concrete, [116, 0.2, -6.3]); // quay edge
  add(box(1, 0.5, 60), concrete, [86.2, 0.2, -36]);

  /* ---------- main pipe ---------- */
  const curve = new THREE.CatmullRomCurve3(
    [
      [0.3, PIPE_Y, 0], [6, PIPE_Y, 0], [11, PIPE_Y, 1.6], [16, PIPE_Y, 1.2], [20, PIPE_Y, 0], [29, PIPE_Y, 0], [35, PIPE_Y, -1.8],
      [40, PIPE_Y, -1.2], [44, PIPE_Y, 0], [53, PIPE_Y, 0], [59, PIPE_Y, 1.8], [65, PIPE_Y, 1.4], [70, PIPE_Y, 0.4], [80, PIPE_Y, 0.4],
      [87, PIPE_Y, -0.6], [94, PIPE_Y, 0], [101, PIPE_Y, 0],
    ].map((p) => new THREE.Vector3(...(p as V3))),
    false,
    "centripetal",
  );
  curve.arcLengthDivisions = 800;
  const samples = Array.from({ length: 801 }, (_, i) => curve.getPointAt(i / 800));
  const uAt = (x: number) => {
    const i = samples.findIndex((p) => p.x >= x);
    return i < 0 ? 1 : i / 800;
  };
  const fronts = FRONTS.map(uAt);
  fronts[fronts.length - 1] = 1.01;

  const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.2, roughness: 0.06, metalness: 0, clearcoat: 1, depthWrite: false });
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 420, 0.42, 26), glass);
  tube.renderOrder = 2;
  scene.add(tube);

  const fluid = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFront: { value: 0 },
      uA: { value: new THREE.Color(0x00a8ff) },
      uB: { value: new THREE.Color(0x2fdc20) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN; varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uFront; uniform vec3 uA, uB;
      varying vec2 vUv; varying vec3 vN; varying vec3 vView;
      void main() {
        float around = vUv.y * 6.28318;
        float edge = uFront + sin(around * 2.0 + uTime * 5.0) * 0.0009;
        if (vUv.x > edge) discard;
        float run = vUv.x * 101.0 - uTime * 2.6;
        float swirl = sin(run * 1.5 + sin(around + run * 0.35) * 1.5) * 0.5 + 0.5;
        float streak = smoothstep(0.72, 1.0, sin(run * 0.55 + around) * 0.5 + 0.5);
        vec3 col = mix(uA, uB, smoothstep(0.1, 0.9, swirl));
        col = mix(col, vec3(0.85, 1.0, 0.92), streak * 0.35);
        float facing = clamp(dot(normalize(vN), normalize(vView)), 0.0, 1.0);
        col *= 0.5 + 0.65 * facing;
        col += vec3(0.6, 1.0, 0.75) * smoothstep(0.012, 0.0, edge - vUv.x) * 0.7;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 420, 0.32, 18), fluid));

  // flanges, supports and the back-up line behind
  const flanges: { p: V3; q: THREE.Quaternion }[] = [];
  const posts: { p: V3 }[] = [];
  for (let x = 3.4; x < 100; x += 3.4) {
    const u = uAt(x);
    const p = curve.getPointAt(u);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, curve.getTangentAt(u));
    const t = curve.getTangentAt(u);
    for (const d of [-0.08, 0.08]) flanges.push({ p: [p.x + t.x * d, p.y, p.z + t.z * d], q });
    posts.push({ p: [p.x + 1.2, 0.42, curve.getPointAt(uAt(p.x + 1.2)).z] });
  }
  instances(cyl(0.6, 0.6, 0.11, 32), steel, flanges);
  instances(box(0.3, 0.86, 0.9), concrete, posts);
  for (const [z, r] of [[-9.5, 0.3], [-10.5, 0.2]] as const) add(cyl(r, r, 84, 18), steel, [42, 1, z], scene, [0, 0, Math.PI / 2]);

  /* ---------- 1. wellhead and pumpjack ---------- */
  const jack = new THREE.Group();
  scene.add(jack);
  const pivot = new THREE.Vector3(-3.2, 4.7, 0);
  add(box(8.6, 0.35, 2.6), concrete, [-4, 0.17, 0], jack);
  for (const x of [-1.1, 1.0]) for (const z of [-0.85, 0.85]) strut([pivot.x + x, 0.3, z], [pivot.x, pivot.y - 0.1, z * 0.28], 0.1, blue, jack);
  strut([pivot.x - 0.75, 1.7, -0.62], [pivot.x + 0.7, 1.7, -0.62], 0.06, blue, jack);
  strut([pivot.x - 0.75, 1.7, 0.62], [pivot.x + 0.7, 1.7, 0.62], 0.06, blue, jack);
  add(cyl(0.18, 0.18, 0.8), steel, [pivot.x, pivot.y, 0], jack, [Math.PI / 2, 0, 0]);
  const beam = new THREE.Group();
  beam.position.copy(pivot);
  jack.add(beam);
  add(box(5.7, 0.36, 0.34), green, [0.02, 0.2, 0], beam);
  const headShape = new THREE.Shape();
  headShape.absarc(0, 0, 3.2, -0.36, 0.3, false);
  headShape.lineTo(2.6, 0.55);
  headShape.lineTo(2.6, -0.05);
  headShape.closePath();
  add(new THREE.ExtrudeGeometry(headShape, { depth: 0.36, bevelEnabled: false, curveSegments: 20 }), green, [0, 0, -0.18], beam);
  const hub = new THREE.Vector3(-5.9, 1.75, 0);
  add(box(1.3, 1.2, 0.9), dark, [hub.x, 0.95, 0], jack);
  add(box(1.1, 0.8, 1), blue, [-7.6, 0.75, 0], jack);
  const crank = new THREE.Group();
  crank.position.copy(hub);
  jack.add(crank);
  for (const z of [-0.62, 0.62]) {
    add(box(2.1, 0.3, 0.14), dark, [-0.25, 0, z], crank);
    add(cyl(0.58, 0.58, 0.24, 28), green, [-0.95, 0, z], crank, [Math.PI / 2, 0, 0]);
  }
  const pitmans = [-0.76, 0.76].map((z) => ({ z, m: add(cyl(0.06, 0.06, 1, 12), steel, [0, 0, 0], jack) }));
  strut([-5.9, 4.85, -0.76], [-5.9, 4.85, 0.76], 0.07, steel, jack).visible = false;
  const rod = add(cyl(0.05, 0.05, 1, 12), steel, [0, 3, 0], jack);
  // christmas tree
  add(cyl(0.62, 0.72, 0.5), dark, [0, 0.25, 0]);
  add(cyl(0.34, 0.34, 2.1), steel, [0, 1.3, 0]);
  for (const y of [0.62, 1.3, 1.95]) add(cyl(0.55, 0.55, 0.14), y === 1.3 ? green : steel, [0, y, 0]);
  add(new THREE.SphereGeometry(0.5, 28, 20), steel, [0, PIPE_Y, 0]);
  add(cyl(0.2, 0.2, 1.1), steel, [0, PIPE_Y, 0.55], scene, [Math.PI / 2, 0, 0]);
  handwheel(0.34, blue, [0, PIPE_Y, 1.2]).rotation.x = Math.PI / 2;

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  function pump(t: number) {
    const phi = t * 1.15;
    crank.rotation.z = phi;
    const sin = -0.296 * Math.sin(phi);
    beam.rotation.z = Math.asin(sin);
    for (const { z, m } of pitmans) {
      a.set(hub.x + 0.8 * Math.cos(phi), hub.y + 0.8 * Math.sin(phi), z);
      b.set(pivot.x - 2.75 * Math.cos(beam.rotation.z), pivot.y - 2.75 * sin + 0.15, z * 0.4);
      span(m, a, b);
    }
    a.set(0, 2.2, 0);
    b.set(0, pivot.y + 3.2 * sin - 0.5, 0);
    span(rod, a, b);
  }

  /* ---------- 2. valve station ---------- */
  const vx = STOPS[1];
  add(cyl(0.78, 0.78, 1.5, 36), blue, [vx, PIPE_Y, 0], scene, [0, 0, Math.PI / 2]);
  for (const d of [-0.86, 0.86]) {
    add(cyl(0.98, 0.98, 0.2, 40), steel, [vx + d, PIPE_Y, 0], scene, [0, 0, Math.PI / 2]);
    for (let i = 0; i < 10; i++) {
      const t = (i / 10) * Math.PI * 2;
      add(cyl(0.07, 0.07, 0.36, 6), dark, [vx + d, PIPE_Y + Math.cos(t) * 0.84, Math.sin(t) * 0.84], scene, [0, 0, Math.PI / 2]);
    }
  }
  add(cyl(0.46, 0.62, 1), blue, [vx, 2.4, 0]);
  add(cyl(0.7, 0.7, 0.16), steel, [vx, 2.95, 0]);
  for (const d of [-0.36, 0.36]) strut([vx + d, 3, 0], [vx + d * 0.5, 3.95, 0], 0.07, blue);
  add(cyl(0.07, 0.07, 1.6), steel, [vx, 3.7, 0]);
  const wheel = handwheel(0.95, green, [vx, 4.05, 0]);
  // pressure gauge
  add(cyl(0.07, 0.07, 0.9), steel, [vx + 2.5, 2.1, 0]);
  add(cyl(0.52, 0.52, 0.22, 40), dark, [vx + 2.5, 2.85, 0], scene, [Math.PI / 2, 0, 0]);
  add(cyl(0.45, 0.45, 0.04, 40), white, [vx + 2.5, 2.85, 0.12], scene, [Math.PI / 2, 0, 0]);
  for (let i = 0; i <= 8; i++) {
    const t = -0.75 * Math.PI + (i / 8) * 1.5 * Math.PI;
    add(box(0.025, 0.09, 0.02), dark, [vx + 2.5 + Math.sin(t) * 0.36, 2.85 + Math.cos(t) * 0.36, 0.15], scene, [0, 0, -t]);
  }
  const needle = new THREE.Group();
  needle.position.set(vx + 2.5, 2.85, 0.17);
  add(box(0.035, 0.34, 0.02), needleMat, [0, 0.13, 0], needle);
  add(cyl(0.05, 0.05, 0.04), dark, [0, 0, 0], needle, [Math.PI / 2, 0, 0]);
  scene.add(needle);
  // walkway behind the valve
  add(box(9, 0.14, 1.5), dark, [vx, 1.1, -3.6]);
  for (let i = 0; i <= 6; i++) strut([vx - 4.4 + i * 1.466, 0, -4.2], [vx - 4.4 + i * 1.466, 2.2, -4.2], 0.05, green);
  for (const y of [1.65, 2.2]) strut([vx - 4.4, y, -4.2], [vx + 4.4, y, -4.2], 0.045, green);
  for (const x of [vx - 6, vx + 6.5]) {
    add(new THREE.CapsuleGeometry(1.05, 3.4, 10, 28), white, [x, 3.1, -6]);
    add(cyl(1.08, 1.08, 0.3, 32), blue, [x, 3.4, -6]);
  }

  /* ---------- 3. chemical dosing ---------- */
  const cx = STOPS[2];
  add(box(9, 0.25, 4.4), concrete, [cx + 0.2, 0.12, -3.9]);
  const drum = (x: number, y: number, z: number, m: THREE.Material) => {
    add(cyl(0.48, 0.48, 1.35, 30), m, [x, y, z]);
    for (const d of [-0.24, 0.24]) add(new THREE.TorusGeometry(0.485, 0.03, 8, 36), m, [x, y + d, z], scene, [Math.PI / 2, 0, 0]);
    add(cyl(0.44, 0.44, 0.03, 30), steel, [x, y + 0.68, z]);
  };
  for (let i = 0; i < 4; i++) {
    drum(cx + 0.9 + i * 1.04, 0.95, -2.5, i % 2 ? green : blue);
    drum(cx + 0.9 + i * 1.04, 0.95, -3.6, i % 2 ? blue : green);
    if (i > 0) drum(cx + 0.4 + i * 1.04, 2.32, -3.1, i % 2 ? blue : green);
  }
  add(cyl(1.35, 1.35, 3, 40), white, [cx - 2.2, 2.7, -3.6]);
  add(new THREE.SphereGeometry(1.35, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), white, [cx - 2.2, 4.2, -3.6]);
  add(cyl(1.38, 1.38, 0.35, 40), green, [cx - 2.2, 3.4, -3.6]);
  for (const x of [-0.9, 0.9]) for (const z of [-0.9, 0.9]) strut([cx - 2.2 + x, 0.2, -3.6 + z], [cx - 2.2 + x, 1.3, -3.6 + z], 0.09, dark);
  const dose = new THREE.CatmullRomCurve3(
    [[cx - 2.2, 1.2, -3.6], [cx - 2.2, 0.75, -2.6], [cx - 2.2, 0.8, -1.5], [cx - 2.2, 2.4, -0.9], [cx - 2.2, 2.7, -0.2], [cx - 2.2, 1.6, 0]].map((p) => new THREE.Vector3(...(p as V3))),
  );
  add(new THREE.TubeGeometry(dose, 60, 0.11, 14), green, [0, 0, 0]);
  add(box(0.9, 0.7, 0.7), blue, [cx - 2.2, 0.6, -1.9]);
  add(cyl(0.2, 0.2, 0.5), steel, [cx - 2.2, 1.9, 0]);

  /* ---------- 4. water treatment ---------- */
  const wx = STOPS[3];
  const arms: THREE.Group[] = [];
  for (const [x, z, r] of [[wx - 2.5, -6.4, 4.1], [wx + 7, -7, 4.1]] as const) {
    add(cyl(r, r, 1.7, 64, true), std(0xa9bcc7, 0, 0.8, { side: THREE.DoubleSide }), [x, 0.85, z]);
    add(new THREE.TorusGeometry(r, 0.14, 10, 80), white, [x, 1.7, z], scene, [Math.PI / 2, 0, 0]);
    add(new THREE.CircleGeometry(r - 0.05, 64), water, [x, 1.35, z], scene, [-Math.PI / 2, 0, 0]);
    add(cyl(0.45, 0.45, 2.3), blue, [x, 1.15, z]);
    const arm = new THREE.Group();
    arm.position.set(x, 1.95, z);
    add(box(r * 2, 0.12, 0.6), steel, [0, 0, 0], arm);
    for (const d of [-0.3, 0.3]) add(box(r * 2, 0.05, 0.05), green, [0, 0.55, d], arm);
    for (let i = -3; i <= 3; i++) for (const d of [-0.3, 0.3]) add(box(0.05, 0.55, 0.05), green, [i * 1.3, 0.28, d], arm);
    scene.add(arm);
    arms.push(arm);
  }
  for (let i = 0; i < 3; i++) {
    const x = wx + 1.2 + i * 1.9;
    add(new THREE.CapsuleGeometry(0.62, 1.5, 10, 26), i === 1 ? green : blue, [x, 1.75, -1.7]);
    add(cyl(0.12, 0.12, 0.8), steel, [x, 0.4, -1.7]);
    strut([x, 1.3, -1.2], [x, 1.3, 0.2], 0.12, steel);
  }

  /* ---------- 5. port ---------- */
  const px = STOPS[4];
  add(cyl(2.6, 2.6, 4.4, 56), white, [103.4, 2.2, 0]);
  add(cyl(0.3, 2.62, 0.7, 56), white, [103.4, 4.74, 0]);
  for (const y of [1.6, 2.9]) add(cyl(2.63, 2.63, 0.08, 56), steel, [103.4, y, 0]);
  add(cyl(2.64, 2.64, 0.5, 56), blue, [103.4, 3.8, 0]);
  add(cyl(0.7, 0.7, 0.3, 32), steel, [100.8, PIPE_Y, 0], scene, [0, 0, Math.PI / 2]);
  const ship = new THREE.Group();
  ship.position.set(px + 4, 0, -12.5);
  scene.add(ship);
  const hull = (l: number, w: number) => {
    const s = new THREE.Shape();
    s.moveTo(-l, -w);
    s.lineTo(l * 0.72, -w);
    s.quadraticCurveTo(l * 0.95, -w * 0.7, l * 1.08, 0);
    s.quadraticCurveTo(l * 0.95, w * 0.7, l * 0.72, w);
    s.lineTo(-l, w);
    s.closePath();
    return s;
  };
  const extrude = (l: number, w: number, d: number) => new THREE.ExtrudeGeometry(hull(l, w), { depth: d, bevelEnabled: false, curveSegments: 18 });
  add(extrude(13, 2.7, 1), green, [0, -0.3, 0], ship, [-Math.PI / 2, 0, 0]);
  add(extrude(13.15, 2.8, 2), std(0x06507f, 0.3, 0.45), [0, 0.7, 0], ship, [-Math.PI / 2, 0, 0]);
  add(box(2.6, 4.6, 4.6), white, [-10.6, 5, 0], ship);
  add(box(2.7, 0.5, 4.7), dark, [-10.55, 6.5, 0], ship);
  add(box(1.6, 0.4, 6.4), white, [-10.4, 7.4, 0], ship);
  add(cyl(0.55, 0.65, 1.6), blue, [-11.4, 8.2, 0], ship);
  const palette = [0x0084d6, 0x18a50d, 0xe8f0f3, 0x0b5d8c, 0x7fb8d6];
  const boxes: { p: V3; c: number }[] = [];
  for (let i = 0; i < 7; i++)
    for (let k = 0; k < 4; k++) {
      const high = 2 + Math.floor(rand() * 3);
      for (let j = 0; j < high; j++) boxes.push({ p: [px + 4 - 7.6 + i * 2.35, 3.3 + j * 1.12, -12.5 - 1.95 + k * 1.3], c: palette[Math.floor(rand() * 5)] });
    }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 1 + (i % 2); j++) boxes.push({ p: [px - 9 + i * 2.5, 0.6 + j * 1.12, -4.2], c: palette[(i * 2 + j) % 5] });
  instances(box(2.25, 1.08, 1.22), std(0xffffff, 0.1, 0.6), boxes);
  // quay crane
  for (const x of [px + 5, px + 9]) for (const z of [-5.4, -2.6]) strut([x, 0, z], [x, 9.5, z], 0.2, blue);
  for (const x of [px + 5, px + 9]) strut([x, 9.5, 0.5], [x, 9.5, -17], 0.2, blue);
  for (const z of [0.5, -5.4, -17]) strut([px + 5, 9.5, z], [px + 9, 9.5, z], 0.16, blue);
  for (const x of [px + 5, px + 9]) {
    strut([x, 9.5, -4], [x, 12.6, -4], 0.16, blue);
    strut([x, 12.6, -4], [x, 9.6, -15], 0.07, steel);
  }
  const load = new THREE.Group();
  add(box(2.25, 1.08, 1.22), green, [0, 0, 0], load);
  for (const x of [-0.9, 0.9]) add(cyl(0.03, 0.03, 4, 6), dark, [x, 2.5, 0], load);
  scene.add(load);

  /* ---------- plant in the distance ---------- */
  const towers: { p: V3; s: V3 }[] = [];
  const lights: number[] = [];
  for (let i = 0; i < 64; i++) {
    const x = -30 + rand() * 114;
    const z = -22 - rand() * 34;
    const h = 3 + rand() * 13;
    const r = h > 9 ? 0.6 + rand() * 0.6 : 1.2 + rand() * 2.4;
    towers.push({ p: [x, h / 2, z], s: [r, h, r] });
    for (let k = 1; k < h; k += 3.2) lights.push(x + r * 0.5, k, z + r + 0.1);
  }
  instances(cyl(1, 1, 1, 24), std(0x7d98a7, 0.3, 0.6), towers);
  const lightGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(lights, 3));
  scene.add(new THREE.Points(lightGeo, new THREE.PointsMaterial({ color: 0xffe3ae, size: 0.32, fog: true })));

  /* ---------- camera ---------- */
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 140);
  const path = (k: "pos" | "look") => new THREE.CatmullRomCurve3(CAMERA.map((c) => new THREE.Vector3(...c[k])), false, "centripetal");
  const posPath = path("pos");
  const lookPath = path("look");
  const look = new THREE.Vector3();
  let distance = 1;

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // leave room for the text: left on wide screens, below on narrow ones
    if (w >= 1024) camera.setViewOffset(w, h, -w * 0.17, 0, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    distance = THREE.MathUtils.clamp(1.5 / camera.aspect, 1, 1.9);
    fog.near = 22 * distance; // the camera stands further back on narrow screens
    fog.far = 78 * distance;
    camera.far = 140 * distance;
    camera.updateProjectionMatrix();
    draw();
  }

  /* ---------- loop ---------- */
  let target = 0;
  let current = 0;
  let time = 1.4;
  let last = 0;
  let raf = 0;
  let playing = !reducedMotion;
  let visible = false;
  let ready = false;

  function draw() {
    const s = toStops(current);
    posPath.getPoint(s / (STOPS.length - 1), camera.position);
    lookPath.getPoint(s / (STOPS.length - 1), look);
    camera.position.sub(look).multiplyScalar(distance).add(look);
    camera.lookAt(look);
    sun.position.set(look.x + 12, 22, look.z + 14);
    sun.target.position.copy(look);

    fluid.uniforms.uTime.value = time;
    fluid.uniforms.uFront.value = sample(fronts, s);
    pump(time);
    const open = THREE.MathUtils.smoothstep(s, 0.45, 1.1);
    wheel.rotation.y = open * Math.PI * 3;
    needle.rotation.z = 0.75 * Math.PI - open * Math.PI * 0.95 + Math.sin(time * 3) * 0.02 * open;
    arms.forEach((g, i) => (g.rotation.y = time * 0.16 + i));
    const lift = Math.sin(time * 0.5) * 0.5 + 0.5;
    load.position.set(px + 7, 5.6 + lift * 1.2, -4 - lift * 1.4);
    ship.position.y = Math.sin(time * 0.7) * 0.05;
    renderer.render(scene, camera);
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (playing) time += dt;
    current = reducedMotion ? target : THREE.MathUtils.damp(current, target, 7, dt);
    if (Math.abs(current - target) < 0.0002) current = target;
    draw();
    if (visible && (playing || current !== target)) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (raf || !visible || !ready) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  ready = true;
  resize();

  return {
    setProgress(p) {
      // Reduced motion: cut from stop to stop, no travelling camera
      target = reducedMotion ? Math.round(p * (STOPS.length - 1)) / (STOPS.length - 1) : p;
      wake();
    },
    setPlaying(on) {
      playing = on;
      wake();
    },
    setVisible(on) {
      visible = on;
      if (on) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    dispose() {
      visible = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      env.dispose();
      sun.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
