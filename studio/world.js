import * as THREE from "./vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./vendor/RoundedBoxGeometry.js";
import { GLTFLoader } from "./vendor/GLTFLoader.js";
import {
  getChalkboardTexture,
  getCourtyardTexture,
  getPitchTexture,
  getPosterBoardTexture,
  getRecruitSignTexture,
  getRobloxStudTexture,
  getShopSignTexture,
  getSoccerBallTexture,
  getTacticBoardTexture,
} from "./textures.js";

function matStd(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.65,
    metalness: opts.metalness ?? 0.05,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
  });
}

function addBox(parent, w, h, d, x, y, z, color, opts = {}) {
  const m = new THREE.Mesh(
    opts.round ? new RoundedBoxGeometry(w, h, d, 2, opts.round) : new THREE.BoxGeometry(w, h, d),
    matStd(color, opts)
  );
  m.position.set(x, y, z);
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rz) m.rotation.z = opts.rz;
  m.castShadow = opts.castShadow ?? true;
  m.receiveShadow = opts.receiveShadow ?? true;
  parent.add(m);
  return m;
}

export function buildVietnameseHouse(parent, cfg) {
  const g = new THREE.Group();
  g.position.set(cfg.x, 0, cfg.z);
  g.rotation.y = cfg.ry || 0;
  const w = cfg.w || 4.2, h = cfg.h || 9.0, d = cfg.d || 4.2;

  addBox(g, w, h, d, 0, h / 2, 0, cfg.wallColor || "#f3e8d2", { round: 0.04 });
  addBox(g, w + 0.3, 0.35, d + 0.3, 0, h + 0.12, 0, cfg.roofColor || "#475569");
  addBox(g, w + 0.5, 0.18, 1.1, 0, h - 0.5, d / 2 + 0.35, cfg.awningColor || "#334155", { rx: 0.15 });

  const floors = cfg.floors || 3;
  const floorH = h / floors;
  for (let f = 1; f < floors; f++) {
    const fy = f * floorH + 0.2;
    addBox(g, w * 0.92, 0.16, 0.75, 0, fy - 0.75, d / 2 + 0.32, "#e2e8f0");
    addBox(g, w * 0.92, 0.08, 0.08, 0, fy - 0.25, d / 2 + 0.65, "#18181b");
    for (let rx = -w * 0.4; rx <= w * 0.4; rx += 0.45) {
      addBox(g, 0.05, 0.45, 0.05, rx, fy - 0.5, d / 2 + 0.65, "#18181b");
    }
    for (const wx of [-w * 0.24, w * 0.24]) {
      addBox(g, 1.05, 1.45, 0.12, wx, fy + 0.1, d / 2 + 0.02, "#f8fafc");
      addBox(g, 0.88, 1.28, 0.14, wx, fy + 0.1, d / 2 + 0.03, "#1e293b", { roughness: 0.25 });
    }
    if (f === floors - 1 && cfg.hasAC !== false) {
      addBox(g, 0.65, 0.45, 0.32, w * 0.34, fy + 0.5, d / 2 + 0.16, "#e2e8f0", { round: 0.02 });
    }
  }

  addBox(g, w * 0.65, 2.2, 0.14, 0, 1.1, d / 2 + 0.02, cfg.doorColor || "#64748b");
  if (cfg.sign) {
    const signTex = getShopSignTexture(cfg.sign.text, cfg.sign.bg, cfg.sign.fg, cfg.sign.border);
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.78, 0.72, 0.14),
      [
        matStd("#334155"), matStd("#334155"),
        matStd("#334155"), matStd("#334155"),
        new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.4 }),
        matStd("#334155"),
      ]
    );
    signBoard.position.set(0, 2.65, d / 2 + 0.28);
    signBoard.castShadow = true;
    g.add(signBoard);
  }
  parent.add(g);
  return g;
}

export function buildTree(parent, x, z, scale = 1.0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.scale.setScalar(scale);
  addBox(g, 0.42, 2.4, 0.42, 0, 1.2, 0, "#5c3a21", { round: 0.05 });
  const leafMat = matStd("#2e7d32", { roughness: 0.75 });
  const darkLeaf = matStd("#1b5e20", { roughness: 0.75 });
  for (const [lx, ly, lz, r, m] of [
    [0, 3.0, 0, 1.25, leafMat],
    [-0.6, 2.5, 0.3, 0.85, darkLeaf],
    [0.65, 2.6, -0.2, 0.9, darkLeaf],
    [0, 3.7, 0.1, 0.8, leafMat],
  ]) {
    const s = new THREE.Mesh(new RoundedBoxGeometry(r * 1.8, r * 1.1, r * 1.8, 2, 0.25), m);
    s.position.set(lx, ly, lz); s.castShadow = true; g.add(s);
  }
  parent.add(g);
}

function buildGoal(parent, x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  const postMat = matStd("#f8fafc", { roughness: 0.3 });
  const netMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const gw = 4.6, gh = 2.1, gd = 1.3;
  for (const px of [-gw / 2, gw / 2]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, gh, 10), postMat);
    p.position.set(px, gh / 2, 0); p.castShadow = true; g.add(p);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, gw + 0.12, 10), postMat);
  bar.rotation.z = Math.PI / 2; bar.position.set(0, gh, 0); bar.castShadow = true; g.add(bar);
  const backNet = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), netMat);
  backNet.position.set(0, gh / 2, -gd); g.add(backNet);
  for (const sx of [-gw / 2, gw / 2]) {
    const sn = new THREE.Mesh(new THREE.PlaneGeometry(gd, gh), netMat);
    sn.rotation.y = Math.PI / 2; sn.position.set(sx, gh / 2, -gd / 2); g.add(sn);
  }
  const topNet = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), netMat);
  topNet.rotation.x = Math.PI / 2; topNet.position.set(0, gh, -gd / 2); g.add(topNet);
  parent.add(g);
}

function buildBleachers(parent, x, z, ry, width = 16, hasRoof = true) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  for (let row = 0; row < 3; row++) {
    addBox(g, width, 0.45, 0.9, 0, 0.22 + row * 0.45, -row * 0.9, row % 2 === 0 ? "#cbd5e1" : "#94a3b8", { round: 0.02 });
  }
  if (hasRoof) {
    for (const px of [-width / 2 + 0.6, 0, width / 2 - 0.6]) addBox(g, 0.24, 3.6, 0.24, px, 1.8, -2.2, "#475569");
    addBox(g, width + 0.6, 0.18, 3.2, 0, 3.65, -1.2, "#3b82f6", { rx: -0.1 });
  }
  parent.add(g);
}

function buildScooter(parent, x, z, ry = 0.3) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  for (const wz of [-0.45, 0.45]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12), matStd("#18181b"));
    w.rotation.z = Math.PI / 2; w.position.set(0, 0.24, wz); g.add(w);
  }
  addBox(g, 0.36, 0.42, 1.0, 0, 0.52, -0.08, "#27272a", { round: 0.06 });
  addBox(g, 0.3, 0.85, 0.24, 0, 0.78, 0.42, "#27272a", { round: 0.04, rx: -0.2 });
  addBox(g, 0.68, 0.08, 0.1, 0, 1.18, 0.32, "#cbd5e1");
  parent.add(g);
}

/**
 * Load any .glb/.gltf model from roblox_3d_warehouse or custom URL with auto-grounding and shadow casting.
 */
export function loadWarehouseGLB(parent, url, opts = {}) {
  const loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => {
        const obj = gltf.scene;
        const scale = opts.scale ?? 1.0;
        obj.scale.setScalar(scale);
        if (opts.pos) obj.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
        if (opts.ry) obj.rotation.y = opts.ry;
        obj.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        parent.add(obj);
        resolve(obj);
      },
      undefined,
      (err) => reject(err)
    );
  });
}

const DEFAULT_SHOPS = [
  { x: -16, z: -23.5, ry: 0, w: 4.5, h: 10.5, wallColor: "#fef3c7", doorColor: "#14532d", sign: { text: "TẠP HÓA", bg: "#15803d", fg: "#ffffff" } },
  { x: -11, z: -24.0, ry: 0, w: 4.2, h: 9.2, wallColor: "#e2e8f0", doorColor: "#334155", sign: { text: "CÀ PHÊ", bg: "#451a03", fg: "#fef08a" } },
  { x: -5.5, z: -23.8, ry: 0, w: 4.6, h: 10.0, wallColor: "#fee2e2", doorColor: "#475569" },
  { x: 0.5, z: -24.2, ry: 0, w: 4.8, h: 11.2, wallColor: "#dbeafe", doorColor: "#1e40af" },
  { x: 6.2, z: -23.8, ry: 0, w: 4.3, h: 9.6, wallColor: "#f3e8d2", doorColor: "#78350f", sign: { text: "BÚN CHẢ", bg: "#b91c1c", fg: "#fde047" } },
  { x: 11.8, z: -23.5, ry: 0, w: 4.4, h: 8.8, wallColor: "#dcfce7", doorColor: "#0f766e", sign: { text: "SỬA XE", bg: "#0369a1", fg: "#ffffff" } },
  { x: 16.5, z: -24.0, ry: 0, w: 4.2, h: 10.4, wallColor: "#fae8ff", doorColor: "#581c87" },
  { x: -20, z: -12, ry: Math.PI / 2, w: 5.0, h: 9.8, wallColor: "#fef9c3", doorColor: "#854d0e" },
  { x: -20, z: -2, ry: Math.PI / 2, w: 5.2, h: 10.5, wallColor: "#e0e7ff", doorColor: "#312e81" },
  { x: -20, z: 8, ry: Math.PI / 2, w: 5.0, h: 9.4, wallColor: "#ffedd5", doorColor: "#9a3412" },
  { x: 20, z: -10, ry: -Math.PI / 2, w: 5.2, h: 10.2, wallColor: "#e2e8f0", doorColor: "#1e293b" },
  { x: 20, z: 4, ry: -Math.PI / 2, w: 5.0, h: 9.6, wallColor: "#fef3c7", doorColor: "#78350f" },
];

/**
 * Modular Roblox Vietnamese Neighborhood World Builder.
 * Pass optional `worldSpec` to customize groundType ("pitch"|"courtyard"|"stud_grass"),
 * shop signs, poster boards, chalkboard text, or indoor walls.
 */
export function buildFullWorld(scene, worldSpec = {}) {
  const outdoor = new THREE.Group();
  scene.add(outdoor);

  // Stars & clouds
  const starsGeo = new THREE.BufferGeometry();
  const starPts = [];
  for (let i = 0; i < 240; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.38;
    const r = 72;
    starPts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) + 8, r * Math.sin(phi) * Math.sin(theta));
  }
  starsGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPts, 3));
  const stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.45 }));
  stars.visible = false;
  outdoor.add(stars);

  const cloudsGroup = new THREE.Group();
  const cloudMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  for (const [cx, cy, cz, s] of [[-12, 17, -28, 1.4], [4, 19, -32, 1.6], [18, 16, -26, 1.2], [-22, 15, -16, 1.1]]) {
    const cl = new THREE.Group(); cl.position.set(cx, cy, cz); cl.scale.setScalar(s);
    for (const [ox, oy, oz, r] of [[0, 0, 0, 1.5], [-1.3, -0.3, 0, 1.1], [1.4, -0.25, 0, 1.15], [0.4, 0.5, 0.3, 1.0]]) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMat);
      sp.position.set(ox, oy, oz); cl.add(sp);
    }
    cloudsGroup.add(cl);
  }
  outdoor.add(cloudsGroup);

  const groundType = worldSpec.groundType || "pitch";
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), matStd("#94a3b8", { roughness: 0.9 }));
  apron.rotation.x = -Math.PI / 2; apron.position.y = -0.02; apron.receiveShadow = true; outdoor.add(apron);

  const centerTex =
    groundType === "courtyard"
      ? getCourtyardTexture()
      : groundType === "stud_grass"
      ? getRobloxStudTexture("#48d468", 12, 16)
      : getPitchTexture();

  const centerFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 28),
    new THREE.MeshStandardMaterial({ map: centerTex, roughness: 0.85, metalness: 0.0 })
  );
  centerFloor.rotation.x = -Math.PI / 2; centerFloor.receiveShadow = true; outdoor.add(centerFloor);

  if (groundType === "pitch") {
    buildGoal(outdoor, 0, -13.1, 0);
    buildGoal(outdoor, 0, 13.1, Math.PI);
  }

  buildBleachers(outdoor, 0, -16.2, 0, 15, true);
  buildBleachers(outdoor, -11.2, 0, Math.PI / 2, 18, true);
  buildBleachers(outdoor, 11.2, 0, -Math.PI / 2, 18, true);

  for (const fx of [-8.8, -5.6, -2.4, 2.4, 5.6, 8.8]) {
    addBox(outdoor, 0.14, 2.2, 0.14, fx, 1.1, -18.8, "#f8fafc");
  }
  for (const fx of [-5.6, 5.6]) addBox(outdoor, 6.4, 0.1, 0.1, fx, 2.15, -18.8, "#e2e8f0");
  addBox(outdoor, 18.0, 0.25, 0.22, 0, 0.125, -18.8, "#cbd5e1");

  const road = new THREE.Mesh(new THREE.PlaneGeometry(50, 6.5), matStd("#334155", { roughness: 0.9 }));
  road.rotation.x = -Math.PI / 2; road.position.set(0, -0.01, -20.5); road.receiveShadow = true; outdoor.add(road);

  const shops = worldSpec.shops || DEFAULT_SHOPS;
  for (const sh of shops) buildVietnameseHouse(outdoor, sh);

  for (const [tx, tz, sc] of [[-13.5, -18.5, 1.0], [13.5, -18.5, 1.05], [-14.0, 9.5, 1.1], [14.0, 10.5, 1.0]]) {
    buildTree(outdoor, tx, tz, sc);
  }
  buildScooter(outdoor, -9.8, -19.2, 0.45);

  const lampBulbs = [];
  for (const [lx, lz] of [[-9.8, -14.2], [9.8, -14.2], [-9.8, 14.2], [9.8, 14.2]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.5, 10), matStd("#64748b"));
    pole.position.set(lx, 3.75, lz); pole.castShadow = true; outdoor.add(pole);
    addBox(outdoor, 0.9, 0.3, 0.4, lx, 7.55, lz, "#1e293b");
    const bulbMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", emissive: "#000000", emissiveIntensity: 0 });
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.2, 0.12), bulbMat);
    bulb.position.set(lx, 7.52, lz + (lz < 0 ? 0.2 : -0.2)); outdoor.add(bulb);
    lampBulbs.push(bulbMat);
  }

  // Customizable Poster / Notice Sign ("TUYỂN CẦU THỦ" default or custom)
  const recruitSign = new THREE.Group();
  recruitSign.position.set(2.4, 0, -14.2);
  addBox(recruitSign, 0.16, 2.3, 0.16, 0, 1.15, 0, "#78350f");
  const signTex = worldSpec.poster
    ? getPosterBoardTexture(worldSpec.poster.title, worldSpec.poster.lines, worldSpec.poster)
    : getRecruitSignTexture();
  const boardMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.4, 0.12),
    [matStd("#78350f"), matStd("#78350f"), matStd("#78350f"), matStd("#78350f"), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 }), matStd("#78350f")]
  );
  boardMesh.position.set(0, 1.9, 0.08); boardMesh.castShadow = true; recruitSign.add(boardMesh);
  recruitSign.visible = false; outdoor.add(recruitSign);

  // Customizable Chalkboard
  const tacticBoard = new THREE.Group();
  tacticBoard.position.set(-0.2, 0, -5.2);
  addBox(tacticBoard, 0.12, 2.4, 0.12, -0.95, 1.2, 0, "#78350f");
  addBox(tacticBoard, 0.12, 2.4, 0.12, 0.95, 1.2, 0, "#78350f");
  const tacTex = worldSpec.chalkboard
    ? getChalkboardTexture(worldSpec.chalkboard.lines, worldSpec.chalkboard.diagram)
    : getTacticBoardTexture();
  const tacMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 1.5, 0.1),
    [matStd("#78350f"), matStd("#78350f"), matStd("#78350f"), matStd("#78350f"), new THREE.MeshStandardMaterial({ map: tacTex, roughness: 0.7 }), matStd("#78350f")]
  );
  tacMesh.position.set(0, 1.75, 0); tacMesh.castShadow = true; tacticBoard.add(tacMesh);
  tacticBoard.visible = false; outdoor.add(tacticBoard);

  // Ball
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 14),
    new THREE.MeshStandardMaterial({ map: getSoccerBallTexture(), roughness: 0.45 })
  );
  ball.castShadow = true; ball.visible = false; outdoor.add(ball);

  // Indoor Set 1 (z = 120)
  const roomSewing = new THREE.Group();
  roomSewing.position.set(0, 0, 120); scene.add(roomSewing);
  addBox(roomSewing, 10, 0.2, 10, 0, -0.1, 0, "#d4c3b3", { castShadow: false });
  addBox(roomSewing, 10, 6.5, 0.25, 0, 3.25, -3.2, worldSpec.indoor1Wall || "#e5b0a6", { castShadow: false });
  addBox(roomSewing, 0.25, 6.5, 10, -4.8, 3.25, 0, "#d4a096", { castShadow: false });
  addBox(roomSewing, 2.0, 0.12, 1.1, 0, 1.0, 0.5, "#855228", { round: 0.03 });
  for (const [lx, lz] of [[-0.85, 0.05], [0.85, 0.05], [-0.85, 0.95], [0.85, 0.95]]) addBox(roomSewing, 0.1, 1.0, 0.1, lx, 0.5, lz, "#5c3a21");
  addBox(roomSewing, 0.48, 0.34, 0.28, 0.1, 1.24, 0.5, "#f8fafc", { round: 0.03 });

  // Indoor Set 2 (z = 220)
  const roomGrandma = new THREE.Group();
  roomGrandma.position.set(0, 0, 220); scene.add(roomGrandma);
  addBox(roomGrandma, 10, 0.2, 10, 0, -0.1, 0, "#d6c5b3", { castShadow: false });
  addBox(roomGrandma, 10, 6.5, 0.25, 0, 3.25, -3.2, worldSpec.indoor2Wall || "#ccb8a6", { castShadow: false });
  addBox(roomGrandma, 0.25, 6.5, 10, -4.8, 3.25, 0, "#c2ae9c", { castShadow: false });
  addBox(roomGrandma, 2.2, 1.1, 1.3, 1.2, 0.55, 0.3, "#3b82f6", { round: 0.06 });
  addBox(roomGrandma, 2.2, 1.8, 0.4, 1.2, 1.2, -0.2, "#2563eb", { round: 0.06 });
  addBox(roomGrandma, 0.5, 0.7, 1.3, 2.1, 0.85, 0.3, "#2563eb", { round: 0.05 });

  // Lighting Setup
  const hemi = new THREE.HemisphereLight("#e0f2fe", "#4d7c0f", 0.85);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight("#fffbeb", 1.55);
  sun.position.set(18, 28, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 80;
  sun.shadow.camera.left = -26; sun.shadow.camera.right = 26;
  sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -26;
  sun.shadow.bias = -0.0008;
  scene.add(sun);

  const rim = new THREE.DirectionalLight("#93c5fd", 0.35);
  rim.position.set(-16, 12, -20);
  scene.add(rim);

  const nightFill = new THREE.PointLight("#fef08a", 0, 45);
  nightFill.position.set(0, 9.5, 0);
  scene.add(nightFill);

  function setMode(mode) {
    if (mode === "night" || mode === "storm") {
      scene.background = new THREE.Color(mode === "storm" ? "#0f172a" : "#131c38");
      scene.fog = new THREE.Fog(mode === "storm" ? "#0f172a" : "#131c38", 40, 88);
      stars.visible = mode === "night";
      cloudsGroup.visible = false;
      sun.intensity = mode === "storm" ? 0.75 : 1.25;
      sun.color.set(mode === "storm" ? "#cbd5e1" : "#fef9c3");
      sun.position.set(8, 22, 18);
      sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld();
      hemi.intensity = mode === "storm" ? 0.7 : 1.05;
      hemi.color.set("#93c5fd");
      nightFill.intensity = 2.4;
      for (const bm of lampBulbs) { bm.color.set("#fef08a"); bm.emissive.set("#fde047"); bm.emissiveIntensity = 1.8; }
    } else if (mode === "sunset") {
      scene.background = new THREE.Color("#fb923c");
      scene.fog = new THREE.Fog("#fdba74", 44, 92);
      stars.visible = false; cloudsGroup.visible = true;
      sun.intensity = 1.45; sun.color.set("#fed7aa"); sun.position.set(-22, 14, 18);
      sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld();
      hemi.intensity = 0.9; hemi.color.set("#fde68a"); nightFill.intensity = 0.4;
    } else if (mode === "indoor_sewing" || mode === "indoor_1") {
      scene.background = new THREE.Color(worldSpec.indoor1Wall || "#e5b0a6");
      scene.fog = null; stars.visible = false;
      sun.intensity = 1.1; sun.position.set(4, 10, 128);
      sun.target.position.set(0, 1, 120); sun.target.updateMatrixWorld();
      hemi.intensity = 0.95; nightFill.intensity = 0;
    } else if (mode === "indoor_grandma" || mode === "indoor_2") {
      scene.background = new THREE.Color(worldSpec.indoor2Wall || "#ccb8a6");
      scene.fog = null; stars.visible = false;
      sun.intensity = 1.1; sun.position.set(4, 10, 228);
      sun.target.position.set(0, 1, 220); sun.target.updateMatrixWorld();
      hemi.intensity = 0.95; nightFill.intensity = 0;
    } else {
      scene.background = new THREE.Color("#4299e1");
      scene.fog = new THREE.Fog("#7dd3fc", 46, 95);
      stars.visible = false; cloudsGroup.visible = true;
      sun.intensity = 1.55; sun.color.set("#fffbeb"); sun.position.set(18, 28, 16);
      sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld();
      hemi.intensity = 0.85; hemi.color.set("#e0f2fe"); nightFill.intensity = 0;
      for (const bm of lampBulbs) { bm.color.set("#cbd5e1"); bm.emissive.set("#000000"); bm.emissiveIntensity = 0; }
    }
  }

  return {
    outdoor,
    roomSewing,
    roomGrandma,
    ball,
    recruitSign,
    tacticBoard,
    setMode,
    loadGLB: (url, opts) => loadWarehouseGLB(outdoor, url, opts),
  };
}
export { buildFullWorld as buildWorld };
