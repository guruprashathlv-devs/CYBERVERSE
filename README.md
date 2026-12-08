# CYBERVERSE — Nova City
A browser-based 3D cybersecurity action-adventure vertical slice by Terva Technologies.

## Stack
- Vite + TypeScript
- Babylon.js 8
- WebGL rendering with scalable resolution
- Static Vercel deployment

## Run locally
Requires Node.js 20.19+ or 22.12+.
```bash
npm install
npm run dev
```

## Build
```bash
npm run typecheck
npm run build
npm run preview
```
The production output is `dist/`.

## Vercel
Import this repository. Use Framework Preset **Vite**, Build Command **npm run build**, Output Directory **dist**. No environment variables are required for this prototype.

## Controls
- W/A/S/D: move
- Shift: sprint
- V: switch first/third person
- E: interact with the signal terminal
- Esc: pause
- Settings: graphics presets

## Current scope
- Procedural Nova City blockout and central Cyber Defence HQ
- First-person and third-person camera
- Keyboard movement and sprint with simple procedural limb animation
- One interactive incident-response objective
- HUD, mission progress, settings and render-quality scaling

## Production status
This is a playable starting vertical slice, not a finished AAA game. The character and environment currently use procedural geometry. Future production work should add licensed/original GLB characters, rigged animation, authored architecture, interior spaces, audio, story sequences, save data and deeper mission mechanics.

Performance and 4K output depend on the player's GPU and display. The quality setting uses scalable render resolution; it does not force 4K on integrated graphics.

## Asset licensing
Use original assets or assets whose licenses permit the intended commercial distribution. Record creator, source, license and attribution in `ASSET_CREDITS.md`. Do not treat arbitrary web image-search results as game-ready or commercially reusable assets.

## Documentation
- Babylon.js: https://www.babylonjs.com/specifications/
- WebGPU support: https://doc.babylonjs.com/setup/support/webGPU
- Character controller: https://doc.babylonjs.com/features/featuresDeepDive/physics/characterController/
- Vercel limits: https://vercel.com/docs/limits
