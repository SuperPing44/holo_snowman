// Window Management API (Chromium/Edge) — not in TypeScript's DOM lib yet.
// https://w3c.github.io/window-management/

export interface ScreenDetailed extends Screen {
  readonly isPrimary: boolean;
  readonly isInternal: boolean;
  readonly left: number;
  readonly top: number;
  readonly availLeft: number;
  readonly availTop: number;
  readonly devicePixelRatio: number;
  readonly label: string;
}

export interface ScreenDetails extends EventTarget {
  readonly screens: readonly ScreenDetailed[];
  readonly currentScreen: ScreenDetailed;
}

type WindowWithScreens = Window & { getScreenDetails?: () => Promise<ScreenDetails> };

export function hasWindowManagement(): boolean {
  return typeof (window as WindowWithScreens).getScreenDetails === 'function';
}

/**
 * Permission state for window management. Older Chromium names it
 * "window-placement". Returns "unsupported" when neither name is known.
 */
export async function windowManagementPermission(): Promise<PermissionState | 'unsupported'> {
  if (!hasWindowManagement()) return 'unsupported';
  for (const name of ['window-management', 'window-placement']) {
    try {
      const status = await navigator.permissions.query({ name } as unknown as PermissionDescriptor);
      return status.state;
    } catch {
      // unknown permission name: try the next one
    }
  }
  return 'unsupported';
}

/** Screen details, or null when the API is missing or permission is denied. */
export async function getScreenDetails(): Promise<ScreenDetails | null> {
  const fn = (window as WindowWithScreens).getScreenDetails;
  if (!fn) return null;
  try {
    return await fn.call(window);
  } catch {
    return null;
  }
}

/** requestFullscreen on a given screen (the `screen` option is not in the DOM lib yet). */
export function requestFullscreenOn(el: Element, screen: ScreenDetailed | null): Promise<void> {
  const options = screen ? ({ navigationUI: 'hide', screen } as FullscreenOptions) : { navigationUI: 'hide' as const };
  return el.requestFullscreen(options);
}

/** True when the desktop spans more than one screen (`screen.isExtended`, no permission needed). */
export function isExtendedDesktop(): boolean {
  return (window.screen as Screen & { isExtended?: boolean }).isExtended === true;
}
