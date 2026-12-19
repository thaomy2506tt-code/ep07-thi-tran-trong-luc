import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C07", title: "Hít bánh, thổi nến", color: "#38BDF8", lineIds: ["L13", "L14"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C07", CLIP_META.title, [
  { lineId: "L13", close: [-0.45, 2.2, 6.3, -0.45, 1.3, 0.4], hud: "HÍT VÀO... THỞ RA", color: "#38BDF8", actors: [actor("nhi", [0.1, 0, 0.4], "wave_talk", "happy", { talking: true }), actor("bo", [-1.3, 0.6, 0.5], "scared_shake", "nervous")] },
  { lineId: "L14", close: [-0.5, 2.0, 5.4, -0.45, 1.5, 0.2], hud: "BO BÌNH TĨNH LẠI!", color: "#34D399", actors: [actor("bo", [-0.4, 0, 0.2], "idle", "happy", { talking: true }), actor("nhi", [1.35, 0, 0.6], "cheer", "laugh")] }
]); }
