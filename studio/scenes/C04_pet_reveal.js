/**
 * Clip C04 — Cận cảnh Con Vàng phán câu chốt.
 */
export const CLIP_META = {
  id: "C04",
  title: "04. Con Vàng phán",
  color: "#8b5cf6",
  lineIds: ["L04"],
};

export function buildShots(lineMap) {
  const L04 = lineMap.L04;
  if (!L04) return [];
  return [{
    lineId: "L04",
    spk: L04.spk,
    startSec: L04.startSec,
    endSec: L04.endSec,
    speechEnd: L04.startSec + L04.speechSec,
    mode: "day",
    hud: [{ text: "GÂU!!", sub: "Con Vàng phán", style: "orange" }],
    cam0: [0.9, 1.45, 2.3],
    cam1: [0.5, 1.35, 1.8],
    ta0: [0.0, 0.82, -1.5],
    ta1: [0.0, 0.85, -1.5],
    actors: [
      { id: "main_nam", pos: [-1.2, 0, -0.5], yaw: 0.6, pose: "idle", expr: "surprised_o" },
      { id: "main_nu", pos: [1.2, 0, -0.5], yaw: -0.6, pose: "idle", expr: "happy" },
      { id: "con_vang", pos: [0.0, 0, -1.5], yaw: 0.1, talking: true, nod: true },
    ],
  }];
}
