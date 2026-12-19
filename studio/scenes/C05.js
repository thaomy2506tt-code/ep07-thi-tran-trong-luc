import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C05", title: "Nhi bò tới giúp Bo", color: "#EC4899", lineIds: ["L09", "L10"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C05", CLIP_META.title, [
  { lineId: "L09", close: [-0.2, 2.1, 7.1, -0.2, 1.3, 0.5], hud: "BÌNH TĨNH NÀO!", color: "#34D399", actors: [actor("nhi", [-2.3, 0, 0.3], "crawl", "determined", { talking: true, yaw: 1.15, pos1: [-0.5, 0, 0.4] }), actor("bo", [1.2, 0.7, 0.8], "scared_shake", "nervous", { pos1: [1.2, 1.5, 0.9] }), actor("toy_ship", [3, 4.2, -5], "idle", "smile", { pos1: [2.7, 5.4, -4] })] },
  { lineId: "L10", close: [-0.8, 2.0, 5.5, -0.6, 1.4, 0.4], hud: "CON TÌM KHÔNG THẤY!", color: "#FB7185", actors: [actor("bo", [-0.6, 0.65, 0.3], "bend_down", "cry_sad", { talking: true }), actor("nhi", [1.25, 0.15, 0.8], "hold_both_front", "happy")] }
]); }
