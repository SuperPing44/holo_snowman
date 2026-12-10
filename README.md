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

### Start with Windows

Press `Win+R`, type `shell:startup`, and put a shortcut to `start.cmd` into the folder that opens.
