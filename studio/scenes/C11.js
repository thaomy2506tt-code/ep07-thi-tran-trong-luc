import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C11", title: "Đưa phi thuyền về nhà", color: "#0EA5E9", lineIds: ["L21", "L22"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C11", CLIP_META.title, [
  { lineId: "L21", wide: true, height: 22, hud: "THỊ TRẤN TRỞ LẠI!", color: "#34D399", actors: [actor("bo", [-0.6, 0, 0.7], "hold_both_front", "determined"), actor("nhi", [1, 0, 0.8], "point_right", "happy"), actor("toy_ship", [0.85, 6.3, -16.15], "idle", "smile", { pos1: [0.8, 5.2, -16] }), actor("mailman", [4.7, 1.8, -4.2], "hold_up", "smile", { prop: "paper", pos1: [4.8, 0, -4.4] }), actor("baker", [-4.7, 0, -4.2], "cheer", "laugh")] },
  { lineId: "L22", close: [-0.7, 2, 5.8, -0.6, 1.45, 0.2], hud: "PHI THUYỀN VỀ RỒI!", color: "#38BDF8", actors: [actor("bo", [-0.6, 0, 0.2], "cheer", "happy", { talking: true }), actor("nhi", [1.2, 0, 0.7], "cheer", "laugh"), actor("toy_ship", [0.25, 0.1, 0.35])] }
]); }
