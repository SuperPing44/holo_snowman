// Template geometry (#18): the six Surfaces in Template units (1 unit = 1 cm).
// Coordinates: x to the right from the rod (centre line), y up from the top of
// the Plinth, as in docs/statue.md. All Statue numbers live here, so the
// as-built measurements are a one-file change.

export interface Point {
  x: number;
  y: number;
}

export type SurfaceName = 'head' | 'torso' | 'base' | 'hatPanel' | 'leftArm' | 'rightArm';

export interface BallSurface {
  kind: 'ball';
  name: SurfaceName;
  center: Point;
  radius: number;
}

/** A rectangle `width` along its axis, `height` across, turned `angleDeg` counter-clockwise. */
export interface PanelSurface {
  kind: 'panel';
  name: SurfaceName;
  center: Point;
  width: number;
  height: number;
  angleDeg: number;
}

export type Surface = BallSurface | PanelSurface;

// --- Statue measurements (target sizes, docs/statue.md) ---------------------

const HEAD = { diameter: 30, center: 94 };
const TORSO = { diameter: 40, center: 62 };
const BASE = { diameter: 50, top: 44, topCut: 2 };
const HAT_PANEL = { width: 50, height: 40 };
/** Arm Panels: 45 × 12 cm boards in 10 cm deep slots at the Torso's widest point. */
const ARM_PANEL = { length: 45, width: 12, slotDepth: 10, angleDeg: 30 };

// ---------------------------------------------------------------------------

const baseRadius = BASE.diameter / 2;
const torsoRadius = TORSO.diameter / 2;

function arm(name: SurfaceName, side: -1 | 1): PanelSurface {
  // The board leaves the Torso surface at (±torsoRadius, TORSO.center); the
  // part in the slot is hidden behind the Torso anyway (frontmost wins), so the
  // whole board is the region and its visible end meets the Torso exactly.
  const a = (ARM_PANEL.angleDeg * Math.PI) / 180;
  const along = ARM_PANEL.length / 2 - ARM_PANEL.slotDepth; // exit point → board centre
  return {
    kind: 'panel',
    name,
    center: { x: side * (torsoRadius + along * Math.cos(a)), y: TORSO.center + along * Math.sin(a) },
    width: ARM_PANEL.length,
    height: ARM_PANEL.width,
    angleDeg: side * ARM_PANEL.angleDeg,
  };
}

/** Frontmost first: Balls before Panels, upper Ball before lower. */
export const SURFACES: readonly Surface[] = [
  { kind: 'ball', name: 'head', center: { x: 0, y: HEAD.center }, radius: HEAD.diameter / 2 },
  { kind: 'ball', name: 'torso', center: { x: 0, y: TORSO.center }, radius: torsoRadius },
  { kind: 'ball', name: 'base', center: { x: 0, y: BASE.top + BASE.topCut - baseRadius }, radius: baseRadius },
  {
    kind: 'panel',
    name: 'hatPanel',
    center: { x: 0, y: HEAD.center + HAT_PANEL.height / 2 },
    width: HAT_PANEL.width,
    height: HAT_PANEL.height,
    angleDeg: 0,
  },
  arm('leftArm', -1),
  arm('rightArm', 1),
];

/** True if the point lies on this Surface's shape (ignoring what is in front of it). */
export function contains(s: Surface, p: Point): boolean {
  const dx = p.x - s.center.x;
  const dy = p.y - s.center.y;
  if (s.kind === 'ball') return dx * dx + dy * dy <= s.radius * s.radius;
  const a = (s.angleDeg * Math.PI) / 180;
  const along = dx * Math.cos(a) + dy * Math.sin(a);
  const across = -dx * Math.sin(a) + dy * Math.cos(a);
  return Math.abs(along) <= s.width / 2 && Math.abs(across) <= s.height / 2;
}

/** The Surface that owns this point: the frontmost one there, or null off the Statue. */
export function surfaceAt(p: Point): SurfaceName | null {
  return SURFACES.find((s) => contains(s, p))?.name ?? null;
}

// --- Design canvas (docs/mapping.md) -----------------------------------------

/** Fixed resolution of the Design canvas, independent of the screen. */
export const PX_PER_CM = 8;
/** Free space around the Statue's bounding box, in cm. */
const MARGIN_CM = 2;

/** Corners of a Panel, or the four extreme points of a Ball. */
export function outlinePoints(s: Surface): Point[] {
  const { x, y } = s.center;
  if (s.kind === 'ball') {
    const r = s.radius;
    return [{ x: x - r, y }, { x: x + r, y }, { x, y: y - r }, { x, y: y + r }];
  }
  const a = (s.angleDeg * Math.PI) / 180;
  const c = Math.cos(a);
  const sn = Math.sin(a);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => {
    const du = (u * s.width) / 2;
    const dv = (v * s.height) / 2;
    return { x: x + du * c - dv * sn, y: y + du * sn + dv * c };
  });
}

const extremes = SURFACES.flatMap(outlinePoints);
// Symmetric in x so the rod sits in the middle of the canvas.
const halfWidth = Math.max(...extremes.map((p) => Math.abs(p.x))) + MARGIN_CM;
const top = Math.max(...extremes.map((p) => p.y)) + MARGIN_CM;
const bottom = Math.min(...extremes.map((p) => p.y)) - MARGIN_CM;

/** Size of the Design canvas in px. */
export const DESIGN_CANVAS = {
  width: Math.ceil(2 * halfWidth * PX_PER_CM),
  height: Math.ceil((top - bottom) * PX_PER_CM),
} as const;

/** Template point (cm, y up) → Design canvas pixel (y down). */
export function toCanvas(p: Point): Point {
  return { x: DESIGN_CANVAS.width / 2 + p.x * PX_PER_CM, y: (top - p.y) * PX_PER_CM };
}

/** Design canvas pixel → Template point. */
export function fromCanvas(p: Point): Point {
  return { x: (p.x - DESIGN_CANVAS.width / 2) / PX_PER_CM, y: top - p.y / PX_PER_CM };
}
