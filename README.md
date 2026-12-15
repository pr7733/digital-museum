# DigitalMuseum — Explore Beyond Reality

An immersive digital museum built with Next.js, TypeScript, React Three Fiber and Three.js.

## Features
- Interactive 3D gallery with drag-to-rotate and scroll-to-zoom controls.
- Four themed collections: Space, Ancient Worlds, Art and Future Technology.
- Responsive editorial-style interface.
- Metadata and Open Graph preview information.

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy
Import this repository into Vercel. Framework preset: Next.js. Build command: `npm run build`. No environment variables are required for the initial deployment.

The 3D scene is generated procedurally with Three.js geometry; no external model files are needed.