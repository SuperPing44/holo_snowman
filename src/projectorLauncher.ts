// Drawing window side of #17: opens the projector window on the second screen
// and keeps it open. With the Edge policies (setup/edge-policies.reg) this needs
// no click; otherwise a small operator button supplies the user gesture.
import { pickProjectorScreen, projectorWindowFeatures } from './projectorScreen.ts';
import { getScreenDetails, isExtendedDesktop, windowManagementPermission } from './windowManagement.ts';

const PROJECTOR_URL = '/projector.html';
/** Named target: a reloaded drawing window gets the existing projector window back. */
const PROJECTOR_NAME = 'holo-snowman-projector';
const WATCH_MS = 1000;

let projector: Window | null = null;
let button: HTMLButtonElement | null = null;
let opening = false;

/** Opens the projector window now and reopens it whenever it is closed. */
export function startProjector(): void {
  void tryOpen(false);
  window.setInterval(() => {
    if (projector?.closed) {
      projector = null;
      console.info('[projector] window closed, reopening');
      void tryOpen(false);
    }
  }, WATCH_MS);
}

/** The projector window, for the renderer (#19) to reach via window.opener. */
export function projectorWindow(): Window | null {
  return projector && !projector.closed ? projector : null;
}

async function tryOpen(gesture: boolean): Promise<void> {
  if (opening) return;
  opening = true;
  try {
    if (await open(gesture)) hideButton();
    else showButton();
  } finally {
    opening = false;
  }
}

/** Returns false when a user gesture is needed (permission or popup blocked). */
async function open(gesture: boolean): Promise<boolean> {
  const permission = await windowManagementPermission();
  const canAsk = permission === 'granted' || (gesture && permission === 'prompt');
  const details = canAsk ? await getScreenDetails() : null;

  if (!details) {
    // We cannot see the screens. On an extended desktop we would not know where
    // the projector is, so wait for the button; on one screen open the dev window.
    if (permission !== 'unsupported' && isExtendedDesktop()) return false;
  }

  const target = details ? pickProjectorScreen(details.screens) : null;
  // Feature string for a dev window (no target) is the same with or without a gesture.
  projector = window.open(PROJECTOR_URL, PROJECTOR_NAME, projectorWindowFeatures(target, gesture));
  if (!projector) {
    console.warn('[projector] window.open was blocked; use the "Start projector" button');
    return false;
  }

  if (target) {
    console.info(
      `[projector] screen "${target.label}": ${target.width}×${target.height} CSS px ` +
        `@ ${target.devicePixelRatio}x = ${Math.round(target.width * target.devicePixelRatio)}×` +
        `${Math.round(target.height * target.devicePixelRatio)} px, at (${target.left}, ${target.top})`,
    );
  } else {
    console.info('[projector] no second screen: opened a 1024×768 dev window');
  }
  return true;
}

function showButton(): void {
  if (button) {
    button.hidden = false;
    return;
  }
  button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Start projector';
  button.title = 'Operator: open the projector window on the second screen';
  Object.assign(button.style, {
    position: 'fixed',
    right: '8px',
    bottom: '8px',
    zIndex: '1000',
    padding: '4px 8px',
    font: '12px system-ui, sans-serif',
    color: '#fff',
    background: 'rgba(0, 0, 0, 0.45)',
    border: '0',
    borderRadius: '4px',
    opacity: '0.6',
    cursor: 'pointer',
  } satisfies Partial<CSSStyleDeclaration>);
  button.addEventListener('click', () => void tryOpen(true));
  document.body.append(button);
}

function hideButton(): void {
  if (button) button.hidden = true;
}
