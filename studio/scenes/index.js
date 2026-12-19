/**
 * Registry tổng hợp các đoạn Micro-Clip (CapCut-style atomic segments).
 * Hỗ trợ:
 *  - Mỗi file Cxx_*.js là 1 clip ngắn (~1.5s-6s), HOẶC
 *  - Bật `CLIP_META.splitByShot = true` để tự động tách TỪNG KHUNG/SHOT bên trong thành clip con (`C05_S01`, `C05_S02`...)
 *    giúp sửa ở bất kỳ giây nào chỉ cần re-render đúng đúng đoạn nhỏ vài giây đó!
 */
import * as C01 from "./C01.js";
import * as C02 from "./C02.js";
import * as C03 from "./C03.js";
import * as C04 from "./C04.js";
import * as C05 from "./C05.js";
import * as C06 from "./C06.js";
import * as C07 from "./C07.js";
import * as C08 from "./C08.js";
import * as C09 from "./C09.js";
import * as C10 from "./C10.js";
import * as C11 from "./C11.js";
import * as C12 from "./C12.js";

export const SCENE_MODULES = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12];

const CAST_IDS = new Set(["bo", "nhi", "baker", "mailman", "mayor", "toy_ship", "town_props", "duck1", "duck2", "duck3", "pot_hat", "donut"]);
const PROPS = new Set([null, "paper", "book", "notebook", "baguette", "cloth_green", "camera", "phone", "sword", "teddy"]);
const POSES = new Set(["idle", "walk", "run", "cheer", "raise_both", "wave_talk", "point_right", "hold_up", "chest_thump", "bend_down", "crawl", "sit", "hold_both_front", "head_tilt", "scared_shake", "fly", "super_hover", "fall_down", "punch", "kick"]);
const EXPRS = new Set(["smile", "happy", "laugh", "excited", "cute", "proud", "grin", "cool", "smug", "wink", "shocked", "surprised", "surprised_o", "cry_sad", "yawn", "determined", "sus", "deadpan", "thinking", "nervous", "evil", "rage", "star_eyes"]);
const MODES = new Set(["day", "sunset", "night", "storm", "indoor_sewing", "indoor_grandma"]);
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

function validateShot(raw, lineMap, clipId, index) {
  const label = `${clipId}.shots[${index}]`;
  const line = lineMap[raw.lineId];
  if (!line) throw new Error(`${label}: unknown line ${raw.lineId}`);
  if (!MODES.has(raw.mode ?? "day")) throw new Error(`${label}: invalid mode ${raw.mode}`);
  for (const key of ["cam0", "cam1", "ta0", "ta1"]) {
    if (!Array.isArray(raw[key]) || raw[key].length !== 3 || !raw[key].every(Number.isFinite)) throw new Error(`${label}: invalid ${key}`);
  }
  if (!Array.isArray(raw.actors)) throw new Error(`${label}: actors missing`);
  for (const actor of raw.actors) {
    if (!CAST_IDS.has(actor.id)) throw new Error(`${label}: unknown actor ${actor.id}`);
    if (!POSES.has(actor.pose ?? "idle") || !EXPRS.has(actor.expr ?? "smile") || !PROPS.has(actor.prop ?? null)) throw new Error(`${label}: invalid actor state ${actor.id}`);
  }
  const startSec = line.startSec;
  const endSec = line.endSec;
  return { ...raw, clipId, spk: raw.spk ?? line.spk, startSec, endSec, speechEnd: startSec + line.speechSec, mode: raw.mode ?? "day" };
}

export function buildClipsAndShots(manifest, fps = 30) {
  const lineMap = Object.fromEntries((manifest.lines || []).map((l) => [l.id, l]));
  const totalFrames = Math.ceil((manifest.totalSec || 3) * fps);
  const usedIds = new Set();
  const clips = [];
  const allShots = [];

  for (let i = 0; i < SCENE_MODULES.length; i++) {
    const mod = SCENE_MODULES[i];
    const meta = mod.CLIP_META;
    const isLast = i === SCENE_MODULES.length - 1;
    const extraLines = isLast ? (manifest.lines || []).filter((l) => !usedIds.has(l.id)) : [];
    const shots = mod.buildShots(lineMap, extraLines).map((s, idx) => validateShot(s, lineMap, meta.id, idx));
    if (!shots.length) continue;

    if (meta.splitByShot && shots.length > 1) {
      shots.forEach((s, sIdx) => {
        usedIds.add(s.lineId);
        const subId = `${meta.id}_S${String(sIdx + 1).padStart(2, "0")}`;
        s.clipId = subId;
        s.sourceFile = `scenes/${meta.id}_*.js`;
        allShots.push(s);
        const frameStart = clips.length === 0 ? 0 : Math.round(s.startSec * fps);
        clips.push({
          id: subId,
          title: `${meta.title} #${sIdx + 1} (${s.lineId})`,
          sourceFile: s.sourceFile,
          color: meta.color || "#3b82f6",
          lineIds: [s.lineId],
          startSec: s.startSec,
          endSec: s.endSec,
          frameStart,
          frameEnd: totalFrames,
        });
      });
    } else {
      for (const s of shots) {
        usedIds.add(s.lineId);
        s.clipId = meta.id;
        s.sourceFile = `scenes/${meta.id}_*.js`;
        allShots.push(s);
      }
      const startSec = Math.min(...shots.map((s) => s.startSec));
      const endSec = Math.max(...shots.map((s) => s.endSec));
      const frameStart = Math.round(startSec * fps);
      clips.push({
        id: meta.id,
        title: meta.title,
        sourceFile: `scenes/${meta.id}_*.js`,
        color: meta.color || "#3b82f6",
        lineIds: shots.map((s) => s.lineId),
        startSec,
        endSec,
        frameStart,
        frameEnd: totalFrames,
      });
    }
  }

  for (let i = 0; i < clips.length; i++) {
    clips[i].frameEnd = i === clips.length - 1 ? totalFrames : clips[i + 1].frameStart;
    clips[i].frameCount = Math.max(0, clips[i].frameEnd - clips[i].frameStart);
  }

  return { clips, shots: allShots, lineMap, fps, totalFrames };
}
