// Frame stamp shared by both windows: a 16-bit counter written as 16 black/white
// 8x8 blocks into the top-left corner of the Design canvas. Big blocks survive
// the colour conversion of the video path (option b). Strokes never touch the
// top STAMP_BAND rows, so the stamp is the only thing there.
export const STAMP_BAND = 12;
const BLOCK = 8;
const BITS = 16;

export function writeStamp(ctx, frame) {
  ctx.save();
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, BLOCK * BITS + 4, STAMP_BAND);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < BITS; i++) {
    if ((frame >> i) & 1) ctx.fillRect(i * BLOCK, 0, BLOCK, BLOCK);
  }
  ctx.restore();
}

// pixels: RGBA bytes of a (BLOCK*BITS) x BLOCK region, row 0 = top of image.
export function readStamp(pixels) {
  const width = BLOCK * BITS;
  const row = BLOCK >> 1;
  let frame = 0;
  for (let i = 0; i < BITS; i++) {
    const x = i * BLOCK + (BLOCK >> 1);
    const g = pixels[(row * width + x) * 4 + 1];
    if (g > 127) frame |= 1 << i;
  }
  return frame;
}

export const STAMP_W = BLOCK * BITS;
export const STAMP_H = BLOCK;
