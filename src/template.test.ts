import { describe, expect, it } from 'vitest';
import { DESIGN_CANVAS, PX_PER_CM, SURFACES, surfaceAt, toCanvas } from './template.ts';

// Expected numbers come from docs/statue.md (target sizes, heights above the Plinth).
describe('Template Surfaces', () => {
  const byName = Object.fromEntries(SURFACES.map((s) => [s.name, s]));

  it('stacks the three Balls at the heights in statue.md', () => {
    expect(byName.head).toMatchObject({ kind: 'ball', center: { x: 0, y: 94 }, radius: 15 });
    expect(byName.torso).toMatchObject({ kind: 'ball', center: { x: 0, y: 62 }, radius: 20 });
    expect(byName.base).toMatchObject({ kind: 'ball', center: { x: 0, y: 21 }, radius: 25 });
  });

  it('puts the Hat Panel from Head centre (94) up to 134, 50 wide', () => {
    expect(byName.hatPanel).toMatchObject({ kind: 'panel', center: { x: 0, y: 114 }, width: 50, height: 40, angleDeg: 0 });
  });

  it('angles the Arm Panels 30° up, 12 wide, about 35 cm sticking out of the Torso', () => {
    expect(byName.rightArm).toMatchObject({ kind: 'panel', height: 12, angleDeg: 30 });
    expect(byName.leftArm).toMatchObject({ kind: 'panel', height: 12, angleDeg: -30 });
    // Arm tip on the centre line: 35 cm from the slot at (20, 62), 30° up.
    const tip = armTip(byName.rightArm);
    expect(tip.x).toBeCloseTo(50.31, 1);
    expect(tip.y).toBeCloseTo(79.5, 1);
  });

  it('is about 1.1 m wide at the arm tips and 1.34 m high', () => {
    const xs = SURFACES.flatMap((s) => (s.kind === 'panel' ? panelXs(s) : [s.center.x - s.radius, s.center.x + s.radius]));
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(105);
    expect(Math.max(...xs) - Math.min(...xs)).toBeLessThan(112);
    expect(byName.hatPanel.kind === 'panel' && byName.hatPanel.center.y + byName.hatPanel.height / 2).toBe(134);
  });
});

describe('surfaceAt (frontmost Surface wins)', () => {
  it('gives the Head where it covers the Hat Panel', () => {
    expect(surfaceAt({ x: 0, y: 100 })).toBe('head');
  });

  it('gives the Hat Panel beside the Head', () => {
    expect(surfaceAt({ x: 20, y: 120 })).toBe('hatPanel');
  });

  it('gives the upper Ball where Head and Torso overlap at the cut', () => {
    expect(surfaceAt({ x: 0, y: 80 })).toBe('head');
  });

  it('gives the Torso where it covers the inner end of an Arm Panel', () => {
    // On the arm's centre line, 3 cm inside the Torso surface.
    expect(surfaceAt({ x: 17.4, y: 60.5 })).toBe('torso');
    expect(surfaceAt({ x: -17.4, y: 60.5 })).toBe('torso');
  });

  it('gives the Arm Panels outside the Torso', () => {
    expect(surfaceAt({ x: 40, y: 74 })).toBe('rightArm');
    expect(surfaceAt({ x: -40, y: 74 })).toBe('leftArm');
  });

  it('gives nothing in the gap under an arm, beside the Torso', () => {
    expect(surfaceAt({ x: 22, y: 50 })).toBeNull();
    expect(surfaceAt({ x: -22, y: 50 })).toBeNull();
  });

  it('gives nothing beside the Statue', () => {
    expect(surfaceAt({ x: 50, y: 20 })).toBeNull();
    expect(surfaceAt({ x: 0, y: 140 })).toBeNull();
  });
});

type Panel =Extract<(typeof SURFACES)[number], { kind: 'panel' }>;

function armTip(s: (typeof SURFACES)[number]) {
  const p = s as Panel;
  const a = (p.angleDeg * Math.PI) / 180;
  const dir = Math.sign(p.center.x);
  return { x: p.center.x + dir * Math.cos(Math.abs(a)) * (p.width / 2), y: p.center.y + Math.sin(Math.abs(a)) * (p.width / 2) };
}

function panelXs(p: Panel): number[] {
  const a = (p.angleDeg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [-1, 1].flatMap((u) => [-1, 1].map((v) => p.center.x + (u * p.width) / 2 * c - (v * p.height) / 2 * s));
}

describe('Design canvas', () => {
  it('uses a fixed 8 px/cm', () => {
    expect(PX_PER_CM).toBe(8);
  });

  it('covers the Statue (about 107 × 138 cm) plus a small margin: roughly 900 × 1100 px', () => {
    expect(DESIGN_CANVAS.width).toBeGreaterThanOrEqual(107 * 8);
    expect(DESIGN_CANVAS.width).toBeLessThanOrEqual(115 * 8);
    expect(DESIGN_CANVAS.height).toBeGreaterThanOrEqual(138 * 8);
    expect(DESIGN_CANVAS.height).toBeLessThanOrEqual(146 * 8);
    expect(Number.isInteger(DESIGN_CANVAS.width) && Number.isInteger(DESIGN_CANVAS.height)).toBe(true);
  });

  it('puts the rod in the middle and higher points nearer the top', () => {
    const top = toCanvas({ x: 0, y: 134 });
    const plinth = toCanvas({ x: 0, y: 0 });
    expect(top.x).toBeCloseTo(DESIGN_CANVAS.width / 2, 5);
    expect(plinth.y - top.y).toBeCloseTo(134 * 8, 5);
  });

  it('keeps the Hat Panel top and the arm tips inside the canvas', () => {
    for (const p of [{ x: -25, y: 134 }, { x: 53, y: 85 }, { x: -53, y: 85 }, { x: 0, y: -4 }]) {
      const c = toCanvas(p);
      expect(c.x).toBeGreaterThan(0);
      expect(c.x).toBeLessThan(DESIGN_CANVAS.width);
      expect(c.y).toBeGreaterThan(0);
      expect(c.y).toBeLessThan(DESIGN_CANVAS.height);
    }
  });
});
