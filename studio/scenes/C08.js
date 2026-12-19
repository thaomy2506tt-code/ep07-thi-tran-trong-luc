import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C08", title: "Phi thuyền mắc trên tháp", color: "#F59E0B", lineIds: ["L15", "L16"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C08", CLIP_META.title, [
  { lineId: "L15", wide: true, height: 25, hud: "TÌM THẤY RỒI!", color: "#FACC15", actors: [actor("bo", [-0.6, 0, 1], "point_right", "surprised"), actor("nhi", [1, 0, 1], "point_right", "determined"), actor("toy_ship", [0.85, 6.3, -16.15])] },
  { lineId: "L16", close: [-0.7, 2.0, 5.7, -0.4, 1.45, 0.2], hud: "TỪNG THỨ MỘT!", color: "#38BDF8", actors: [actor("bo", [-0.4, 0, 0.2], "hold_up", "determined", { talking: true }), actor("nhi", [1.4, 0, 0.7], "cheer", "happy"), actor("toy_ship", [1.2, 4, -4])] }
]); }
