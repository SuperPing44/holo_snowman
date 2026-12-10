# The projector window reads the Design canvas directly

The drawing window owns the only Design canvas. The projector window, opened by the drawing window with `window.open`, uploads that canvas element (through `window.opener`) as a WebGL texture every frame and only warps it onto the Surfaces. We do not send the Design model to the projector window and render it a second time. A spike with a Wacom pen and a 1920×1080 Design (#11) chose this option. It was the simplest and the only one that met the bar of input→projector p95 ≤ 50 ms with ≤ 1 % skipped frames: p95 32.5 ms, 0.3 % skipped, about 15 ms of transport and an upload of about 0.1 ms.

## Considered Options

- **Transferred `ImageBitmap` per frame over `postMessage`**: p95 45.8 ms, but 2.7 % of frames skipped.
- **`canvas.captureStream()` into a video texture**: p95 66.7 ms, 7 % skipped, and the projector window dropped to about 36 fps.
- **Design model over `BroadcastChannel`, re-rendered in the projector window**: no skipped frames, but p95 66.5 ms and about 30 fps. It would also have required the Design to be renderable in both windows.

## Consequences

- The projector window must be opened by the drawing window and share its origin. It cannot be a separate tab, a separate browser, or a separate machine.
- Everything in the Design has to be drawn into that one canvas. The projector window has no Design model of its own.
- The measured latency leaves out the last vsync and the projector's input lag. Expect roughly 50–80 ms from pen to projected light.
