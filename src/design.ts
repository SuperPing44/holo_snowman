// Minimal Design model (#18): the Strokes a Visitor has drawn, in Design canvas
// pixels. Undo, colours and Stickers build on this in M3.

export interface Stroke {
  /** Input points in Design canvas px, in drawing order. */
  points: { x: number; y: number }[];
  color: string;
  /** Line width in Design canvas px. */
  size: number;
}

export class Design {
  readonly strokes: Stroke[] = [];

  /** Starts a new Stroke and returns it, so the view can extend it while the pen moves. */
  begin(color: string, size: number): Stroke {
    const stroke: Stroke = { points: [], color, size };
    this.strokes.push(stroke);
    return stroke;
  }
}
