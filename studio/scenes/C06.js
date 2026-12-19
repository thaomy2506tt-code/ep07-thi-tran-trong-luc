import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C06", title: "Bò men theo dây đèn", color: "#22C55E", lineIds: ["L11", "L12"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C06", CLIP_META.title, [
  { lineId: "L11", close: [0.1, 2.3, 6.8, 0.1, 1.15, 0.3], hud: "TỚ Ở ĐÂY NÈ!", color: "#34D399", actors: [actor("nhi", [1.9, 0, 0.7], "crawl", "smile", { talking: true, yaw: -1.2, pos1: [-0.7, 0, 0.5] }), actor("bo", [-1.6, 0, 1.0], "head_tilt", "nervous")] },
  { lineId: "L12", wide: true, height: 19, hud: "BÁNH VÒNG BAY NGANG!", color: "#F97316", onFrame: (cast, world, u, tSec) => { const d = cast.donut; if (d) for (const child of d.children) child.rotation.y = tSec * 7; }, actors: [actor("nhi", [0, 0.1, 0.1], "crawl", "surprised", { yaw: 1.2, pos1: [0.5, 0, 0.2] }), actor("bo", [-1.6, 0, 0.3], "hold_both_front", "surprised"), actor("baker", [-4.6, 1.2, -4], "point_right", "shocked", { pos1: [-4.3, 2.4, -3.8] }), actor("donut", [3.4, 2.4, 0.2], "idle", "smile", { pos1: [-3.4, 2.9, -1.4] })] }
]); }
