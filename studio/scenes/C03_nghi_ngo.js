/**
 * Clip C03 — Nghi ngờ biểu cảm Con Vàng.
 */
export const CLIP_META = {
  id: "C03",
  title: "03. Ánh mắt nghi ngờ",
  color: "#3b82f6",
  lineIds: ["L03"],
};

export function buildShots(lineMap) {
  const L03 = lineMap.L03;
  if (!L03) return [];
  return [{
    lineId: "L03",
    spk: L03.spk,
    startSec: L03.startSec,
    endSec: L03.endSec,
    speechEnd: L03.startSec + L03.speechSec,
    mode: "day",
    hud: [{ text: "NGHI NGỜ!", style: "white", tilt: 0.04 }],
    cam0: [1.0, 2.2, 5.2],
    cam1: [0.7, 2.15, 4.7],
    ta0: [0, 1.3, -0.6],
    ta1: [0, 1.3, -0.6],
    actors: [
      { id: "main_nam", pos: [-0.95, 0, -0.5], yaw: 0.35, pose: "idle", expr: "sus" },
      { id: "main_nu", pos: [0.95, 0, -0.5], yaw: -0.45, pose: "wave_talk", expr: "smug" },
      { id: "con_vang", pos: [0.0, 0, -1.5], yaw: 0, talking: false, nod: true },
    ],
  }];
}
