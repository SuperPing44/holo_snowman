// Projector window: black until the warp renderer lands (#19). Goes fullscreen
// on the screen it was opened on (#17) and closes itself with the drawing window.
import { getScreenDetails, requestFullscreenOn, windowManagementPermission } from './windowManagement.ts';

async function goFullscreen(): Promise<void> {
  if (document.fullscreenElement) return;
  const details = (await windowManagementPermission()) === 'granted' ? await getScreenDetails() : null;
  try {
    await requestFullscreenOn(document.documentElement, details?.currentScreen ?? null);
  } catch (err) {
    // No AutomaticFullscreenAllowedForUrls policy and no user gesture.
    console.info('[projector] fullscreen needs a click on this window', err);
  }
}

function logResolution(): void {
  const dpr = window.devicePixelRatio;
  console.info(
    `[projector] screen ${screen.width}×${screen.height} CSS px @ ${dpr}x = ` +
      `${Math.round(screen.width * dpr)}×${Math.round(screen.height * dpr)} px`,
  );
}

// Last resort without the policy: any click or key on the projector window.
window.addEventListener('pointerdown', () => void goFullscreen());
window.addEventListener('keydown', () => void goFullscreen());

// Without the drawing window there is nothing to project. Closing ourselves also
// lets Edge exit, so start.cmd's relaunch loop can start a fresh pair.
if (window.opener) {
  window.setInterval(() => {
    if (!window.opener || (window.opener as Window).closed) window.close();
  }, 1000);
}

logResolution();
void goFullscreen();
