# Three.js MRT Selective Bloom Demo

Minimal Vite + Three.js (WebGPU) example showing **Multiple Render Targets** for selective bloom without re-rendering the scene.

## Features
- One scene pass writes color + emissive + packed normals
- Bloom applied only to the emissive attachment
- Packed normals stored as RGB8 for lower bandwidth

## Run
```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Requires a browser with WebGPU support (Chrome, Edge, etc.).
