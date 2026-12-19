import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C04", title: "Vịt bay và chậu mũ", color: "#A78BFA", lineIds: ["L07", "L08"] };

const duckFlap = (cast, world, u, tSec) => {
  for (const id of ["duck1", "duck2", "duck3"]) {
    const d = cast[id];
    if (!d) continue;
    for (const child of d.children) child.position.y = Math.sin(tSec * 9 + child.position.x * 4) * 0.05;
  }
};

export function buildShots(lines) { return buildEpisodeShots(lines, "C04", CLIP_META.title, [
  { lineId: "L07", wide: true, height: 24, hud: "VỊT BAY QUA!", color: "#FACC15", onFrame: duckFlap, actors: [actor("bo", [-0.5, 0.8, 0], "scared_shake", "nervous", { pos1: [-0.5, 1.9, 0.2] }), actor("nhi", [1.3, 0, 0], "hold_both_front", "surprised"), actor("duck1", [-4.8, 4.4, -2.0], "idle", "happy", { pos1: [4.4, 6.6, -3.2] }), actor("duck2", [-5.4, 5.3, -2.7], "idle", "happy", { pos1: [3.2, 7.6, -3.6] }), actor("duck3", [-4.2, 3.7, -1.5], "idle", "happy", { pos1: [5.2, 5.5, -2.5] })] },
  { lineId: "L08", close: [1.1, 2.1, 5.8, 0.8, 1.5, -0.5], hud: "MŨ BẢO HỘ MỚI?", color: "#A78BFA", actors: [actor("mayor", [0.8, 0, 0], "head_tilt", "deadpan", { talking: true }), actor("pot_hat", [0.8, 1.98, 0]), actor("bo", [-1.5, 0, 1.1], "raise_both", "shocked"), actor("nhi", [2.0, 0, 1.2], "cheer", "laugh")] }
]); }
