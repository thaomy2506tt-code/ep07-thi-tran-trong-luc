import * as THREE from "./vendor/three.module.min.js";
import { buildCharacterFromRoster, buildR6Character } from "./characters.js";
import { buildClipsAndShots } from "./scenes/index.js";

export const WORLD_SPEC = {
  groundType: "courtyard",
  poster: { title: "HỘI CHỢ MÂY MỞ", lines: ["MỪNG SINH NHẬT BO", "CẨN THẬN: BÁNH BAY!"], bg: "#0ea5e9", fg: "#ffffff", border: "#fde047" },
  chalkboard: { lines: ["HỘI CHỢ HÔM NAY", "BÁNH SINH NHẬT", "TRÒ CHƠI & DIỄU HÀNH"], diagram: "🎂 → 🎈" },
  shops: [
    { x: -16, z: -23.5, ry: 0, w: 4.5, h: 10.2, wallColor: "#fef3c7", doorColor: "#14532d", sign: { text: "BÁNH CÔ BÔNG", bg: "#ea580c", fg: "#ffffff" } },
    { x: -11, z: -23.8, ry: 0, w: 4.2, h: 9.6, wallColor: "#fce7f3", doorColor: "#9d174d", sign: { text: "ĐỒ CHƠI MÂY", bg: "#db2777", fg: "#fef08a" } },
    { x: -5.5, z: -24.2, ry: 0, w: 4.6, h: 10.8, wallColor: "#dbeafe", doorColor: "#1e40af", sign: { text: "BƯU ĐIỆN", bg: "#1d4ed8", fg: "#ffffff" } },
    { x: 0.5, z: -23.7, ry: 0, w: 4.8, h: 10.5, wallColor: "#e2e8f0", doorColor: "#334155", sign: { text: "QUẢNG TRƯỜNG", bg: "#4c1d95", fg: "#22d3ee" } },
    { x: 6.2, z: -24.0, ry: 0, w: 4.4, h: 9.2, wallColor: "#ffedd5", doorColor: "#9a3412", sign: { text: "KẸO BÔNG GÒN", bg: "#ea580c", fg: "#fef08a" } },
    { x: 11.8, z: -23.6, ry: 0, w: 4.4, h: 9.8, wallColor: "#dcfce7", doorColor: "#0f766e" },
    { x: 16.5, z: -24.1, ry: 0, w: 4.2, h: 9.5, wallColor: "#fae8ff", doorColor: "#581c87" },
    { x: -20, z: -10, ry: Math.PI / 2, w: 4.8, h: 10.0, wallColor: "#fef9c3", doorColor: "#854d0e" },
    { x: 20, z: -10, ry: -Math.PI / 2, w: 4.8, h: 10.0, wallColor: "#e0e7ff", doorColor: "#312e81" }
  ]
};

const castSpecs = {
  bo: { fromRoster: "bunny_kid", shirt: "#0ea5e9", pants: "#1e3a8a", hairStyle: "messy_fringe", hairColor: "#292524", hat: "none", emblem: "star", emblemColor: "#fde047", collar: "hoodie", back: "backpack", backColor: "#f97316", freckles: true, blush: true, face: "cute", scale: 0.66 },
  nhi: { fromRoster: "hero_nu", shirt: "#f472b6", pants: "#f3cba6", shoeColor: "#831843", hairStyle: "twin_tails", hairColor: "#3f1d38", hat: "bow", hatColor: "#f472b6", collar: "sailor", dress: true, dressColor: "#ec4899", blush: true, face: "smile", scale: 0.9 },
  baker: { shirt: "#fef3c7", pants: "#78350f", skin: "#f3cba6", hairStyle: "bob", hairColor: "#7c2d12", hat: "straw_hat", freckles: true, face: "happy" },
  mailman: { shirt: "#2563eb", pants: "#1e293b", skin: "#d9a77b", hairStyle: "spiky_black", hairColor: "#27272a", hat: "cap_navy", hatColor: "#1d4ed8", back: "backpack", backColor: "#1e40af", face: "smile" },
  mayor: { shirt: "#7c3aed", pants: "#334155", skin: "#d9a77b", hairStyle: null, hat: "none", collar: "suit_tie", accentColor: "#facc15", mustache: true, face: "proud" }
};

function box(parent, size, color, pos, round = false) {
  const geo = round ? new THREE.BoxGeometry(...size) : new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.06 }));
  mesh.position.set(...pos); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
  return mesh;
}

function makeToyShip() {
  const g = new THREE.Group(); g.name = "toy_ship";
  box(g, [0.72, 0.18, 0.35], "#0284c7", [0, 0.2, 0]);
  box(g, [0.34, 0.22, 0.27], "#38bdf8", [0, 0.38, 0]);
  box(g, [0.1, 0.48, 0.1], "#facc15", [0, 0.7, 0]);
  box(g, [0.18, 0.08, 0.14], "#ef4444", [0.22, 0.08, 0]);
  box(g, [0.18, 0.08, 0.14], "#ef4444", [-0.22, 0.08, 0]);
  const glow = new THREE.PointLight("#38bdf8", 0.8, 3); glow.position.y = 0.4; g.add(glow);
  g.scale.setScalar(1.35);
  return g;
}

function makeDuck() {
  const duck = new THREE.Group(); duck.name = "duck";
  const yellow = new THREE.MeshStandardMaterial({ color: "#fde047", roughness: 0.7 });
  const orange = new THREE.MeshStandardMaterial({ color: "#f97316", roughness: 0.55 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 8), yellow); body.scale.set(1.25, 0.85, 0.8); duck.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), yellow); head.position.set(0.34, 0.3, 0); duck.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 6), orange); beak.rotation.z = -Math.PI / 2; beak.position.set(0.66, 0.28, 0); duck.add(beak);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 6), yellow); tail.rotation.z = Math.PI / 2.4; tail.position.set(-0.48, 0.14, 0); duck.add(tail);
  for (const s of [-1, 1]) { const wing = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), yellow); wing.scale.set(1.3, 0.35, 0.7); wing.position.set(-0.05, 0.12, s * 0.34); duck.add(wing); }
  duck.scale.setScalar(1.45);
  return duck;
}

function makeDonut() {
  const g = new THREE.Group(); g.name = "donut";
  const dough = new THREE.MeshStandardMaterial({ color: "#d29a5b", roughness: 0.7 });
  const icing = new THREE.MeshStandardMaterial({ color: "#f472b6", roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.14, 10, 20), dough); base.rotation.x = Math.PI / 2; base.castShadow = true; g.add(base);
  const top = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.145, 10, 20), icing); top.rotation.x = Math.PI / 2; top.position.y = 0.045; top.scale.set(1, 1, 0.55); g.add(top);
  g.scale.setScalar(1.6);
  return g;
}

function makePotHat() {
  const g = new THREE.Group(); g.name = "pot_hat";
  const terra = new THREE.MeshStandardMaterial({ color: "#e07a4a", roughness: 0.8 });
  const rim = new THREE.MeshStandardMaterial({ color: "#c2613a", roughness: 0.8 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.27, 0.42, 14), terra); body.position.y = 0.21; body.castShadow = true; g.add(body);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.055, 8, 18), rim); lip.rotation.x = Math.PI / 2; lip.position.y = 0.42; g.add(lip);
  return g;
}

function makeTownProps() {
  const g = new THREE.Group(); g.name = "town_props";
  // Clock tower and bell: placed in the far end of the plaza so wide shots reveal a clear landmark.
  box(g, [2.2, 8.2, 1.8], "#fef3c7", [0, 4.1, -17.3]);
  box(g, [2.65, 0.35, 2.15], "#b45309", [0, 8.25, -17.3]);
  box(g, [2.45, 0.25, 2.0], "#7c2d12", [0, 8.55, -17.3]);
  const clock = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), new THREE.MeshStandardMaterial({ color: "#fff7ed", emissive: "#fbbf24", emissiveIntensity: 0.35 }));
  clock.position.set(0, 6.8, -16.36); g.add(clock);
  box(g, [0.08, 0.38, 0.06], "#1e293b", [-0.1, 6.88, -16.28]);
  box(g, [0.28, 0.07, 0.06], "#1e293b", [0.0, 6.72, -16.28]);
  // Market stalls and bright bunting around the square.
  for (const [x, color] of [[-4.8, "#fb7185"], [4.8, "#38bdf8"]]) {
    box(g, [3.2, 0.18, 1.6], "#854d0e", [x, 1.0, -4.5]);
    box(g, [3.5, 0.18, 1.9], color, [x, 2.5, -4.5]);
    for (const dx of [-1.35, 1.35]) box(g, [0.12, 1.55, 0.12], "#78350f", [x + dx, 1.75, -4.5]);
  }
  // Festival ribbons, sized to remain visible in wide establishing frames.
  for (let i = -5; i <= 5; i++) {
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.48, 3), new THREE.MeshStandardMaterial({ color: i % 2 ? "#f472b6" : "#facc15", side: THREE.DoubleSide }));
    tri.position.set(i * 1.15, 5.4 - Math.abs(i) * 0.08, -5.6); tri.rotation.z = Math.PI; g.add(tri);
  }
  // A bakery cake and a little mail cart add readable silhouettes to the plaza.
  const cake = new THREE.Group(); cake.name = "cake";
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.72, 16), new THREE.MeshStandardMaterial({ color: "#f9a8d4" })); base.position.y = 0.55; cake.add(base);
  const icing = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.94, 0.18, 16), new THREE.MeshStandardMaterial({ color: "#fff7ed" })); icing.position.y = 0.95; cake.add(icing);
  for (let i = 0; i < 5; i++) { const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.38, 8), new THREE.MeshStandardMaterial({ color: i % 2 ? "#38bdf8" : "#f97316" })); candle.position.set(-0.5 + i * 0.25, 1.2, 0); cake.add(candle); }
  cake.position.set(-4.8, 0.9, -4.5); g.add(cake);
  const cart = new THREE.Group(); cart.name = "mail_cart";
  box(cart, [1.35, 0.58, 0.8], "#2563eb", [0, 0.62, 0]);
  box(cart, [1.0, 0.25, 0.58], "#fef3c7", [0, 1.02, 0]);
  for (const x of [-0.45, 0.45]) { const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 16), new THREE.MeshStandardMaterial({ color: "#1e293b" })); wheel.position.set(x, 0.24, 0.38); cart.add(wheel); }
  cart.position.set(4.8, 0, -4.5); g.add(cart);
  g.userData.landmarks = { cake, cart, clockTower: g.children[0] };
  return g;
}

export async function createCast(scene) {
  if (!scene || typeof scene.add !== "function") throw new TypeError("createCast requires a THREE.Scene");
  let rosterMap = {};
  try {
    const response = await fetch("../character_roster.json");
    if (response.ok) { const data = await response.json(); for (const ch of data.characters || []) rosterMap[ch.id] = ch; }
  } catch (error) { console.warn("[createCast] Using built-in character designs", error); }

  const cast = Object.create(null);
  for (const [id, cfg] of Object.entries(castSpecs)) {
    const { fromRoster, ...overrides } = cfg;
    const character = fromRoster && rosterMap[fromRoster]
      ? buildCharacterFromRoster(rosterMap[fromRoster], overrides)
      : buildR6Character(overrides);
    if (cfg.scale) character.scale.setScalar(cfg.scale);
    character.name = id;
    cast[id] = character;
  }
  cast.toy_ship = makeToyShip();
  cast.pot_hat = makePotHat();
  cast.donut = makeDonut();
  cast.duck1 = makeDuck(); cast.duck2 = makeDuck(); cast.duck3 = makeDuck();
  cast.town_props = makeTownProps();
  for (const object of Object.values(cast)) { object.visible = false; scene.add(object); }
  return cast;
}

export function chunkSubtitles(text) {
  const words = String(text ?? "").trim().split(/\s+/u).filter(Boolean);
  if (words.length <= 1) return words;
  const chunks = []; let cursor = 0;
  while (cursor < words.length) {
    const remaining = words.length - cursor;
    const size = remaining <= 4 ? remaining : remaining === 5 ? 3 : 4;
    chunks.push(words.slice(cursor, cursor + size).join(" ")); cursor += size;
  }
  return chunks;
}

export function buildClipsTimeline(manifest, fps = 30) { return buildClipsAndShots(manifest, fps); }
export function buildShotTimeline(manifest, fps = 30) { return buildClipsAndShots(manifest, fps).shots; }
