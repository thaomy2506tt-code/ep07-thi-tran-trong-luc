/**
 * Clip C05 — Phần Kết (Cliffhanger/Chốt ý) + Màn hình Kêu Gọi Like & Subscribe (BẮT BUỘC).
 * Tự tách mỗi câu thành 1 micro-clip riêng (`C05_S01`, `C05_S02`...).
 */
export const CLIP_META = {
  id: "C05",
  title: "05. Phần Kết & Like/Subscribe",
  color: "#10b981",
  lineIds: ["L05", "L06"],
  splitByShot: true,
};

export function buildShots(lineMap, remainingLines = []) {
  const fallback = [lineMap.L05, lineMap.L06].filter(Boolean);
  const targetLines = remainingLines.length ? remainingLines : fallback;

  return targetLines.map((ln, idx) => {
    const isFinalCta = idx === targetLines.length - 1;
    return {
      lineId: ln.id,
      spk: ln.spk,
      startSec: ln.startSec,
      endSec: ln.endSec,
      speechEnd: ln.startSec + ln.speechSec,
      mode: "sunset",
      hud: isFinalCta
        ? [{ text: "ĐÓN XEM TẬP SAU!", style: "yellow", tilt: -0.02, y: 108 }]
        : [{ text: "CHUYỆN CHƯA HẾT...", style: "red", tilt: -0.02 }],
      cta: isFinalCta ? { label: "ĐĂNG KÝ KÊNH", y: 214 } : null,
      cam0: isFinalCta ? [-0.6, 2.3, 5.5] : [-1.0, 2.25, 5.2],
      cam1: isFinalCta ? [0.0, 2.3, 5.1] : [0.0, 2.25, 4.9],
      ta0: [0, 1.35, -0.5],
      ta1: [0, 1.35, -0.5],
      actors: [
        { id: "main_nam", pos: [-0.85, 0, -0.5], yaw: 0.2, pose: isFinalCta ? "cheer" : "wave_talk", expr: isFinalCta ? "laugh" : "determined" },
        { id: "main_nu", pos: [0.85, 0, -0.5], yaw: -0.2, pose: isFinalCta ? "cheer" : "idle", expr: isFinalCta ? "star_eyes" : "happy" },
        { id: "con_vang", pos: [0.0, 0, -1.6], yaw: 0, talking: true, nod: true },
      ],
    };
  });
}
