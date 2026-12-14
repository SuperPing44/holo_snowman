// Drawing window view (#18): the Template below, the Design layer above.
// The Konva stage is exactly the Design canvas size (8 px/cm, pixel ratio 1) and
// is scaled to the window with CSS only, so the Design layer's <canvas> stays at
// 8 px/cm whatever the screen. The projector reads that canvas (ADR 0002), so
// the Design layer holds only the Design and is transparent elsewhere.
import Konva from 'konva';
import { getStroke } from 'perfect-freehand';
import { Design, type Stroke } from './design.ts';
import { DESIGN_CANVAS, SURFACES, outlinePoints, toCanvas, type Surface } from './template.ts';

/** One colour and one size until the tool rail lands (M3). No pen pressure (#6). */
const PEN_COLOR = '#1d2b53';
const PEN_SIZE_PX = 12; // 1.5 cm

const TEMPLATE_BACKGROUND = '#1a1f2b';
const SURFACE_FILL = '#ffffff';
const SURFACE_OUTLINE = '#9aa3b5';

/** Traces a Surface's outline as a path in Design canvas px. All shapes wind the same way, so the union clips correctly. */
function traceSurface(ctx: CanvasRenderingContext2D | Konva.Context, s: Surface): void {
  if (s.kind === 'ball') {
    const c = toCanvas(s.center);
    const r = toCanvas({ x: s.center.x + s.radius, y: s.center.y }).x - c.x;
    ctx.moveTo(c.x + r, c.y);
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2, false);
    return;
  }
  const [first, ...rest] = outlinePoints(s).map(toCanvas);
  ctx.moveTo(first.x, first.y);
  for (const p of rest) ctx.lineTo(p.x, p.y);
  ctx.closePath();
}

/** perfect-freehand outline → smooth filled path. */
function traceStroke(ctx: Konva.Context, stroke: Stroke): void {
  const outline = getStroke(
    stroke.points.map((p) => [p.x, p.y]),
    { size: stroke.size, thinning: 0, smoothing: 0.5, streamline: 0.4, simulatePressure: false },
  );
  if (outline.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(outline[0][0], outline[0][1]);
  for (let i = 1; i < outline.length; i++) {
    const [x0, y0] = outline[i];
    const [x1, y1] = outline[(i + 1) % outline.length];
    ctx.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
  }
  ctx.closePath();
}

function strokeShape(stroke: Stroke): Konva.Shape {
  return new Konva.Shape({
    fill: stroke.color,
    listening: false,
    perfectDrawEnabled: false,
    sceneFunc(ctx, shape) {
      traceStroke(ctx, stroke);
      ctx.fillShape(shape);
    },
  });
}

function templateLayer(): Konva.Layer {
  const layer = new Konva.Layer({ listening: false });
  layer.add(
    new Konva.Shape({
      sceneFunc(ctx) {
        ctx.fillStyle = TEMPLATE_BACKGROUND;
        ctx.fillRect(0, 0, DESIGN_CANVAS.width, DESIGN_CANVAS.height);
        // Back to front, so frontmost outlines stay whole.
        for (const s of [...SURFACES].reverse()) {
          ctx.beginPath();
          traceSurface(ctx, s);
          ctx.fillStyle = SURFACE_FILL;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = SURFACE_OUTLINE;
          ctx.stroke();
        }
      },
    }),
  );
  return layer;
}

export interface DesignCanvas {
  /** The Design layer's canvas: 8 px/cm, transparent outside Strokes. The projector reads it. */
  canvas: HTMLCanvasElement;
  design: Design;
}

/** Builds the stage inside `host`, scaled to fit it, and wires up pen/mouse/touch drawing. */
export function mountDesignCanvas(host: HTMLElement): DesignCanvas {
  const container = document.createElement('div');
  container.className = 'design-stage';
  host.append(container);

  // One canvas pixel per Design pixel, also on HiDPI screens (8 px/cm stays exact).
  Konva.pixelRatio = 1;
  const stage = new Konva.Stage({
    container,
    width: DESIGN_CANVAS.width,
    height: DESIGN_CANVAS.height,
  });

  // Screen = projection: nothing of the Design shows off every Surface.
  const designLayer = new Konva.Layer({
    listening: false,
    clipFunc(ctx) {
      ctx.beginPath();
      for (const s of SURFACES) traceSurface(ctx, s);
    },
  });
  stage.add(templateLayer(), designLayer);

  const design = new Design();
  const content = stage.content;
  content.style.touchAction = 'none';

  const toDesignPx = (e: PointerEvent) => {
    const rect = content.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * DESIGN_CANVAS.width) / rect.width,
      y: ((e.clientY - rect.top) * DESIGN_CANVAS.height) / rect.height,
    };
  };

  let active: { pointerId: number; stroke: Stroke } | null = null;

  content.addEventListener('pointerdown', (e) => {
    if (active || e.button !== 0) return;
    content.setPointerCapture(e.pointerId);
    const stroke = design.begin(PEN_COLOR, PEN_SIZE_PX);
    stroke.points.push(toDesignPx(e));
    active = { pointerId: e.pointerId, stroke };
    designLayer.add(strokeShape(stroke));
    designLayer.batchDraw();
  });

  content.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== active.pointerId) return;
    // Coalesced events: every pen sample, not just one per frame.
    const samples = e.getCoalescedEvents?.() ?? [e];
    for (const s of samples.length ? samples : [e]) active.stroke.points.push(toDesignPx(s));
    designLayer.batchDraw();
  });

  const end = (e: PointerEvent) => {
    if (!active || e.pointerId !== active.pointerId) return;
    active = null;
    designLayer.batchDraw();
  };
  content.addEventListener('pointerup', end);
  content.addEventListener('pointercancel', end);

  // Fit the fixed-size stage into the host with CSS (Konva maps pointers through the scale).
  const fit = () => {
    const scale = Math.min(host.clientWidth / DESIGN_CANVAS.width, host.clientHeight / DESIGN_CANVAS.height);
    container.style.transform = `translate(-50%, -50%) scale(${scale})`;
  };
  new ResizeObserver(fit).observe(host);
  fit();

  return { canvas: designLayer.getNativeCanvasElement(), design };
}
