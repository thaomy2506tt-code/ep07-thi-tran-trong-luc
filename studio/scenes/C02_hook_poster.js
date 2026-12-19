/**
 * Clip C02 — Đọc tờ thông báo đỏ.
 */
export const CLIP_META = {
  id: "C02",
  title: "02. Tờ thông báo",
  color: "#f59e0b",
  lineIds: ["L02"],
};

export function buildShots(lineMap) {
  const L02 = lineMap.L02;
  if (!L02) return [];
  return [{
    lineId: "L02",
    spk: L02.spk,
    startSec: L02.startSec,
    endSec: L02.endSec,
    speechEnd: L02.startSec + L02.speechSec,
    mode: "day",
    poster: true,
    hud: [{ text: "THÔNG BÁO ĐỎ", style: "yellow" }],
    cam0: [-1.0, 2.2, 5.3],
    cam1: [-0.8, 2.15, 4.9],
    ta0: [0.1, 1.35, -0.5],
    ta1: [0.1, 1.35, -0.5],
    actors: [
      { id: "main_nam", pos: [-0.85, 0, -0.5], yaw: 0.25, pose: "point_right", prop: "paper", expr: "determined" },
      { id: "main_nu", pos: [0.85, 0, -0.5], yaw: -0.25, pose: "head_tilt", expr: "thinking" },
      { id: "con_vang", pos: [0.0, 0, -1.6], yaw: 0.15, talking: false },
    ],
  }];
}
