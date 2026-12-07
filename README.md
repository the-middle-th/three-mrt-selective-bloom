# Three.js MRT Selective Bloom + Custom TSL Effect

Vertical slice demo using Vite + Three.js WebGPU.

## What it demonstrates
- Single scene pass with **MRT** (`output` + `emissive`)
- Selective bloom applied only to the emissive attachment
- Custom TSL effect (vignette + film grain) composed into the final output

## Run
```bash
npm install
npm run dev
```

Open the local URL. Requires a browser with WebGPU support (Chrome, Edge, etc.).

## Structure
- `src/main.js` — scene + RenderPipeline
- `src/effects.js` — custom vignette + grain TSL effect
