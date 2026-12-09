# Spike: can the projector window show the Design live? (#11)

Throwaway. Lives on `research/projector-transport`, never merged.

Two windows: the **drawing window** (`index.html`, plain Canvas 2D standing in for the Konva Design layer) and the **projector window** (`projector.html`, raw WebGL2 drawing the Design as one texture, as decided in #3). Four transports:

| mode | how the Design reaches the projector window |
|---|---|
| a  | projector window calls `texImage2D(opener.spike.canvas)`: the other window's canvas element |
| a2 | drawing window sends `createImageBitmap(canvas)` per frame with `postMessage` (transferred) |
| b  | `canvas.captureStream()` → `<video>` in the projector window → `texImage2D(video)` on each `requestVideoFrameCallback` |
| c  | drawing window sends the frame's new segments (the model) over `BroadcastChannel`; projector re-renders them into its own canvas |

**How it measures:** each frame with new content, the drawing window writes a 16-bit frame counter as black/white blocks into the top-left 128×8 px of the Design (strokes are clipped out of that band) and remembers the time. The projector reads that counter back from its GPU texture (`readPixels`), so it knows exactly which content frame it is showing.

- **input→proj**: oldest pointer event in that frame → projector frame rendered on the GPU.
- **transport**: canvas stamped → projector frame rendered. The part each option adds.
- Neither includes the last vsync + projector input lag (typically +16–50 ms, the same for every option). To get that too, film the pen tip and the projection with a phone in slow motion.
- **skipped**: content frames the projector never showed.

## Run

```
node serve.mjs          # http://localhost:8137/  (?w=1920&h=1080 sets the Design size)
```

1. Open `http://localhost:8137/` in Edge or Chrome on the PC with the projector connected as the second display (extended desktop).
2. Click **Open projector window**, allow the "window management" prompt. Double-click the projector window to go fullscreen.
3. Per mode: select it, tick **Auto-draw** for 20 s, then untick it and draw with the Wacom pen for 20 s.
4. **Copy as Markdown** and paste the table into #11.

Also check: pen strokes look smooth on the projection; nothing breaks when the drawing window is focused and the projector window is not; mode **a** reports no `upload failed` error.

## Decision rule

Pick the simplest option whose input→proj p95 stays ≤ 50 ms with ≤ 1 % skipped frames at 1920×1080: **a**, then **a2**, then **c**, then **b**. If **a** works, the mapping model shares pixels (one Design canvas, projector only warps it). If only **c** works well, the Design model must be renderable in both windows.
