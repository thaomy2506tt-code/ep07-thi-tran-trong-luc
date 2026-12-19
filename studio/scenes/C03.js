import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C03", title: "Hội chợ bay lên", color: "#FACC15", lineIds: ["L05", "L06"] };

const cakeFlyUp = (cast, world, u) => {
  const lm = cast.town_props?.userData?.landmarks;
  if (!lm?.cake) return;
  lm.cake.position.set(-4.8 + u * 1.3, 0.9 + u * 3.6, -4.5 + u * 1.2);
  lm.cake.rotation.y = u * 2.4;
  lm.cake.rotation.z = u * 0.35;
};
const cartFlyUp = (cast, world, u) => {
  const lm = cast.town_props?.userData?.landmarks;
  if (!lm?.cart) return;
  lm.cart.position.set(4.8 - u * 0.7, u * 2.4, -4.5 + u * 0.9);
  lm.cart.rotation.z = u * 0.18;
};

export function buildShots(lines) { return buildEpisodeShots(lines, "C03", CLIP_META.title, [
  { lineId: "L05", wide: true, height: 20, hud: "CỨU CÁI BÁNH!", color: "#F97316", onFrame: cakeFlyUp, actors: [actor("baker", [-5.0, 0, -3.2], "raise_both", "shocked", { talking: true, pos1: [-4.8, 1.3, -3.3] }), actor("bo", [-0.6, 0.3, 1], "scared_shake", "nervous", { pos1: [-0.6, 1.1, 1.1] }), actor("nhi", [1.3, 0, 0], "point_right", "nervous"), actor("toy_ship", [4, 5, -8], "idle", "smile", { pos1: [3.4, 6.2, -7] })] },
  { lineId: "L06", wide: true, height: 18, hud: "PHÁT THƯ TẬN MÁI!", color: "#38BDF8", onFrame: cartFlyUp, actors: [actor("mailman", [4.7, 2.6, -4.2], "hold_up", "smile", { talking: true, prop: "paper", pos1: [4.1, 5.3, -3.5] }), actor("baker", [-4.4, 1.6, -3.8], "hold_both_front", "shocked", { pos1: [-4.1, 2.9, -4] }), actor("bo", [-0.7, 0.5, 0.8], "scared_shake", "nervous", { pos1: [-0.7, 1.5, 1] }), actor("nhi", [1.2, 0, 0], "hold_both_front", "surprised")] }
]); }
