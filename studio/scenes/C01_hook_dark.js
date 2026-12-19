/**
 * Clip C01 — Hook 0-3s mở màn (đoạn ngắn 1 nhịp).
 */
export const CLIP_META = {
  id: "C01",
  title: "01. Hook nửa đêm",
  color: "#ef4444",
  lineIds: ["L01"],
};

export function buildShots(lineMap) {
  const L01 = lineMap.L01;
  if (!L01) return [];
  return [{
    lineId: "L01",
    spk: L01.spk,
    startSec: L01.startSec,
    endSec: L01.endSec,
    speechEnd: L01.startSec + L01.speechSec,
    mode: "night",
    vignette: 0.35,
    hud: [{ text: "CHUYỆN LẠ!", sub: "Tập mới", style: "red", tilt: -0.03 }],
    cam0: [1.1, 2.25, 5.4],
    cam1: [0.85, 2.2, 4.9],
    ta0: [0, 1.35, -0.5],
    ta1: [0, 1.35, -0.5],
    actors: [
      { id: "main_nam", pos: [-0.85, 0, -0.5], yaw: 0.25, pose: "scared_shake", expr: "shocked" },
      { id: "main_nu", pos: [0.85, 0, -0.5], yaw: -0.25, pose: "raise_both", expr: "surprised_o" },
      { id: "con_vang", pos: [0.0, 0, -1.6], yaw: 0, talking: false },
    ],
  }];
}
