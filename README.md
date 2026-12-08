# CYBERVERSE — Nova City

A browser-based 3D cybersecurity adventure and learning simulation by Terva Technologies.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is `dist/`. Deploy with Vercel using the **Vite** preset, build command `npm run build`, and output directory `dist`.

## Game controls

| Input | Action |
|---|---|
| W / A / S / D or arrow keys | Move |
| Mouse drag | Look around |
| Shift | Sprint |
| V | Switch first-/third-person camera |
| E | Interact with the signal terminal |
| Esc | Pause / resume |
| Settings button | Graphics and camera settings |
| Academy buttons | Open cybersecurity learning modules |
| M | Hide / show academy navigation |

## Included gameplay

- Procedurally generated Nova City with a central Cyber Defence HQ and a twin-tower skyline inspired by the supplied architectural references.
- First-person and third-person camera modes, keyboard movement, sprinting and procedural character animation.
- Moving traffic, pedestrian activity, street lighting, road markings, plaza spaces and an interactive signal terminal.
- Four short cybersecurity academy modules with multiple-choice knowledge checks.
- Local browser progress persistence for completed modules.
- Mission HUD, settings panel, quality scaling and live FPS display.
- Responsive HUD layout for desktop and smaller screens.

## Technical notes

- Vite + TypeScript
- Babylon.js 8 / WebGL
- Client-side static deployment; no backend or API key is required for the current game slice.

The city and characters are currently assembled from procedural 3D geometry. The supplied city images are used as visual direction; they are not source 3D meshes or textures. This release is a playable browser game foundation, not a photorealistic AAA production. Visual fidelity and frame rate depend on the player's GPU and display. The High setting does not guarantee native 4K rendering.

## Asset register

See [ASSET_CREDITS.md](./ASSET_CREDITS.md). Only include third-party assets whose licenses permit the intended distribution, and record their creator, source, license and attribution before shipping.
