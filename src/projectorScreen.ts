// Pure helpers for placing the projector window (#17).

/** The part of a ScreenDetailed (Window Management API) we need. */
export interface ScreenLike {
  isPrimary: boolean;
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Projector window size when there is no second screen (dev on one monitor). */
export const DEV_WINDOW = { width: 1024, height: 768 } as const;

/** The projector is the screen that is not the PC monitor (the primary one). */
export function pickProjectorScreen<S extends ScreenLike>(screens: readonly S[]): S | null {
  return screens.find((s) => !s.isPrimary) ?? null;
}

/**
 * window.open features for the projector window. On a projector screen the
 * window covers it; with a user gesture we also ask for a fullscreen popup
 * (Chromium "fullscreen popup", ignored where unsupported).
 */
export function projectorWindowFeatures(screen: ScreenLike | null, gesture: boolean): string {
  if (!screen) return `popup,width=${DEV_WINDOW.width},height=${DEV_WINDOW.height}`;
  const features = `popup,left=${screen.left},top=${screen.top},width=${screen.width},height=${screen.height}`;
  return gesture ? `${features},fullscreen` : features;
}
