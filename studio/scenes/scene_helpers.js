const CLOSE = (x, y = 2.0, z = -0.7, tx = 0, ty = 1.45, tz = -6.5) => ({ cam0: [x, y, z], cam1: [x * 0.9, y, z + 0.35], ta0: [tx, ty, tz], ta1: [tx, ty, tz] });
const WIDE = (height = 15) => { const h = Math.min(17, Math.max(12, height)); return { cam0: [0, h, 20], cam1: [0.5, h + 0.5, 18.5], ta0: [0, 4, -3], ta1: [0, 4, -4] }; };
const actor = (id, pos, pose = "idle", expr = "smile", opts = {}) => ({ id, pos, yaw: opts.yaw ?? 0, pose, expr, prop: opts.prop ?? null, talking: opts.talking ?? false, nod: opts.nod ?? false, ...(opts.pos1 ? { pos1: opts.pos1 } : {}) });
const prop = () => actor("town_props", [0, 0, 0]);

export function buildEpisodeShots(lineMap, clipId, title, specs) {
  return specs.map((spec, index) => {
    const line = lineMap[spec.lineId];
    if (!line) throw new Error(`${clipId}: missing line ${spec.lineId}`);
    const camera = spec.wide ? WIDE(spec.height) : CLOSE(...(spec.close ?? [0]));
    return {
      lineId: line.id,
      spk: line.spk,
      startSec: line.startSec,
      endSec: line.endSec,
      speechEnd: line.startSec + line.speechSec,
      mode: spec.mode ?? "day",
      hud: spec.hud ? { text: spec.hud, color: spec.color ?? "#fde047" } : null,
      vignette: spec.vignette ?? 0,
      flashAt: spec.flashAt,
      ...camera,
      actors: [prop(), ...(spec.actors ?? [])],
      onFrame: (cast, world, u, tSec) => {
        const lm = cast.town_props?.userData?.landmarks;
        if (lm?.cake) { lm.cake.position.set(-4.8, 0.9, -4.5); lm.cake.rotation.set(0, 0, 0); }
        if (lm?.cart) { lm.cart.position.set(4.8, 0, -4.5); lm.cart.rotation.set(0, 0, 0); }
        if (typeof spec.onFrame === "function") spec.onFrame(cast, world, u, tSec);
      },
      _shotIndex: index,
      _title: title
    };
  });
}

export { actor };
