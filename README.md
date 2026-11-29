# Lazy Frames

An interactive pendulum hero for a design, video editing and motion studio.

The cord wipes between **#140129** (deep purple) and **#caff61** (lime). Text, navigation and the cord invert on the same clipping plane. A glossy lime tile carries the LF monogram. Grab and throw it, click the headline, or use the keyboard-accessible **Give it a swing** button.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run typecheck
npm run build
npm start
```

## Customize

`src/data/site.ts` holds the brand, questions, answer, colors, tile initials and speed. The Next.js app uses React 19, Three.js 0.185.1 and self-hosted Archivo through next/font. No external images, API keys or paid Figma plan are required.

Reduced motion displays a still composition and stops the continuous animation. When WebGL is unavailable, the answer remains readable. Without JavaScript, the initial question is visible. The layout fits desktop and mobile without horizontal overflow.

## Deploy

Import this GitHub repository into Vercel. Use the default Next.js preset, the repository root, `npm ci`, and `npm run build`. No environment variables are needed for the website.

The optional `.figma/make` scripts retain Figma runtime support; `FIGMA` only enables standalone Next.js packaging there. Publishing is separate from creating a build.

The original supplied pendulum implementation is adapted for Lazy Frames. The repository's existing license is retained.
