import { buildEpisodeShots, actor } from "./scene_helpers.js";
export const CLIP_META = { id: "C10", title: "Hạ bánh trước, bác đưa thư sau", color: "#F97316", lineIds: ["L19", "L20"] };

const landCakeAndCart = (cast, world, u) => {
  const lm = cast.town_props?.userData?.landmarks;
  if (lm?.cake) {
    lm.cake.position.set(-4.8, 3.8 - u * 2.9, -4.5);
    lm.cake.rotation.y = (1 - u) * 1.8;
    lm.cake.rotation.z = (1 - u) * 0.3;
  }
  if (lm?.cart) {
    lm.cart.position.set(4.8, 2.6 - u * 2.6, -4.5);
    lm.cart.rotation.z = (1 - u) * 0.15;
  }
};

export function buildShots(lines) { return buildEpisodeShots(lines, "C10", CLIP_META.title, [
  { lineId: "L19", wide: true, height: 22, hud: "HẠ CÁNH TỪ TỪ!", color: "#38BDF8", onFrame: landCakeAndCart, actors: [actor("bo", [-0.8, 0, 0.6], "hold_both_front", "determined", { talking: true }), actor("nhi", [1, 0, 0.8], "point_right", "happy"), actor("baker", [-5.0, 3.4, -3.4], "raise_both", "shocked", { pos1: [-5.0, 0, -3.4] }), actor("mailman", [4.7, 4.4, -4.2], "hold_up", "smile", { prop: "paper", pos1: [4.8, 1.8, -4.3] })] },
  { lineId: "L20", close: [-0.8, 2.2, 6.2, -0.5, 1.35, 0.5], hud: "BÁNH NGUYÊN VẸN!", color: "#FACC15", actors: [actor("baker", [-0.5, 0, 0.4], "cheer", "laugh", { talking: true }), actor("mayor", [1.6, 0, 1], "head_tilt", "deadpan"), actor("pot_hat", [1.6, 1.95, 1]), actor("nhi", [2.7, 0, 1.2], "cheer", "laugh")] }
]); }
