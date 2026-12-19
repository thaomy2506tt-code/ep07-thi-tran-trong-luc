/**
 * Crisp comic HUD top pills, optional hook banner/progress bar, camera flash,
 * and 2-4 word black-outlined bottom subtitles (720x1280 canvas).
 */

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const BADGE_PALETTES = {
  yellow: { bg: "#fde047", fg: "#18181b", sub: "#18181b", border: "#18181b" },
  red:    { bg: "#dc2626", fg: "#ffffff", sub: "#fef08a", border: "#18181b" },
  green:  { bg: "#16a34a", fg: "#ffffff", sub: "#ecfdf5", border: "#18181b" },
  blue:   { bg: "#2563eb", fg: "#ffffff", sub: "#dbeafe", border: "#18181b" },
  purple: { bg: "#7c3aed", fg: "#ffffff", sub: "#ede9fe", border: "#18181b" },
  dark:   { bg: "#1e293b", fg: "#ffffff", sub: "#cbd5e1", border: "#0f172a" },
  white:  { bg: "#ffffff", fg: "#18181b", sub: "#334155", border: "#18181b" },
  orange: { bg: "#ea580c", fg: "#ffffff", sub: "#ffedd5", border: "#18181b" },
};

function drawPill(ctx, text, subtext, cx, cy, style = "yellow", tilt = 0, scale = 1.0) {
  const pal = BADGE_PALETTES[style] || BADGE_PALETTES.yellow;
  ctx.save();
  ctx.translate(cx, cy);
  if (tilt) ctx.rotate(tilt);
  ctx.scale(scale, scale);

  ctx.font = "900 42px Roboto, Arial, sans-serif";
  const tw = ctx.measureText(text).width;
  let sw = 0;
  if (subtext) {
    ctx.font = "800 24px Roboto, Arial, sans-serif";
    sw = ctx.measureText(subtext).width;
  }
  const pw = Math.min(680, Math.max(tw, sw) + 64);
  const ph = subtext ? 104 : 68;
  const x = -pw / 2;
  const y = -ph / 2;

  ctx.fillStyle = "rgba(0,0,0,0.42)";
  roundRectPath(ctx, x + 4, y + 6, pw, ph, 18);
  ctx.fill();

  ctx.fillStyle = pal.bg;
  roundRectPath(ctx, x, y, pw, ph, 18);
  ctx.fill();

  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 5;
  roundRectPath(ctx, x, y, pw, ph, 18);
  ctx.stroke();

  ctx.fillStyle = pal.fg;
  ctx.font = "900 42px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, subtext ? -16 : 2, pw - 28);

  if (subtext) {
    ctx.fillStyle = pal.sub;
    ctx.font = "800 24px Roboto, Arial, sans-serif";
    ctx.fillText(subtext, 0, 24, pw - 28);
  }
  ctx.restore();
}

function drawCtaBanner(ctx, W, localTime, ctaSpec) {
  const cy = ctaSpec.y ?? 224;
  const cx = W / 2;
  const bw = 610;
  const bh = 86;
  const x = cx - bw / 2;
  const y = cy - bh / 2;

  const pop = Math.min(1, localTime / 0.18);
  const pulse = 1 + 0.03 * Math.sin(localTime * 7);
  const sc = (0.8 + 0.2 * Math.sin((pop * Math.PI) / 2)) * pulse;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.translate(-cx, -cy);

  // Dark card backdrop
  ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
  roundRectPath(ctx, x, y, bw, bh, 22);
  ctx.fill();
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  roundRectPath(ctx, x, y, bw, bh, 22);
  ctx.stroke();

  // LIKE pill
  ctx.fillStyle = "#2563eb";
  roundRectPath(ctx, x + 16, y + 14, 152, 58, 14);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, x + 16, y + 14, 152, 58, 14);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 26px Roboto, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("👍 LIKE", x + 92, cy + 1);

  // SUBSCRIBE red pill
  ctx.fillStyle = "#dc2626";
  roundRectPath(ctx, x + 182, y + 12, 276, 62, 14);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  roundRectPath(ctx, x + 182, y + 12, 276, 62, 14);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 29px Roboto, Arial, sans-serif";
  ctx.fillText(ctaSpec.label || "ĐĂNG KÝ KÊNH", x + 320, cy + 1);

  // BELL pill
  const bellGlow = 0.8 + 0.2 * Math.sin(localTime * 10);
  ctx.fillStyle = `rgba(250, 204, 21, ${bellGlow})`;
  roundRectPath(ctx, x + 472, y + 14, 122, 58, 14);
  ctx.fill();
  ctx.fillStyle = "#18181b";
  ctx.font = "900 25px Roboto, Arial, sans-serif";
  ctx.fillText("🔔 BẬT", x + 533, cy + 1);

  ctx.restore();
}

export function drawHUD(ctx, W, H, hudSpec, subtitleText, localTime, flashAlpha = 0, opts = {}) {
  ctx.clearRect(0, 0, W, H);

  // Subtle top progress bar if progress01 provided
  if (typeof opts.progress01 === "number") {
    ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
    ctx.fillRect(0, 0, W, 6);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 0, Math.max(0, Math.min(1, opts.progress01)) * W, 6);
  }

  // Dramatic dark vignette for mystery/horror/climax moments
  if (opts.vignette) {
    const g = ctx.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, H * 0.65);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(0,0,0,${opts.vignette})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // Top Comic Badges (spring pop-in at shot start)
  const pop = Math.min(1, localTime / 0.14);
  const s = 0.85 + 0.15 * Math.sin((pop * Math.PI) / 2);

  if (hudSpec) {
    const badges = Array.isArray(hudSpec) ? hudSpec : [hudSpec];
    badges.forEach((raw, idx) => {
      const b = typeof raw === "string" ? { text: raw, style: "yellow" } : (raw || {});
      const text = typeof b.text === "string" ? b.text : "";
      const sub = typeof b.sub === "string" ? b.sub : "";
      if (!text) return;
      const cy = b.y ?? (112 + idx * 94);
      const cx = b.x ?? W / 2;
      drawPill(ctx, text, sub, cx, cy, b.style || "yellow", b.tilt || 0, s);
    });
  }

  // Visual Like, Subscribe & Bell CTA Banner (Ending Shot)
  if (opts.cta) {
    drawCtaBanner(ctx, W, localTime, opts.cta);
  }

  // Camera Flash overlay
  if (flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, flashAlpha)})`;
    ctx.fillRect(0, 0, W, H);
  }

  // Crisp 2-4 word black-outlined bottom subtitle
  if (subtitleText) {
    ctx.save();
    ctx.font = "900 46px Roboto, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const words = subtitleText.split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > 580 && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);

    const baseY = H * 0.785 - ((lines.length - 1) * 54) / 2;
    lines.forEach((line, i) => {
      const ly = baseY + i * 54;
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 4;
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 11;
      ctx.strokeText(line, W / 2, ly);
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(line, W / 2, ly);
    });
    ctx.restore();
  }
}
