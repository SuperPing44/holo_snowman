import { mountDesignCanvas } from './designCanvas.ts';
import { startProjector } from './projectorLauncher.ts';
import './drawing.css';

// Drawing window (Visitor screen): the Design canvas over the Template (#18).
const app = document.querySelector<HTMLElement>('#app');
if (app) {
  const { canvas } = mountDesignCanvas(app);
  // The projector window reaches this via window.opener (ADR 0002, #19).
  window.designCanvas = canvas;
}

startProjector();

declare global {
  interface Window {
    /** The Design layer's canvas (8 px/cm, transparent outside Strokes). */
    designCanvas?: HTMLCanvasElement;
  }
}
