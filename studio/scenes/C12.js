import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C12", title: "Sinh nhật bay bổng", color: "#EC4899", lineIds: ["L23", "L24"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C12", CLIP_META.title, [
  { lineId: "L23", close: [0.2, 2.2, 6.2, 0.2, 1.4, 0.1], hud: "SINH NHẬT BAY BỔNG!", color: "#F472B6", actors: [actor("nhi", [0.2, 0, 0.1], "wave_talk", "laugh", { talking: true }), actor("bo", [-1.1, 0, 0.6], "cheer", "happy")] },
  { lineId: "L24", close: [1.1, 2.1, 6.0, 0.9, 1.4, 0.2], hud: "AI ĂN CHỮ MẤT RỒI?", color: "#FACC15", actors: [actor("mayor", [0.9, 0, 0.2], "head_tilt", "deadpan", { talking: true }), actor("pot_hat", [0.9, 1.95, 0.2]), actor("bo", [-0.8, 0, 0.7], "cheer", "laugh"), actor("nhi", [2.4, 0, 0.8], "cheer", "laugh")] }
]); }
