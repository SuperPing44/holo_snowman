import { describe, expect, it } from 'vitest';
import { DEV_WINDOW, pickProjectorScreen, projectorWindowFeatures, type ScreenLike } from './projectorScreen.ts';

const monitor: ScreenLike = { isPrimary: true, left: 0, top: 0, width: 1920, height: 1080 };
const projector: ScreenLike = { isPrimary: false, left: 1920, top: 0, width: 1024, height: 768 };

describe('pickProjectorScreen', () => {
  it('picks the non-primary screen', () => {
    expect(pickProjectorScreen([monitor, projector])).toBe(projector);
    expect(pickProjectorScreen([projector, monitor])).toBe(projector);
  });

  it('returns null with only one screen', () => {
    expect(pickProjectorScreen([monitor])).toBeNull();
    expect(pickProjectorScreen([])).toBeNull();
  });
});

describe('projectorWindowFeatures', () => {
  it('covers the projector screen', () => {
    expect(projectorWindowFeatures(projector, false)).toBe('popup,left=1920,top=0,width=1024,height=768');
  });

  it('asks for a fullscreen popup when a user gesture is available', () => {
    expect(projectorWindowFeatures(projector, true)).toBe('popup,left=1920,top=0,width=1024,height=768,fullscreen');
  });

  it('opens a 1024×768 dev window without a projector screen', () => {
    expect(DEV_WINDOW).toEqual({ width: 1024, height: 768 });
    expect(projectorWindowFeatures(null, true)).toBe('popup,width=1024,height=768');
  });
});
