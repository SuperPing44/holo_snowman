# holo_snowman
Projection Mapping for a 3d Snowman

## Install

Needs Node.js 24+ (the server runs TypeScript directly) and Microsoft Edge.

```sh
npm ci
npm run build   # type-check and build the app into dist/
```

## Develop

```sh
npm run dev     # Vite dev server: drawing window at /, projector window at /projector.html
npm test        # Vitest
```

`npm run serve` runs the event server against the last build (`dist/`).

## Event start

Double-click `start.cmd`. It builds nothing (run `npm run build` first), then:

1. starts the local server on `http://localhost:8137/` (minimised window), unless one is already running;
2. opens the app as an Edge app window (no tabs, no address bar) with its own profile in `.edge-profile/`;
3. reopens the Edge window a few seconds after it is closed or crashes.

To stop it, close the `start.cmd` console window first, then the Edge window and the server window.

### Projector window

The drawing window opens the projector window by itself: fullscreen on the second screen (Windows display mode "Extend"). If the projector window is closed, it is reopened within a second; if the drawing window closes, the projector window closes too, so the relaunch loop starts a fresh pair. With only one screen a 1024×768 projector window opens instead (dev mode). The detected projector resolution is logged to the drawing window's console (`F12`).

For this to happen with no prompt and no click, apply the Edge policies once on the event PC:

1. Double-click `setup/edge-policies.reg` (needs administrator rights) and confirm.
2. Restart Edge and check `edge://policy`: `WindowManagementAllowedForUrls`, `AutomaticFullscreenAllowedForUrls` and `PopupsAllowedForUrls` should list `http://localhost:8137`.

`setup/edge-policies-remove.reg` removes them again. The policies only cover port 8137, not the Vite dev server.

**Fallback without the policies:** a small "Start projector" button appears in the bottom-right corner of the drawing window (operator only). Clicking it asks for the screen permission once and opens the projector window on the second screen. If it does not go fullscreen by itself, click once into the projector window.

### Start with Windows

Press `Win+R`, type `shell:startup`, and put a shortcut to `start.cmd` into the folder that opens.
