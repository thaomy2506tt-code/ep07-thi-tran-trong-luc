import * as THREE from "./vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./vendor/RoundedBoxGeometry.js";
import { getFaceTexture, getTorsoTexture } from "./textures.js";

function plasticMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.42,
    metalness: opts.metalness ?? 0.04,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    ...opts,
  });
}

/**
 * Default visual style mapping for all 40 character themes in character_roster.json.
 * Episodes can pick any roster character AND override shirt, hair, hat, back, face, or scale!
 */
export const ROSTER_THEME_DEFAULTS = {
  gamer:          { shirt: "#6d28d9", pants: "#1e293b", skin: "#f3cba6", hairStyle: "spiky_black", hairColor: "#27272a", hat: "headphones", collar: "hoodie", face: "sus" },
  student_girl:   { shirt: "#f8fafc", pants: "#1e3a8a", skin: "#f3cba6", hairStyle: "long", hairColor: "#1e1b18", collar: "sailor", face: "happy" },
  bacon:          { shirt: "#ef4444", pants: "#1e293b", skin: "#f3cba6", hairStyle: "spiky_orange", hairColor: "#7c3f23", emblem: "bolt", face: "smug" },
  nerd:           { shirt: "#fde68a", pants: "#78350f", skin: "#f3cba6", hairStyle: "brown_side", hairColor: "#451a03", glasses: true, face: "thinking" },
  skater:         { shirt: "#18181b", pants: "#64748b", skin: "#e0a97d", hat: "beanie", hatColor: "#ea580c", emblem: "bolt", face: "cool" },
  idol:           { shirt: "#ec4899", pants: "#18181b", skin: "#f3cba6", hairStyle: "ponytail", hairColor: "#f472b6", emblem: "star", emblemColor: "#fde047", hat: "headphones", face: "wink" },
  grandpa:        { shirt: "#84a98c", pants: "#5c4d3c", skin: "#f3cba6", hairStyle: "white_swept", hairColor: "#e2e8f0", glasses: true, mustache: true, face: "smile" },
  grandma:        { shirt: "#a855f7", pants: "#4c1d95", skin: "#f3cba6", hairStyle: "double_buns", hairColor: "#e2e8f0", glasses: true, blush: true, face: "happy" },
  office_worker:  { shirt: "#334155", pants: "#1e293b", skin: "#f3cba6", hairStyle: "brown_side", hairColor: "#18181b", collar: "suit_tie", accentColor: "#2563eb", glasses: true, face: "deadpan" },
  qipao_lady:     { shirt: "#e11d48", pants: "#18181b", skin: "#f3cba6", hairStyle: "double_buns", hairColor: "#18181b", collar: "pink_qipao", face: "smile" },
  tracksuit:      { shirt: "#1d4ed8", pants: "#1e3a8a", skin: "#f3cba6", hairStyle: "spiky_black", hairColor: "#18181b", emblem: "bolt", face: "determined" },
  bunny_kid:      { shirt: "#fbcfe8", pants: "#f9a8d4", skin: "#f3cba6", hairStyle: "bob", hairColor: "#451a03", hat: "bunny_ears", hatColor: "#fbcfe8", scale: 0.88, face: "cute" },
  farmer:         { shirt: "#dc2626", pants: "#1d4ed8", skin: "#d99b6c", hat: "straw_hat", freckles: true, face: "happy" },
  nurse:          { shirt: "#2dd4bf", pants: "#14b8a6", skin: "#f3cba6", hairStyle: "double_buns", hairColor: "#27272a", face: "happy" },
  ceo:            { shirt: "#18181b", pants: "#09090b", skin: "#f3cba6", hairStyle: "silver_swept", hairColor: "#18181b", collar: "suit_tie", accentColor: "#dc2626", sunglasses: true, face: "smug" },
  police_officer: { shirt: "#1e3a8a", pants: "#0f172a", skin: "#a16641", hat: "cap_navy", collar: "police", sunglasses: true, face: "deadpan" },
  devil:          { shirt: "#27272a", pants: "#18181b", skin: "#dc2626", hat: "devil_horns", back: "bat_wings", face: "evil" },
  angel:          { shirt: "#f8fafc", pants: "#e2e8f0", skin: "#f3cba6", hairStyle: "blonde_swept", hairColor: "#fde047", hat: "halo", back: "angel_wings", emblem: "star", emblemColor: "#facc15", face: "happy" },
  wizard:         { shirt: "#5b21b6", pants: "#4c1d95", skin: "#f3cba6", hairStyle: "white_swept", hairColor: "#f1f5f9", hat: "wizard_hat", beard: true, back: "cape", backColor: "#4c1d95", emblem: "star", emblemColor: "#facc15", face: "thinking" },
  doctor:         { shirt: "#f8fafc", pants: "#334155", skin: "#f3cba6", hairStyle: "brown_side", hairColor: "#451a03", collar: "lab_coat", glasses: true, face: "smile" },
  firefighter:    { shirt: "#ca8a04", pants: "#a16207", skin: "#d99b6c", hat: "cap_navy", hatColor: "#dc2626", face: "determined" },
  delivery_rider: { shirt: "#facc15", pants: "#1e293b", skin: "#e0a97d", hat: "beanie", hatColor: "#facc15", back: "backpack", backColor: "#eab308", face: "nervous" },
  chef_pro:       { shirt: "#f8fafc", pants: "#18181b", skin: "#f3cba6", hat: "tophat", hatColor: "#ffffff", mustache: true, collar: "suit_tie", accentColor: "#18181b", face: "grin" },
  scientist:      { shirt: "#f8fafc", pants: "#475569", skin: "#f3cba6", hairStyle: "white_swept", hairColor: "#e2e8f0", collar: "lab_coat", accentColor: "#22c55e", glasses: true, face: "shocked" },
  student_boy:    { shirt: "#1e3a8a", pants: "#334155", skin: "#f3cba6", hairStyle: "spiky_black", hairColor: "#18181b", collar: "suit_tie", accentColor: "#dc2626", back: "backpack", face: "happy" },
  graduate:       { shirt: "#18181b", pants: "#18181b", skin: "#f3cba6", hat: "grad_cap", collar: "suit_tie", accentColor: "#facc15", face: "proud" },
  baller:         { shirt: "#dc2626", pants: "#b91c1c", skin: "#9c623e", hairStyle: "spiky_black", hairColor: "#18181b", emblem: "star", number: 23, face: "determined" },
  puffer:         { shirt: "#ea580c", pants: "#1e293b", skin: "#f3cba6", hat: "beanie", hatColor: "#f8fafc", face: "happy" },
  cat_kid:        { shirt: "#f8fafc", pants: "#334155", skin: "#f3cba6", hairStyle: "bob", hairColor: "#451a03", hat: "cat_ears", emblem: "paw", blush: true, face: "cute" },
  party:          { shirt: "#06b6d4", pants: "#1e293b", skin: "#9c623e", hat: "wizard_hat", hatColor: "#ec4899", emblem: "star", emblemColor: "#facc15", face: "star_eyes" },
  ninja:          { shirt: "#18181b", pants: "#09090b", skin: "#f3cba6", hairStyle: "spiky_black", hairColor: "#18181b", hat: "bandana_spiky", back: "katana", face: "determined" },
  superhero:      { shirt: "#2563eb", pants: "#1d4ed8", skin: "#f3cba6", hairStyle: "spiky_black", hairColor: "#18181b", emblem: "bolt", emblemColor: "#facc15", back: "cape", backColor: "#dc2626", shoeColor: "#dc2626", face: "determined" },
  villain:        { shirt: "#581c87", pants: "#3b0764", skin: "#cbd5e1", hairStyle: "spiky_red", hairColor: "#84cc16", emblem: "bolt", emblemColor: "#84cc16", back: "cape", backColor: "#18181b", face: "evil" },
  robot:          { shirt: "#94a3b8", pants: "#64748b", skin: "#cbd5e1", hat: "antenna", emblem: "bolt", emblemColor: "#22d3ee", face: "surprised_o" },
  alien:          { shirt: "#e2e8f0", pants: "#cbd5e1", skin: "#4ade80", hat: "alien_antennae", emblem: "saturn", emblemColor: "#16a34a", face: "sus" },
  vampire:        { shirt: "#18181b", pants: "#09090b", skin: "#e2e8f0", hairStyle: "silver_swept", hairColor: "#18181b", collar: "suit_tie", accentColor: "#dc2626", back: "cape", backColor: "#991b1b", face: "smug" },
  skeleton:       { shirt: "#18181b", pants: "#18181b", skin: "#f1f5f9", collar: "skeleton", face: "shocked" },
  witch:          { shirt: "#1e1b4b", pants: "#1e1b4b", skin: "#86efac", hairStyle: "long", hairColor: "#7e22ce", hat: "wizard_hat", hatColor: "#18181b", back: "cape", backColor: "#3b0764", face: "evil" },
  "base-gray":    { shirt: "#94a3b8", pants: "#64748b", skin: "#cbd5e1", hairStyle: "short", hairColor: "#475569", face: "smile" },
};

/**
 * Build a character directly from an entry in character_roster.json plus story overrides.
 */
export function buildCharacterFromRoster(rosterEntry, overrides = {}) {
  const theme = (rosterEntry && rosterEntry.theme3d) || "base-gray";
  const base = { ...(ROSTER_THEME_DEFAULTS[theme] || ROSTER_THEME_DEFAULTS["base-gray"]) };
  if (overrides.emblem && overrides.collar === undefined) delete base.collar;
  if (overrides.collar && overrides.emblem === undefined) delete base.emblem;
  if (overrides.hairStyle && overrides.hat === undefined) delete base.hat;
  const rosterColors = (rosterEntry && rosterEntry.colors) || {};
  const cfg = {
    ...base,
    ...(rosterEntry?.shirt ? { shirt: rosterEntry.shirt } : {}),
    ...(rosterEntry?.pants ? { pants: rosterEntry.pants } : {}),
    ...(rosterEntry?.face ? { face: rosterEntry.face } : {}),
    ...(rosterEntry?.back ? { back: rosterEntry.back } : {}),
    ...rosterColors,
    ...overrides,
  };
  return buildR6Character(cfg);
}

function buildHairMesh(style, colorHex) {
  const grp = new THREE.Group();
  const mat = plasticMat(colorHex, { roughness: 0.48 });

  const addConeLock = (rx, ry, rz, x, y, z, r = 0.14, h = 0.34, seg = 5) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    grp.add(m);
  };
  const addBox = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, customMat = mat) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.04), customMat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    grp.add(m);
  };
  const addCap = (h = 0.16, y = 0.25) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.358, h, 20), mat);
    cap.position.y = y;
    cap.castShadow = true;
    grp.add(cap);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.355, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), mat);
    dome.scale.set(1.0, 0.45, 1.0);
    dome.position.y = y + h * 0.42;
    dome.castShadow = true;
    grp.add(dome);
  };
  const addBackShell = (h = 0.36, y = 0.08) => {
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.356, 0.356, h, 18, 1, false, Math.PI * 0.55, Math.PI * 0.9), mat);
    shell.position.y = y;
    shell.castShadow = true;
    grp.add(shell);
  };

  if (["white_swept", "silver_swept", "blonde_swept"].includes(style)) {
    addCap(0.18, 0.24);
    addBackShell(0.36, 0.07);
    addConeLock(0.35, 0, -0.45, -0.14, 0.38, 0.08, 0.14, 0.40);
    addConeLock(0.25, 0, -0.6, 0.06, 0.40, 0.02, 0.15, 0.42);
    addConeLock(0.15, 0, -0.5, 0.20, 0.35, -0.05, 0.13, 0.36);
    addConeLock(0.85, 0.2, 0.2, -0.18, 0.21, 0.31, 0.09, 0.24);
    addConeLock(0.9, -0.15, -0.25, 0.15, 0.22, 0.32, 0.10, 0.26);
  } else if (["spiky_black", "spiky_orange", "spiky_red"].includes(style)) {
    addCap(0.18, 0.24);
    addBackShell(0.34, 0.07);
    const spikeCount = style === "spiky_red" ? 8 : 7;
    for (let i = 0; i < spikeCount; i++) {
      const ang = (i / spikeCount) * Math.PI * 2;
      const tilt = style === "spiky_orange" ? 0.55 : 0.72;
      addConeLock(Math.cos(ang) * tilt, 0, -Math.sin(ang) * tilt, Math.sin(ang) * 0.15, 0.37, Math.cos(ang) * 0.15, 0.13, style === "spiky_orange" ? 0.42 : 0.34);
    }
    addConeLock(1.0, 0, 0.25, -0.18, 0.20, 0.31, 0.09, 0.24);
    addConeLock(1.05, 0, -0.1, 0.0, 0.21, 0.33, 0.10, 0.26);
    addConeLock(1.0, 0, -0.3, 0.19, 0.20, 0.30, 0.09, 0.24);
  } else if (style === "leaf_green") {
    addCap(0.16, 0.25);
    addBackShell(0.32, 0.08);
    for (const [x, rz] of [[-0.22, 0.55], [-0.09, 0.25], [0.09, -0.25], [0.22, -0.55]]) {
      addConeLock(1.15, 0, rz, x, 0.18, 0.29, 0.09, 0.30, 6);
    }
    addConeLock(-0.6, 0, 0.4, -0.18, 0.34, -0.12, 0.10, 0.32, 6);
    addConeLock(-0.6, 0, -0.4, 0.18, 0.34, -0.12, 0.10, 0.32, 6);
  } else if (style === "purple_curly" || style === "curly") {
    addCap(0.14, 0.24);
    addBackShell(0.30, 0.08);
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -1; iz <= 1; iz++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat);
        puff.position.set(ix * 0.13, 0.34 + ((ix + iz) % 2) * 0.035, iz * 0.13 + 0.02);
        puff.castShadow = true;
        grp.add(puff);
      }
    }
  } else if (style === "bandana_spiky") {
    addCap(0.16, 0.25);
    addBackShell(0.32, 0.08);
    const bandMat = plasticMat("#f8fafc", { roughness: 0.5 });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.365, 0.365, 0.12, 16), bandMat);
    band.position.y = 0.2;
    grp.add(band);
    const dotMat = plasticMat("#18181b");
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), dotMat);
      d.position.set(Math.sin(ang) * 0.36, 0.2, Math.cos(ang) * 0.36);
      grp.add(d);
    }
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      addConeLock(Math.cos(ang) * 0.6, 0, -Math.sin(ang) * 0.6, Math.sin(ang) * 0.18, 0.35, Math.cos(ang) * 0.18, 0.10, 0.28);
    }
  } else if (style === "brown_side") {
    addCap(0.16, 0.24);
    addBackShell(0.32, 0.08);
    addBox(0.08, 0.26, 0.22, -0.34, 0.06, 0.0);
    addBox(0.08, 0.26, 0.22, 0.34, 0.06, 0.0);
    addConeLock(0.95, 0, 0.35, -0.14, 0.21, 0.31, 0.09, 0.22);
    addConeLock(0.95, 0, -0.35, 0.14, 0.21, 0.31, 0.09, 0.22);
  } else if (style === "double_buns") {
    addCap(0.16, 0.24);
    addBackShell(0.32, 0.07);
    for (const sx of [-0.26, 0.26]) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), mat);
      bun.position.set(sx, 0.37, -0.04);
      bun.castShadow = true;
      grp.add(bun);
    }
  } else if (style === "long") {
    addCap(0.16, 0.25);
    addBackShell(0.68, -0.06);
    addBox(0.10, 0.56, 0.24, -0.34, -0.04, 0.0);
    addBox(0.10, 0.56, 0.24, 0.34, -0.04, 0.0);
    addConeLock(0.95, 0, 0.2, -0.16, 0.21, 0.31, 0.08, 0.22);
    addConeLock(0.95, 0, -0.2, 0.16, 0.21, 0.31, 0.08, 0.22);
  } else if (style === "ponytail") {
    addCap(0.16, 0.25);
    addBackShell(0.32, 0.08);
    addConeLock(-2.5, 0, 0, 0, 0.14, -0.44, 0.14, 0.58);
  } else if (style === "bob") {
    addCap(0.18, 0.24);
    addBackShell(0.46, 0.02);
    addBox(0.09, 0.36, 0.24, -0.34, 0.02, 0.0);
    addBox(0.09, 0.36, 0.24, 0.34, 0.02, 0.0);
  } else if (style === "straw_hat") {
    const hatMat = plasticMat("#e2c778", { roughness: 0.65 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.36, 18), hatMat);
    cone.position.y = 0.34;
    cone.castShadow = true;
    grp.add(cone);
  } else if (style === "messy_fringe") {
    addCap(0.16, 0.24);
    addBackShell(0.30, 0.08);
    for (const [x, rz, len] of [[-0.24, 0.5, 0.24], [-0.12, 0.25, 0.30], [0, 0.05, 0.34], [0.12, -0.2, 0.28], [0.24, -0.45, 0.22]]) {
      addConeLock(1.15, 0, rz, x, 0.30 - len * 0.25, 0.30, 0.085, len, 5);
    }
    addBox(0.09, 0.22, 0.20, -0.34, 0.08, 0.02);
    addBox(0.09, 0.22, 0.20, 0.34, 0.08, 0.02);
  } else if (style === "layered_long") {
    addCap(0.16, 0.25);
    addBackShell(0.80, -0.14);
    addBox(0.11, 0.66, 0.22, -0.34, -0.06, 0.02);
    addBox(0.11, 0.66, 0.22, 0.34, -0.06, 0.02);
    for (const x of [-0.18, 0, 0.18]) addConeLock(1.2, 0, x * 1.4, x, 0.22, 0.31, 0.09, 0.26, 5);
  } else if (style === "twin_tails") {
    addCap(0.16, 0.24);
    addBackShell(0.34, 0.06);
    for (const x of [-0.17, 0, 0.17]) addConeLock(1.25, 0, x * 1.8, x, 0.24, 0.30, 0.085, 0.24, 5);
    for (const sx of [-1, 1]) {
      addConeLock(0.25, 0, -sx * 0.5, sx * 0.42, 0.02, -0.02, 0.13, 0.55, 6);
      const tie = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), plasticMat("#f472b6"));
      tie.position.set(sx * 0.36, 0.30, -0.02);
      tie.castShadow = true;
      grp.add(tie);
    }
  } else {
    addCap(0.18, 0.24);
    addBackShell(0.32, 0.08);
  }

  return grp;
}

function buildHatMesh(hat, hatColor) {
  const grp = new THREE.Group();
  const mat = plasticMat(hatColor || "#1e293b", { roughness: 0.45 });

  if (hat === "straw_hat") {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.36, 18), plasticMat(hatColor || "#e2c778", { roughness: 0.65 }));
    cone.position.y = 0.36; cone.castShadow = true; grp.add(cone);
  } else if (hat === "crown") {
    const gold = plasticMat("#facc15", { metalness: 0.5, roughness: 0.25 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.14, 16), gold);
    base.position.y = 0.36; grp.add(base);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 5), gold);
      tip.position.set(Math.cos(a) * 0.23, 0.48, Math.sin(a) * 0.23); grp.add(tip);
    }
  } else if (hat === "wizard_hat") {
    const wizMat = plasticMat(hatColor || "#5b21b6");
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 18), wizMat);
    brim.position.y = 0.30; grp.add(brim);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 16), wizMat);
    cone.position.y = 0.66; cone.rotation.z = 0.1; grp.add(cone);
  } else if (hat === "cap_navy") {
    const capMat = plasticMat(hatColor || "#1e3a8a");
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.36, 0.22, 18), capMat);
    top.position.y = 0.28; grp.add(top);
    const visor = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.05, 0.3, 2, 0.02), capMat);
    visor.position.set(0, 0.19, 0.34); grp.add(visor);
  } else if (hat === "headphones") {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.04, 8, 20, Math.PI), mat);
    band.position.y = 0.04; grp.add(band);
    for (const sx of [-0.39, 0.39]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 14), plasticMat("#22d3ee"));
      cup.rotation.z = Math.PI / 2; cup.position.set(sx, 0.02, 0); grp.add(cup);
    }
  } else if (hat === "beanie" || hat === "tophat" || hat === "grad_cap") {
    if (hat === "tophat") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 16), mat);
      brim.position.y = 0.29; grp.add(brim);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.48, 16), mat);
      cyl.position.y = 0.54; grp.add(cyl);
    } else if (hat === "grad_cap") {
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.76), plasticMat("#18181b"));
      board.position.y = 0.35; grp.add(board);
    } else {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat);
      cap.position.y = 0.20; grp.add(cap);
    }
  } else if (hat === "devil_horns") {
    const redMat = plasticMat("#dc2626");
    for (const sx of [-0.18, 0.18]) {
      const h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 8), redMat);
      h.position.set(sx, 0.38, 0.06); h.rotation.z = sx < 0 ? 0.3 : -0.3; grp.add(h);
    }
  } else if (hat === "halo") {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 22), new THREE.MeshStandardMaterial({ color: "#fde047", emissive: "#facc15", emissiveIntensity: 0.7 }));
    halo.rotation.x = Math.PI / 2; halo.position.y = 0.48; grp.add(halo);
  } else if (hat === "cat_ears" || hat === "bunny_ears") {
    const earMat = plasticMat(hatColor || (hat === "bunny_ears" ? "#fbcfe8" : "#f8fafc"));
    const h = hat === "bunny_ears" ? 0.46 : 0.22;
    for (const sx of [-0.2, 0.2]) {
      const ear = hat === "bunny_ears"
        ? new THREE.Mesh(new THREE.CapsuleGeometry(0.065, h * 0.6, 4, 8), earMat)
        : new THREE.Mesh(new THREE.ConeGeometry(0.11, h, 4), earMat);
      ear.position.set(sx, 0.36 + (hat === "bunny_ears" ? 0.12 : 0), 0);
      ear.rotation.z = sx < 0 ? 0.15 : -0.15;
      grp.add(ear);
    }
  } else if (hat === "antenna" || hat === "alien_antennae") {
    const xs = hat === "alien_antennae" ? [-0.16, 0.16] : [0];
    for (const sx of xs) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 6), plasticMat("#94a3b8"));
      stem.position.set(sx, 0.42, 0); grp.add(stem);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshStandardMaterial({ color: hat === "alien_antennae" ? "#4ade80" : "#ef4444", emissive: hat === "alien_antennae" ? "#22c55e" : "#dc2626", emissiveIntensity: 0.5 }));
      bulb.position.set(sx, 0.58, 0); grp.add(bulb);
    }
  } else if (hat === "bow") {
    const bowMat = plasticMat(hatColor || "#f472b6", { roughness: 0.5 });
    for (const sx of [-1, 1]) {
      const loop = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 6), bowMat);
      loop.position.set(sx * 0.17, 0.44, 0.08);
      loop.rotation.set(0.3, 0, sx * (Math.PI / 2 + 0.45));
      loop.scale.set(1, 1, 0.55);
      loop.castShadow = true;
      grp.add(loop);
    }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), bowMat);
    knot.position.set(0, 0.44, 0.10);
    grp.add(knot);
  } else if (hat === "flower") {
    const petalMat = plasticMat(hatColor || "#f9a8d4", { roughness: 0.55 });
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), plasticMat("#fde047"));
    center.position.set(0.24, 0.38, 0.14);
    grp.add(center);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), petalMat);
      petal.scale.set(1, 1, 0.5);
      petal.position.set(0.24 + Math.cos(a) * 0.13, 0.38 + Math.sin(a) * 0.13, 0.14);
      grp.add(petal);
    }
  } else if (hat === "beanie_pom") {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat);
    cap.position.y = 0.20;
    grp.add(cap);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), plasticMat("#f8fafc", { roughness: 0.8 }));
    pom.position.y = 0.54;
    grp.add(pom);
  }
  return grp;
}

function buildBackItem(backType, backColor) {
  const grp = new THREE.Group();
  if (backType === "cape") {
    const cape = new THREE.Mesh(new RoundedBoxGeometry(0.92, 1.35, 0.08, 2, 0.02), plasticMat(backColor || "#dc2626", { roughness: 0.6 }));
    cape.position.set(0, 0.12, -0.28); cape.rotation.x = 0.12; cape.castShadow = true; grp.add(cape);
  } else if (backType === "angel_wings" || backType === "bat_wings" || backType === "fairy_wings") {
    const isBat = backType === "bat_wings";
    const col = backColor || (isBat ? "#3f1d38" : backType === "fairy_wings" ? "#fbcfe8" : "#f8fafc");
    const wMat = plasticMat(col, { roughness: 0.45, transparent: backType === "fairy_wings", opacity: backType === "fairy_wings" ? 0.72 : 1.0 });
    for (const sx of [-1, 1]) {
      const wing = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.68, 0.08, 2, 0.03), wMat);
      wing.position.set(sx * 0.62, 0.56, -0.32);
      wing.rotation.set(0.15, sx * -0.35, sx * (isBat ? 0.25 : -0.15));
      wing.castShadow = true;
      grp.add(wing);
    }
  } else if (backType === "backpack") {
    const pack = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.72, 0.34, 2, 0.06), plasticMat(backColor || "#7c3aed"));
    pack.position.set(0, 0.44, -0.36); pack.castShadow = true; grp.add(pack);
  } else if (backType === "katana") {
    const scabbard = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 8), plasticMat("#1e293b"));
    scabbard.position.set(0, 0.52, -0.28); scabbard.rotation.z = -0.65; grp.add(scabbard);
  }
  return grp;
}

/**
 * Build an authentic Roblox R6 Character rig with SmoothPlastic beveled geometry.
 */
export function buildR6Character(cfg) {
  const root = new THREE.Group();
  const skinColor = cfg.skin || "#f3cba6";
  const shirtColor = cfg.shirt || "#2563eb";
  const pantsColor = cfg.pants || "#1e293b";
  const sleeveColor = cfg.sleeveColor || shirtColor;
  const shoeColor = cfg.shoeColor || "#18181b";

  const skinMat = plasticMat(skinColor);
  const sleeveMat = plasticMat(sleeveColor);
  const pantsMat = plasticMat(pantsColor);
  const shoeMat = plasticMat(shoeColor);
  const soleMat = plasticMat("#f8fafc");

  const makeLeg = (xOff) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 0.85, 0);
    const legMesh = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.76, 0.44, 3, 0.04), pantsMat);
    legMesh.position.y = -0.38;
    legMesh.castShadow = true;
    legMesh.receiveShadow = true;
    pivot.add(legMesh);

    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.43, 0.08, 0.46, 2, 0.02), soleMat);
    sole.position.y = -0.78;
    sole.castShadow = true;
    pivot.add(sole);

    const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.43, 0.07, 0.46, 2, 0.02), shoeMat);
    shoe.position.y = -0.82;
    shoe.castShadow = true;
    pivot.add(shoe);
    return pivot;
  };

  const legL = makeLeg(-0.23);
  const legR = makeLeg(0.23);
  root.add(legL, legR);

  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 0.85, 0);
  root.add(bodyPivot);

  const torsoMat = plasticMat(shirtColor);
  const torsoMesh = new THREE.Mesh(new RoundedBoxGeometry(0.88, 0.88, 0.46, 3, 0.05), torsoMat);
  torsoMesh.position.y = 0.44;
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  bodyPivot.add(torsoMesh);

  const frontTex = getTorsoTexture(shirtColor, {
    emblem: cfg.emblem || null,
    emblemColor: cfg.emblemColor || "#ffffff",
    collar: cfg.collar || null,
    accentColor: cfg.accentColor || null,
  });
  const frontPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.8, 0.8),
    new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.45, metalness: 0.02 })
  );
  frontPlane.position.set(0, 0.44, 0.234);
  bodyPivot.add(frontPlane);

  const backTex = getTorsoTexture(shirtColor, { backNumber: cfg.number ?? null });
  const backPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.8, 0.8),
    new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.45, metalness: 0.02 })
  );
  backPlane.position.set(0, 0.44, -0.234);
  backPlane.rotation.y = Math.PI;
  bodyPivot.add(backPlane);

  if (cfg.belt) {
    const beltMesh = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.09, 0.48, 2, 0.02), plasticMat("#292524"));
    beltMesh.position.y = 0.04;
    bodyPivot.add(beltMesh);
    const buckle = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.1, 0.04, 1, 0.01), plasticMat("#facc15", { metalness: 0.4, roughness: 0.25 }));
    buckle.position.set(0, 0.04, 0.24);
    bodyPivot.add(buckle);
  }

  if (cfg.back) {
    bodyPivot.add(buildBackItem(cfg.back, cfg.backColor));
  }

  if (cfg.dress) {
    const skirtMat = plasticMat(cfg.dressColor || shirtColor, { roughness: 0.5, side: THREE.DoubleSide });
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.62, 0.55, 18, 1, true), skirtMat);
    skirt.position.y = 0.18;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 8, 24), plasticMat("#ffffff", { roughness: 0.5 }));
    hem.rotation.x = Math.PI / 2;
    hem.position.y = -0.09;
    bodyPivot.add(hem);
  }

  const makeArm = (xOff) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 0.78, 0);
    const sleeve = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.46, 0.4, 3, 0.04), sleeveMat);
    sleeve.position.y = -0.14;
    sleeve.castShadow = true;
    pivot.add(sleeve);
    const hand = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.46, 0.38, 3, 0.04), skinMat);
    hand.position.y = -0.52;
    hand.castShadow = true;
    pivot.add(hand);

    const handMount = new THREE.Group();
    handMount.position.set(0, -0.72, 0.16);
    pivot.add(handMount);
    pivot.userData.handMount = handMount;
    return pivot;
  };

  const armL = makeArm(-0.65);
  const armR = makeArm(0.65);
  bodyPivot.add(armL, armR);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.92, 0);
  bodyPivot.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.12, 12), skinMat);
  neck.position.y = 0.02;
  headPivot.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 0.34;
  headPivot.add(headGroup);

  const headCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.46, 20), skinMat);
  headGroup.add(headCyl);
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.09, 20), skinMat);
  topCap.position.y = 0.27;
  headGroup.add(topCap);
  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.08, 20), skinMat);
  botCap.position.y = -0.26;
  headGroup.add(botCap);

  const faceOpts = {
    glasses: cfg.glasses,
    sunglasses: cfg.sunglasses,
    freckles: cfg.freckles,
    blush: cfg.blush,
    mustache: cfg.mustache,
    beard: cfg.beard,
    hairColor: cfg.hairColor,
  };
  const faceMat = new THREE.MeshBasicMaterial({
    map: getFaceTexture(cfg.face || "smile", faceOpts),
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
  });
  const faceGeo = new THREE.CylinderGeometry(0.346, 0.346, 0.5, 16, 1, true, -0.78, 1.56);
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  headGroup.add(faceMesh);

  if (cfg.hairStyle) {
    headGroup.add(buildHairMesh(cfg.hairStyle, cfg.hairColor || "#18181b"));
  }
  if (cfg.hat) {
    headGroup.add(buildHatMesh(cfg.hat, cfg.hatColor));
  }

  // Library of swappable hand props
  const props = {};
  const paper = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.44, 0.025, 1, 0.005), plasticMat("#f8fafc"));
  paper.rotation.x = -0.35; paper.visible = false; armR.userData.handMount.add(paper); props.paper = paper;

  const nbGrp = new THREE.Group();
  nbGrp.add(
    new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.34, 0.04, 1, 0.01), plasticMat("#60a5fa")),
    new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.28, 0.048, 1, 0.008), plasticMat("#f8fafc"))
  );
  nbGrp.visible = false; armR.userData.handMount.add(nbGrp); props.notebook = nbGrp;

  const bread = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.36, 6, 10), plasticMat("#d9924c", { roughness: 0.65 }));
  bread.rotation.z = Math.PI / 2; bread.visible = false; armL.userData.handMount.add(bread); props.baguette = bread;

  const cloth = new THREE.Mesh(new RoundedBoxGeometry(0.48, 0.14, 0.38, 2, 0.03), plasticMat("#22c55e"));
  cloth.visible = false; armL.userData.handMount.add(cloth); props.cloth_green = cloth;

  const camGrp = new THREE.Group();
  const camBody = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.22, 0.16, 2, 0.02), plasticMat("#18181b"));
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), plasticMat("#94a3b8", { metalness: 0.5 }));
  camLens.rotation.x = Math.PI / 2; camLens.position.z = 0.1;
  camGrp.add(camBody, camLens); camGrp.visible = false; armR.userData.handMount.add(camGrp); props.camera = camGrp;

  const phone = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.30, 0.03, 1, 0.01), plasticMat("#1e293b"));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.24), new THREE.MeshBasicMaterial({ color: "#38bdf8" }));
  screen.position.z = 0.017; phone.add(screen);
  phone.visible = false; armR.userData.handMount.add(phone); props.phone = phone;

  const swordGrp = new THREE.Group();
  const hilt = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.06, 0.06, 1, 0.01), plasticMat("#facc15"));
  const blade = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.95, 0.03, 1, 0.01), plasticMat("#e2e8f0", { metalness: 0.6 }));
  blade.position.y = 0.5; swordGrp.add(hilt, blade); swordGrp.rotation.x = 1.4;
  swordGrp.visible = false; armR.userData.handMount.add(swordGrp); props.sword = swordGrp;

  const teddy = new THREE.Group();
  const tedMat = plasticMat("#b07a45", { roughness: 0.85 });
  const tedLight = plasticMat("#e8c39a", { roughness: 0.85 });
  const tedBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), tedMat); tedBody.scale.set(1, 1.15, 0.8); tedBody.position.y = 0.02; teddy.add(tedBody);
  const tedHead = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), tedMat); tedHead.position.y = 0.27; teddy.add(tedHead);
  const tedSnout = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), tedLight); tedSnout.scale.set(1.1, 0.7, 0.7); tedSnout.position.set(0, 0.24, 0.10); teddy.add(tedSnout);
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), tedMat); ear.position.set(sx * 0.09, 0.37, 0); teddy.add(ear);
    const armT = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), tedMat); armT.scale.set(0.8, 1.4, 0.8); armT.position.set(sx * 0.16, 0.08, 0.02); armT.rotation.z = sx * 0.5; teddy.add(armT);
  }
  teddy.traverse((c) => { if (c.isMesh) c.castShadow = true; });
  teddy.visible = false; armL.userData.handMount.add(teddy); props.teddy = teddy;

  const state = {
    expr: cfg.face || "smile",
    mouthOpen: 0,
    blink: false,
    redFace: false,
    setFace(expr, mouthOpen = 0, blink = false, redFace = false) {
      if (expr === state.expr && Math.abs(mouthOpen - state.mouthOpen) < 0.18 && blink === state.blink && redFace === state.redFace) return;
      state.expr = expr;
      state.mouthOpen = mouthOpen;
      state.blink = blink;
      state.redFace = redFace;
      faceMat.map = getFaceTexture(expr, {
        ...faceOpts,
        blush: cfg.blush || redFace,
        redFace,
        mouthOpen,
        blink,
      });
      faceMat.needsUpdate = true;
    },
    setProp(propName) {
      for (const [k, m] of Object.entries(props)) m.visible = k === propName;
    },
    setShirt(newColor, emblem = cfg.emblem, emblemColor = cfg.emblemColor, num = cfg.number) {
      torsoMat.color.set(newColor);
      frontPlane.material.map = getTorsoTexture(newColor, { emblem, emblemColor, collar: cfg.collar, accentColor: cfg.accentColor });
      frontPlane.material.needsUpdate = true;
      backPlane.material.map = getTorsoTexture(newColor, { backNumber: num });
      backPlane.material.needsUpdate = true;
      sleeveMat.color.set(newColor);
    },
    pose(poseName, t = 0) {
      bodyPivot.position.set(0, 0.85, 0);
      bodyPivot.rotation.set(0, 0, 0);
      headPivot.rotation.set(0, 0, 0);
      armL.rotation.set(0, 0, 0.08);
      armR.rotation.set(0, 0, -0.08);
      legL.rotation.set(0, 0, 0);
      legR.rotation.set(0, 0, 0);

      if (poseName === "idle") {
        bodyPivot.position.y = 0.85 + Math.sin(t * 2.5) * 0.025;
        armL.rotation.x = Math.sin(t * 2.0) * 0.06;
        armR.rotation.x = -Math.sin(t * 2.0) * 0.06;
      } else if (poseName === "walk" || poseName === "run" || poseName === "dribble") {
        const spd = poseName === "run" || poseName === "dribble" ? 11 : 6;
        const amp = poseName === "run" || poseName === "dribble" ? 0.85 : 0.45;
        const s = Math.sin(t * spd);
        legL.rotation.x = s * amp; legR.rotation.x = -s * amp;
        armL.rotation.x = -s * amp * 0.85; armR.rotation.x = s * amp * 0.85;
        bodyPivot.position.y = 0.85 + Math.abs(s) * 0.06;
        if (poseName === "run" || poseName === "dribble") bodyPivot.rotation.x = 0.14;
      } else if (poseName === "cheer" || poseName === "raise_both") {
        bodyPivot.position.y = 0.85 + Math.abs(Math.sin(t * 6)) * 0.08;
        armL.rotation.set(-2.5, 0, -0.28); armR.rotation.set(-2.5, 0, 0.28);
      } else if (poseName === "wave_talk" || poseName === "read_paper") {
        armL.rotation.set(-0.4 + Math.sin(t * 6) * 0.18, 0, 0.2);
        armR.rotation.set(-1.1 + Math.cos(t * 5) * 0.12, 0, -0.18);
        headPivot.rotation.y = Math.sin(t * 3) * 0.08;
      } else if (poseName === "point_right" || poseName === "hold_up") {
        armR.rotation.set(-1.4, 0, -0.25); armL.rotation.set(-0.3, 0, 0.2);
      } else if (poseName === "chest_thump") {
        armR.rotation.set(-1.1, 0, 0.45); armL.rotation.set(-0.4, 0, 0.35);
      } else if (poseName === "juggle") {
        const k = Math.sin(t * 8);
        legR.rotation.x = Math.max(0, k) * -0.95; legL.rotation.x = Math.max(0, -k) * -0.75;
        armL.rotation.set(-0.5, 0, 0.45); armR.rotation.set(-0.5, 0, -0.45);
      } else if (poseName === "crawl") {
        // Human crawl on hands & knees: torso pitched ~50deg, head raised looking forward,
        // arms alternate reaching to the ground, shins tucked back under the knees.
        const p = Math.sin(t * 7);
        bodyPivot.position.y = 0.58 + Math.abs(Math.sin(t * 7)) * 0.03;
        bodyPivot.rotation.x = 0.92;
        bodyPivot.rotation.z = p * 0.05;
        headPivot.rotation.x = -0.72;
        headPivot.rotation.y = p * 0.12;
        armL.rotation.set(-0.55 + p * 0.45, 0, 0.18);
        armR.rotation.set(-0.55 - p * 0.45, 0, -0.18);
        legL.rotation.x = 1.15 + p * 0.12;
        legR.rotation.x = 1.15 - p * 0.12;
        legL.position.y = 0.58; legR.position.y = 0.58;
      } else if (poseName === "bend_down" || poseName === "pick_up") {
        bodyPivot.rotation.x = 0.75; headPivot.rotation.x = 0.25;
        armL.rotation.set(-0.9, 0, 0.15); armR.rotation.set(-0.9, 0, -0.15);
      } else if (poseName === "sit") {
        bodyPivot.position.y = 0.45; legL.position.y = 0.45; legR.position.y = 0.45;
        legL.rotation.x = -1.45; legR.rotation.x = -1.45;
        armL.rotation.set(-0.5, 0, 0.15); armR.rotation.set(-0.5, 0, -0.15);
      } else if (poseName === "hold_both_front") {
        armL.rotation.set(-1.1, 0, 0.32); armR.rotation.set(-1.1, 0, -0.32);
      } else if (poseName === "head_tilt" || poseName === "think_chin") {
        armL.rotation.set(-0.4, 0, 0.25); armR.rotation.set(-1.25, 0, -0.2);
        headPivot.rotation.z = 0.14;
      } else if (poseName === "ride_bike") {
        bodyPivot.position.y = 0.65; bodyPivot.rotation.x = 0.22;
        legL.position.y = 0.65; legR.position.y = 0.65;
        legL.rotation.x = -0.6 + Math.sin(t * 9) * 0.45; legR.rotation.x = -0.6 - Math.sin(t * 9) * 0.45;
        armL.rotation.set(-1.05, 0, 0.1); armR.rotation.set(-1.05, 0, -0.1);
      } else if (poseName === "sew") {
        bodyPivot.position.y = 0.48; legL.position.y = 0.48; legR.position.y = 0.48;
        legL.rotation.x = -1.4; legR.rotation.x = -1.4;
        armL.rotation.set(-1.0 + Math.sin(t * 10) * 0.08, 0, 0.2);
        armR.rotation.set(-1.0 - Math.sin(t * 10) * 0.08, 0, -0.2);
      } else if (poseName === "kick" || poseName === "punch") {
        if (poseName === "punch") {
          bodyPivot.rotation.y = -0.35;
          armR.rotation.set(-1.55, 0, 0); armL.rotation.set(-0.6, 0, 0.2);
        } else {
          legR.rotation.x = -1.1; armL.rotation.set(-0.6, 0, 0.4); armR.rotation.set(0.4, 0, -0.3);
        }
      } else if (poseName === "fly" || poseName === "super_hover") {
        bodyPivot.position.y = 1.45 + Math.sin(t * 4) * 0.12;
        bodyPivot.rotation.x = 0.35;
        legL.position.y = bodyPivot.position.y; legR.position.y = bodyPivot.position.y;
        armR.rotation.set(-2.4, 0, -0.15); armL.rotation.set(0.4, 0, 0.2);
      } else if (poseName === "scared_shake") {
        bodyPivot.position.y = 0.85 + Math.abs(Math.sin(t * 24)) * 0.04;
        armL.rotation.set(-2.1, 0, -0.4); armR.rotation.set(-2.1, 0, 0.4);
        headPivot.rotation.y = Math.sin(t * 20) * 0.12;
      } else if (poseName === "fall_down" || poseName === "sleep") {
        bodyPivot.rotation.x = Math.PI / 2;
        bodyPivot.position.y = 0.28;
        legL.rotation.x = -Math.PI / 2; legR.rotation.x = -Math.PI / 2;
        legL.position.y = 0.28; legR.position.y = 0.28;
      }

      if (!["sit", "ride_bike", "sew", "fly", "super_hover", "fall_down", "sleep", "crawl"].includes(poseName)) {
        legL.position.y = 0.85; legR.position.y = 0.85;
      }
    },
  };

  root.userData.rig = state;
  root.userData.pivots = { bodyPivot, headPivot, armL, armR, legL, legR };
  return root;
}

/**
 * Build a talking Roblox pet (default: blocky yellow/brown dog Con Vàng with hinged jaw).
 */
export function buildConVang(furHex = "#9c6838") {
  const root = new THREE.Group();
  const furMat = plasticMat(furHex);
  const darkFur = plasticMat("#6b4423");
  const creamMat = plasticMat("#ebd0b0");
  const blackMat = plasticMat("#18181b");
  const pinkMat = plasticMat("#fb7185");

  const body = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.56, 0.96, 3, 0.06), furMat);
  body.position.set(0, 0.52, -0.18); body.castShadow = true; root.add(body);
  const chest = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.42, 0.14, 2, 0.04), creamMat);
  chest.position.set(0, 0.52, 0.28); root.add(chest);

  for (const [lx, lz] of [[-0.22, 0.14], [0.22, 0.14], [-0.22, -0.48], [0.22, -0.48]]) {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.42, 0.22, 2, 0.04), darkFur);
    leg.position.set(lx, 0.21, lz); leg.castShadow = true; root.add(leg);
  }
  const tail = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.34, 0.14, 2, 0.04), darkFur);
  tail.position.set(0, 0.72, -0.68); tail.rotation.x = -0.5; root.add(tail);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.95, 0.24); root.add(headPivot);
  const cranium = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.56, 0.58, 3, 0.06), furMat);
  cranium.castShadow = true; headPivot.add(cranium);

  for (const sx of [-0.34, 0.34]) {
    const ear = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.32, 0.22, 2, 0.03), darkFur);
    ear.position.set(sx, 0.06, -0.02); ear.rotation.z = sx < 0 ? 0.15 : -0.15; headPivot.add(ear);
  }
  for (const sx of [-0.15, 0.15]) {
    const eye = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.1, 0.04, 1, 0.01), blackMat);
    eye.position.set(sx, 0.09, 0.29); headPivot.add(eye);
    const brow = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.045, 0.05, 1, 0.01), darkFur);
    brow.position.set(sx, 0.17, 0.29); brow.rotation.z = sx < 0 ? -0.25 : 0.25; headPivot.add(brow);
  }

  const upperSnout = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.16, 0.28, 2, 0.04), creamMat);
  upperSnout.position.set(0, -0.05, 0.36); headPivot.add(upperSnout);
  const nose = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.1, 0.1, 2, 0.03), blackMat);
  nose.position.set(0, 0.04, 0.48); headPivot.add(nose);

  const jawPivot = new THREE.Group();
  jawPivot.position.set(0, -0.13, 0.24); headPivot.add(jawPivot);
  const lowerJaw = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.08, 0.24, 2, 0.03), creamMat);
  lowerJaw.position.set(0, -0.02, 0.1); jawPivot.add(lowerJaw);
  const tongue = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.04, 0.18, 1, 0.015), pinkMat);
  tongue.position.set(0, 0.02, 0.12); jawPivot.add(tongue);

  root.userData.dog = {
    headPivot, jawPivot, tail,
    animate(t, talking = false, nod = false) {
      jawPivot.rotation.x = talking ? 0.18 + Math.abs(Math.sin(t * 14)) * 0.45 : 0.04;
      headPivot.rotation.x = nod ? Math.sin(t * 7) * 0.16 : Math.sin(t * 2.2) * 0.04;
      tail.rotation.z = Math.sin(t * 8) * 0.25;
    },
  };
  return root;
}

export function buildBicycle(color = "#facc15") {
  const grp = new THREE.Group();
  const frameMat = plasticMat(color, { roughness: 0.35 });
  const darkMat = plasticMat("#1e293b", { roughness: 0.5 });
  const silverMat = plasticMat("#cbd5e1", { metalness: 0.5, roughness: 0.3 });

  const makeWheel = (zPos) => {
    const wGrp = new THREE.Group();
    wGrp.position.set(0, 0.38, zPos);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 22), darkMat);
    tire.rotation.y = Math.PI / 2; tire.castShadow = true; wGrp.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 6, 18), silverMat);
    rim.rotation.y = Math.PI / 2; wGrp.add(rim);
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.62, 6), silverMat);
      sp.rotation.x = (i * Math.PI) / 4; wGrp.add(sp);
    }
    return wGrp;
  };

  const backW = makeWheel(-0.62);
  const frontW = makeWheel(0.62);
  grp.add(backW, frontW);

  const bar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 8), frameMat);
  bar1.position.set(0, 0.66, 0); bar1.rotation.x = Math.PI / 2 - 0.15; grp.add(bar1);
  const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 8), frameMat);
  seatPost.position.set(0, 0.62, -0.25); seatPost.rotation.x = -0.3; grp.add(seatPost);
  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.08, 0.3, 2, 0.02), darkMat);
  seat.position.set(0, 0.94, -0.32); grp.add(seat);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 8), frameMat);
  stem.position.set(0, 0.68, 0.52); stem.rotation.x = -0.22; grp.add(stem);
  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 8), silverMat);
  handlebar.position.set(0, 1.04, 0.44); handlebar.rotation.z = Math.PI / 2; grp.add(handlebar);

  grp.userData.wheels = [backW, frontW];
  return grp;
}
