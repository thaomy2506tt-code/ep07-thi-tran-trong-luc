import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C01", title: "Sinh nhật thứ năm", color: "#38BDF8", lineIds: ["L01", "L02"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C01", CLIP_META.title, [
  { lineId: "L01", wide: true, height: 18, hud: "THỊ TRẤN MÂY MỞ", actors: [actor("bo", [-1.2, 0, 1], "idle", "cute"), actor("nhi", [1.25, 0, 0], "idle", "happy")] },
  { lineId: "L02", close: [-0.8, 2.1, 5.7, -0.75, 1.5, 0.6], hud: "MẤT PHI THUYỀN!", color: "#FB7185", actors: [actor("bo", [-0.75, 0, 0.5], "scared_shake", "cry_sad", { talking: true }), actor("nhi", [1.2, 0, 1.0], "head_tilt", "thinking")] }
]); }
