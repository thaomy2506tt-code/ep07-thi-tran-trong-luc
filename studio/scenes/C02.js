import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C02", title: "Cơn giận làm trời nghiêng", color: "#F97316", lineIds: ["L03", "L04"] };
export function buildShots(lines) { return buildEpisodeShots(lines, "C02", CLIP_META.title, [
  { lineId: "L03", wide: true, height: 22, hud: "NĂNG LỰC THỨC TỈNH!", color: "#F97316", flashAt: 0.1, actors: [actor("bo", [-0.7, 0, 1], "scared_shake", "rage", { pos1: [-0.7, 0.9, 1.1] }), actor("nhi", [1.3, 0, 1], "hold_both_front", "surprised"), actor("toy_ship", [2.8, 2.8, -5], "idle", "smile", { pos1: [2.4, 4.4, -4] })] },
  { lineId: "L04", close: [-0.7, 2.0, 5.5, -0.6, 1.5, 0], hud: "TRỌNG LỰC ĐẢO CHIỀU!", color: "#FB7185", actors: [actor("bo", [-0.6, 0.9, 0], "scared_shake", "surprised_o", { talking: true, pos1: [-0.6, 2.1, 0.2] }), actor("nhi", [1.2, 0, 0.7], "hold_both_front", "shocked"), actor("toy_ship", [2.3, 3.5, -3], "idle", "smile", { pos1: [2.0, 5.2, -2] })] }
]); }
