import * as THREE from "./vendor/three.module.min.js";

function mkCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

function makeTex(canvas, srgb = true, repeat = null) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  t.needsUpdate = true;
  return t;
}

const _faceCache = new Map();

/**
 * Draw expressive Roblox-style 2D cartoon face decal onto a transparent 256x256 canvas.
 * Supports: smile, happy, laugh, blush_smile, excited, cute, proud, grin, cool, smug, wink,
 * shocked, surprised, surprised_o, cry_sad, yawn, determined, sus, deadpan, thinking, nervous,
 * evil, rage, sick, dead — plus glasses, sunglasses, freckles, blush, redFace, mustache, beard, blink, mouthOpen.
 */
export function getFaceTexture(expr = "smile", opts = {}) {
  const glasses = !!opts.glasses;
  const sunglasses = !!opts.sunglasses;
  const freckles = !!opts.freckles;
  const mustache = !!opts.mustache;
  const beard = !!opts.beard;
  const blink = !!opts.blink;
  const mouthQ = Math.round((opts.mouthOpen || 0) * 4) / 4;
  const blush =
    !!opts.blush ||
    ["blush_smile", "happy", "cry_sad", "smug", "cute", "proud"].includes(expr);
  const redFace = !!opts.redFace;
  const key = `${expr}|g:${glasses}|sg:${sunglasses}|f:${freckles}|mu:${mustache}|bd:${beard}|b:${blink}|m:${mouthQ}|bl:${blush}|rf:${redFace}`;
  if (_faceCache.has(key)) return _faceCache.get(key);

  const [c, ctx] = mkCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  const ink = expr === "dead" ? "#1e293b" : "#14161b";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (redFace) {
    ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
    ctx.fillRect(0, 0, 256, 256);
  }
  if (blush) {
    ctx.fillStyle = "rgba(244, 114, 140, 0.55)";
    ctx.beginPath(); ctx.ellipse(58, 152, 20, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(198, 152, 20, 11, 0, 0, Math.PI * 2); ctx.fill();
  }
  if (freckles) {
    ctx.fillStyle = "rgba(120, 53, 15, 0.65)";
    for (const [fx, fy] of [[54, 145], [66, 150], [58, 157], [202, 145], [190, 150], [198, 157]]) {
      ctx.beginPath(); ctx.arc(fx, fy, 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  const eyeLX = 92;
  const eyeRX = 164;
  const eyeY = 114;

  const drawBrow = (x, y, ang, len = 24, w = 7) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.strokeStyle = ink;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(-len * 0.5, 0); ctx.lineTo(len * 0.5, 0); ctx.stroke();
    ctx.restore();
  };

  // Eyes layer
  if (expr === "dead") {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 8;
    for (const ex of [eyeLX, eyeRX]) {
      ctx.beginPath(); ctx.moveTo(ex - 13, eyeY - 13); ctx.lineTo(ex + 13, eyeY + 13); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex + 13, eyeY - 13); ctx.lineTo(ex - 13, eyeY + 13); ctx.stroke();
    }
  } else if (expr === "star_eyes") {
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 4;
    for (const ex of [eyeLX, eyeRX]) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 19 : 8;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const px = ex + Math.cos(a) * r;
        const py = eyeY + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (expr === "heart_eyes") {
    ctx.fillStyle = "#f43f5e";
    for (const ex of [eyeLX, eyeRX]) {
      ctx.beginPath();
      ctx.moveTo(ex, eyeY + 14);
      ctx.bezierCurveTo(ex - 20, eyeY + 2, ex - 18, eyeY - 16, ex - 7, eyeY - 14);
      ctx.bezierCurveTo(ex - 2, eyeY - 14, ex, eyeY - 7, ex, eyeY - 5);
      ctx.bezierCurveTo(ex, eyeY - 7, ex + 2, eyeY - 14, ex + 7, eyeY - 14);
      ctx.bezierCurveTo(ex + 18, eyeY - 16, ex + 20, eyeY + 2, ex, eyeY + 14);
      ctx.fill();
    }
  } else if (blink || ["happy", "laugh", "yawn", "proud"].includes(expr)) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 8;
    const curveDir = expr === "yawn" ? 10 : -14;
    ctx.beginPath(); ctx.moveTo(eyeLX - 16, eyeY); ctx.quadraticCurveTo(eyeLX, eyeY + curveDir, eyeLX + 16, eyeY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(eyeRX - 16, eyeY); ctx.quadraticCurveTo(eyeRX, eyeY + curveDir, eyeRX + 16, eyeY); ctx.stroke();
    if (expr === "laugh" || expr === "proud") {
      drawBrow(eyeLX, eyeY - 24, -0.15);
      drawBrow(eyeRX, eyeY - 24, 0.15);
    }
  } else if (expr === "wink") {
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.ellipse(eyeLX, eyeY, 12, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(eyeLX - 3, eyeY - 5, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ink; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(eyeRX - 16, eyeY); ctx.quadraticCurveTo(eyeRX, eyeY - 14, eyeRX + 16, eyeY); ctx.stroke();
  } else if (["sus", "deadpan", "thinking", "sick"].includes(expr)) {
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.ellipse(eyeLX + (expr === "sus" ? 4 : 0), eyeY + 4, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(eyeRX + (expr === "sus" ? 4 : 0), eyeY + 4, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ink; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(eyeLX - 16, eyeY - 4); ctx.lineTo(eyeLX + 16, eyeY - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(eyeRX - 16, eyeY - 4); ctx.lineTo(eyeRX + 16, eyeY - 4); ctx.stroke();
    drawBrow(eyeLX, eyeY - 22, expr === "thinking" ? 0.18 : 0.05);
    drawBrow(eyeRX, eyeY - 22, -0.2);
  } else if (["shocked", "surprised", "surprised_o", "cry_sad", "nervous", "excited"].includes(expr)) {
    for (const ex of [eyeLX, eyeRX]) {
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.ellipse(ex, eyeY, 15, 19, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ex - 4, eyeY - 6, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + 5, eyeY + 6, 2.8, 0, Math.PI * 2); ctx.fill();
    }
    if (expr === "cry_sad" || expr === "nervous") {
      drawBrow(eyeLX, eyeY - 28, -0.35);
      drawBrow(eyeRX, eyeY - 28, 0.35);
      // Sweatdrop / teardrop
      ctx.fillStyle = "#38bdf8";
      const sx = expr === "nervous" ? eyeRX + 24 : eyeRX + 12;
      const sy = expr === "nervous" ? eyeY - 12 : eyeY + 14;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + 12, sy + 18, sx, sy + 24);
      ctx.quadraticCurveTo(sx - 12, sy + 18, sx, sy);
      ctx.fill();
    } else {
      drawBrow(eyeLX, eyeY - 30, -0.22);
      drawBrow(eyeRX, eyeY - 30, 0.22);
    }
  } else if (expr === "evil" || expr === "rage") {
    for (const ex of [eyeLX, eyeRX]) {
      ctx.fillStyle = expr === "rage" ? "#dc2626" : ink;
      ctx.beginPath(); ctx.ellipse(ex, eyeY + 2, 13, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ex - 3, eyeY - 4, 4, 0, Math.PI * 2); ctx.fill();
    }
    drawBrow(eyeLX, eyeY - 20, 0.42, 30, 9);
    drawBrow(eyeRX, eyeY - 20, -0.42, 30, 9);
  } else {
    for (const ex of [eyeLX, eyeRX]) {
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.ellipse(ex, eyeY, 11, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ex - 3, eyeY - 5, 3.6, 0, Math.PI * 2); ctx.fill();
    }
    if (expr === "determined") {
      drawBrow(eyeLX, eyeY - 22, 0.32, 26, 8);
      drawBrow(eyeRX, eyeY - 22, -0.32, 26, 8);
    } else if (expr === "smug") {
      drawBrow(eyeLX, eyeY - 24, 0.25, 24, 7);
      drawBrow(eyeRX, eyeY - 26, -0.3, 24, 7);
    } else {
      drawBrow(eyeLX, eyeY - 24, -0.1, 22, 6);
      drawBrow(eyeRX, eyeY - 24, 0.1, 22, 6);
    }
  }

  // Sunglasses / Glasses
  if (sunglasses || expr === "cool") {
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    for (const gx of [eyeLX - 26, eyeRX - 24]) {
      ctx.fillRect(gx, eyeY - 18, 50, 32);
      ctx.strokeRect(gx, eyeY - 18, 50, 32);
    }
    ctx.fillRect(eyeLX + 24, eyeY - 12, 24, 8);
  } else if (glasses) {
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 5.5;
    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    for (const gx of [eyeLX, eyeRX]) {
      ctx.beginPath(); ctx.arc(gx, eyeY + 2, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(eyeLX + 26, eyeY + 2); ctx.lineTo(eyeRX - 26, eyeY + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, eyeY); ctx.lineTo(eyeLX - 26, eyeY + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(eyeRX + 26, eyeY + 2); ctx.lineTo(230, eyeY); ctx.stroke();
  }

  // Mustache / Beard
  const mY = 170;
  if (mustache) {
    ctx.fillStyle = opts.hairColor || "#3f2e21";
    ctx.beginPath();
    ctx.ellipse(110, mY - 16, 22, 8, -0.15, 0, Math.PI * 2);
    ctx.ellipse(146, mY - 16, 22, 8, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  if (beard) {
    ctx.fillStyle = opts.hairColor || "#3f2e21";
    ctx.beginPath();
    ctx.arc(128, 178, 48, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fill();
  }

  // Mouth (animated with mouthQ if speaking!)
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  if (["shocked", "surprised", "yawn", "rage"].includes(expr)) {
    const rw = expr === "yawn" ? 20 : 18;
    const rh = expr === "yawn" ? 26 : 20 + mouthQ * 6;
    ctx.beginPath(); ctx.ellipse(128, mY + 2, rw, rh, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = expr === "rage" ? "#f8fafc" : "#e11d48";
    ctx.beginPath(); ctx.ellipse(128, mY + rh * 0.45, rw * 0.65, rh * 0.35, 0, 0, Math.PI * 2); ctx.fill();
  } else if (expr === "surprised_o") {
    ctx.beginPath(); ctx.arc(128, mY, 10 + mouthQ * 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fb7185";
    ctx.beginPath(); ctx.arc(128, mY + 4, 5, 0, Math.PI * 2); ctx.fill();
  } else if (["cry_sad", "nervous", "sick", "dead"].includes(expr)) {
    ctx.lineWidth = 7;
    if (mouthQ > 0.2) {
      ctx.beginPath(); ctx.ellipse(128, mY + 6, 14, 7 + mouthQ * 8, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(106, mY + 10); ctx.quadraticCurveTo(128, mY - 8, 150, mY + 10); ctx.stroke();
    }
  } else if (["laugh", "excited", "grin", "evil"].includes(expr) || (expr === "happy" && mouthQ > 0.1) || mouthQ > 0.35) {
    const openH = ["laugh", "excited"].includes(expr) ? 26 : 16 + mouthQ * 12;
    ctx.beginPath();
    ctx.moveTo(100, mY - 4);
    ctx.lineTo(156, mY - 4);
    ctx.quadraticCurveTo(156, mY + openH, 128, mY + openH);
    ctx.quadraticCurveTo(100, mY + openH, 100, mY - 4);
    ctx.fill();
    ctx.fillStyle = expr === "evil" ? "#f8fafc" : "#fb7185";
    ctx.beginPath(); ctx.ellipse(128, mY + openH * 0.65, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
  } else if (expr === "smug") {
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(106, mY + 4); ctx.quadraticCurveTo(132, mY + 14, 152, mY - 6); ctx.stroke();
  } else if (["sus", "deadpan", "thinking"].includes(expr)) {
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(106, mY + 4); ctx.lineTo(148, mY + 2); ctx.stroke();
  } else {
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(104, mY - 2); ctx.quadraticCurveTo(128, mY + 18, 152, mY - 2); ctx.stroke();
  }

  const tex = makeTex(c);
  _faceCache.set(key, tex);
  return tex;
}

const _shirtCache = new Map();
/**
 * Generate crisp torso front/back texture with emblem, collar/outfit print, or jersey number.
 */
export function getTorsoTexture(bgColor, opts = {}) {
  const key = JSON.stringify({ bgColor, ...opts });
  if (_shirtCache.has(key)) return _shirtCache.get(key);

  const [c, ctx] = mkCanvas(256, 256);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, 256, 10);

  // Outfit collar & overlay styles
  if (opts.collar === "pink_qipao") {
    ctx.fillStyle = "#f9a8d4";
    ctx.fillRect(70, 0, 116, 24);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.strokeRect(70, -4, 116, 28);
  } else if (opts.collar === "suit_tie" || opts.collar === "office_worker" || opts.collar === "ceo") {
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.moveTo(92, 0); ctx.lineTo(164, 0); ctx.lineTo(128, 128); ctx.closePath(); ctx.fill();
    ctx.fillStyle = opts.accentColor || "#dc2626";
    ctx.beginPath(); ctx.moveTo(118, 18); ctx.lineTo(138, 18); ctx.lineTo(142, 130); ctx.lineTo(128, 155); ctx.lineTo(114, 130); ctx.closePath(); ctx.fill();
  } else if (opts.collar === "lab_coat" || opts.collar === "doctor" || opts.collar === "scientist") {
    ctx.fillStyle = opts.accentColor || "#38bdf8";
    ctx.fillRect(96, 0, 64, 240);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 5;
    ctx.strokeRect(160, 100, 56, 52);
  } else if (opts.collar === "sailor" || opts.collar === "student_girl") {
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, 256, 56);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, 44); ctx.lineTo(128, 86); ctx.lineTo(256, 44); ctx.stroke();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath(); ctx.moveTo(108, 48); ctx.lineTo(148, 48); ctx.lineTo(128, 108); ctx.closePath(); ctx.fill();
  } else if (opts.collar === "skeleton") {
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(118, 22, 20, 190);
    for (let y = 42; y <= 142; y += 32) ctx.fillRect(58, y, 140, 16);
  } else if (opts.collar === "police" || opts.collar === "police_officer") {
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(178, 86, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 212, 256, 44);
  } else if (opts.collar === "hoodie" || opts.collar === "gamer") {
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(58, 168, 140, 64);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(108, 20); ctx.lineTo(108, 92); ctx.moveTo(148, 20); ctx.lineTo(148, 92); ctx.stroke();
  }

  // Emblems
  if (opts.emblem === "star") {
    ctx.fillStyle = opts.emblemColor || "#ffffff";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 52 : 22;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = 128 + Math.cos(a) * r;
      const py = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (opts.emblem === "saturn") {
    const col = opts.emblemColor || "#6b4f3a";
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(128, 128, 34, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(-0.42);
    ctx.strokeStyle = col;
    ctx.lineWidth = 11;
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 16, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  } else if (opts.emblem === "bolt" || opts.emblem === "lightning") {
    ctx.fillStyle = opts.emblemColor || "#facc15";
    ctx.beginPath();
    ctx.moveTo(142, 70);
    ctx.lineTo(96, 134);
    ctx.lineTo(126, 134);
    ctx.lineTo(112, 190);
    ctx.lineTo(164, 118);
    ctx.lineTo(132, 118);
    ctx.closePath();
    ctx.fill();
  } else if (opts.emblem === "heart") {
    ctx.fillStyle = opts.emblemColor || "#ffffff";
    ctx.beginPath();
    ctx.moveTo(128, 168);
    ctx.bezierCurveTo(68, 132, 72, 82, 104, 82);
    ctx.bezierCurveTo(120, 82, 128, 96, 128, 104);
    ctx.bezierCurveTo(128, 96, 136, 82, 152, 82);
    ctx.bezierCurveTo(184, 82, 188, 132, 128, 168);
    ctx.fill();
  } else if (opts.emblem === "paw") {
    ctx.fillStyle = opts.emblemColor || "#f472b6";
    ctx.beginPath(); ctx.ellipse(128, 146, 28, 22, 0, 0, Math.PI * 2); ctx.fill();
    for (const [px, py] of [[96, 112], [116, 98], [140, 98], [160, 112]]) {
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
    }
  } else if (opts.emblem === "crown") {
    ctx.fillStyle = opts.emblemColor || "#facc15";
    ctx.beginPath();
    ctx.moveTo(76, 160); ctx.lineTo(76, 102); ctx.lineTo(104, 130); ctx.lineTo(128, 92);
    ctx.lineTo(152, 130); ctx.lineTo(180, 102); ctx.lineTo(180, 160); ctx.closePath(); ctx.fill();
  }

  if (opts.backNumber !== undefined && opts.backNumber !== null) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 128px Roboto, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(opts.backNumber), 128, 132);
  }

  const tex = makeTex(c);
  _shirtCache.set(key, tex);
  return tex;
}

/**
 * Classic subtle Roblox plastic stud grid texture for bases, roads, roofs, and blocks.
 */
export function getRobloxStudTexture(baseColor = "#48d468", repeatX = 12, repeatY = 12, studAlpha = 0.14) {
  const [c, ctx] = mkCanvas(128, 128);
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = `rgba(255,255,255,${studAlpha})`;
  ctx.strokeStyle = `rgba(0,0,0,${studAlpha})`;
  ctx.lineWidth = 3;
  for (const gx of [32, 96]) {
    for (const gy of [32, 96]) {
      ctx.beginPath(); ctx.arc(gx, gy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
  return makeTex(c, true, [repeatX, repeatY]);
}

export function getShopSignTexture(text, bg = "#0f766e", fg = "#ffffff", border = "#fde047") {
  const [c, ctx] = mkCanvas(512, 160);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 144);
  ctx.fillStyle = fg;
  ctx.font = "900 62px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 82);
  return makeTex(c);
}

/**
 * Generate a custom poster / bulletin board texture for any story ("TUYỂN...", "CẤM...", "THÔNG BÁO...").
 */
export function getPosterBoardTexture(title = "THÔNG BÁO", lines = [], opts = {}) {
  const [c, ctx] = mkCanvas(512, 340);
  ctx.fillStyle = opts.bg || "#f8fafc";
  ctx.fillRect(0, 0, 512, 340);
  ctx.strokeStyle = opts.border || "#dc2626";
  ctx.lineWidth = 16;
  ctx.strokeRect(12, 12, 488, 316);
  ctx.fillStyle = opts.titleColor || "#dc2626";
  ctx.font = "900 46px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title, 256, 98);
  ctx.fillStyle = opts.textColor || "#18181b";
  ctx.font = "800 34px Roboto, Arial, sans-serif";
  lines.slice(0, 3).forEach((ln, i) => {
    ctx.fillText(ln, 256, 174 + i * 56);
  });
  return makeTex(c);
}

export function getRecruitSignTexture() {
  return getPosterBoardTexture("TUYỂN CẦU THỦ", ["không cần giỏi,", "chỉ cần thích đá bóng"]);
}

export function getChalkboardTexture(lines = ["KẾ HOẠCH BÍ MẬT", "HÀNH ĐỘNG NGAY"], diagram = "→   ●   ↗") {
  const [c, ctx] = mkCanvas(512, 360);
  ctx.fillStyle = "#2b4232";
  ctx.fillRect(0, 0, 512, 360);
  ctx.strokeStyle = "#855228";
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 490, 338);
  ctx.fillStyle = "#f1f5f9";
  ctx.strokeStyle = "#f1f5f9";
  ctx.font = "bold 36px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  if (diagram) ctx.fillText(diagram, 256, 86);
  ctx.font = "900 44px Roboto, Arial, sans-serif";
  lines.slice(0, 3).forEach((ln, i) => {
    ctx.fillText(ln, 256, 180 + i * 62);
  });
  return makeTex(c);
}

export function getTacticBoardTexture() {
  const [c, ctx] = mkCanvas(512, 360);
  ctx.fillStyle = "#2b4232";
  ctx.fillRect(0, 0, 512, 360);
  ctx.strokeStyle = "#855228";
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 490, 338);
  ctx.fillStyle = "#f1f5f9";
  ctx.strokeStyle = "#f1f5f9";
  ctx.font = "bold 36px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("→   ●   ↗", 256, 78);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(170, 126, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(342, 126, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.font = "bold 26px Roboto, Arial, sans-serif";
  ctx.fillText("V", 170, 135);
  ctx.fillText("• • •", 256, 133);
  ctx.fillText("B", 342, 135);
  ctx.font = "900 48px Roboto, Arial, sans-serif";
  ctx.fillText("NHÌN 1 CHỖ", 256, 214);
  ctx.fillText("SÚT 1 CHỖ", 256, 282);
  return makeTex(c);
}

export function getSoccerBallTexture() {
  const [c, ctx] = mkCanvas(512, 256);
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = "#18181b";
  const spots = [
    [64, 64], [192, 64], [320, 64], [448, 64],
    [128, 128], [256, 128], [384, 128], [0, 128], [512, 128],
    [64, 192], [192, 192], [320, 192], [448, 192]
  ];
  for (const [x, y] of spots) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const px = x + Math.cos(a) * 26;
      const py = y + Math.sin(a) * 26;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  return makeTex(c);
}

export function getPitchTexture() {
  const [c, ctx] = mkCanvas(1024, 1536);
  ctx.fillStyle = "#48d468";
  ctx.fillRect(0, 0, 1024, 1536);
  ctx.fillStyle = "#41c960";
  for (let i = 0; i < 12; i += 2) ctx.fillRect(0, i * 128, 1024, 128);
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, 928, 1440);
  ctx.beginPath(); ctx.moveTo(48, 768); ctx.lineTo(976, 768); ctx.stroke();
  ctx.beginPath(); ctx.arc(512, 768, 150, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath(); ctx.arc(512, 768, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeRect(232, 48, 560, 220);
  ctx.strokeRect(352, 48, 320, 88);
  ctx.strokeRect(232, 1268, 560, 220);
  ctx.strokeRect(352, 1400, 320, 88);
  return makeTex(c);
}

export function getCourtyardTexture(baseHex = "#cbd5e1", accentHex = "#94a3b8") {
  const [c, ctx] = mkCanvas(1024, 1024);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }
  return makeTex(c);
}
