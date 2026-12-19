import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C09", title: "Kế hoạch hạ cánh", color: "#8B5CF6", lineIds: ["L17", "L18"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C09", CLIP_META.title, [
  { lineId: "L17", wide: true, height: 23, hud: "HẠ TỪNG THỨ MỘT!", color: "#A78BFA", actors: [actor("nhi", [0.8, 0, 0.6], "point_right", "determined", { talking: true }), actor("bo", [-0.8, 0, 0.6], "hold_both_front", "thinking"), actor("mailman", [4.8, 5, -4], "hold_up", "smile", { prop: "paper", pos1: [4.7, 3.9, -4] }), actor("baker", [-4.7, 2.4, -4], "hold_both_front", "surprised", { pos1: [-4.7, 1.3, -4] })] },
  { lineId: "L18", close: [1.0, 2.1, 6.0, 0.6, 1.4, 0.3], hud: "THƯ TẬN MÁI NHÀ!", color: "#60A5FA", actors: [actor("mailman", [0.6, 1.0, 0.5], "hold_up", "happy", { talking: true, prop: "paper", pos1: [0.6, 1.8, 0.4] }), actor("bo", [-1.2, 0.4, 0.7], "head_tilt", "surprised"), actor("nhi", [1.9, 0, 0.9], "cheer", "laugh")] }
]); }
