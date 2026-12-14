import { startProjector } from './projectorLauncher.ts';
import { APP_TITLE } from './title.ts';

// Drawing window (Visitor screen). Placeholder until #18.
const app = document.querySelector<HTMLElement>('#app');
if (app) app.textContent = APP_TITLE;

startProjector();
