<div align="center">

# ✦ Murmuration

### The latent space of local AI — alive.

A generative WebGL field of **~80,000 GPU particles** flowing through a curl-noise
field, **seeded by the real embedding clusters** of a five-project local-AI
portfolio. Pure GLSL shaders, 60fps, zero cloud. Move your cursor to part the flock.

[![Pages](https://img.shields.io/badge/open-the%20cover-38bdf8)](https://yusyuan9224.github.io/murmuration/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**▶ Open it: https://yusyuan9224.github.io/murmuration/**

</div>

---

## What is this?

The cover of a local-AI portfolio. Each particle belongs to one of the real
topical clusters discovered by [Latentscape](https://github.com/yusyuan9224/latentscape)
(documents embedded with `bge-m3`, projected with UMAP). Those cluster centroids
bloom into ~80k particles that drift through a curl-noise flow field and part
around your cursor — a single, living portrait of the work.

## How it works

- **One draw call.** A single `THREE.Points` of ~80k vertices with a custom
  `ShaderMaterial`. No per-particle JS in the render loop — all motion happens on
  the GPU.
- **Curl-noise flow, in the vertex shader.** Hand-written GLSL simplex noise →
  divergence-free curl noise displaces every particle each frame, so the flock
  swirls without ever bunching up. Additive blending turns overlaps into glow.
- **Cursor force.** The pointer is projected into the field and pushes nearby
  particles aside (`smoothstep` falloff), then eases back.
- **Real data as structure.** `public/seed.json` is the actual UMAP layout of the
  portfolio's embedding clusters; particles inherit their cluster's colour, so the
  shape *means* something.

## Tech

Next.js 16 (static export) · React 19 · TypeScript · **Three.js** ·
**React Three Fiber** · hand-written **GLSL** (simplex + curl noise, additive
glow) · Tailwind v4. Deploys to GitHub Pages.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export → out/
```

Regenerate the seed from the latest embedding layout:

```bash
# from the latentscape repo's frontend/public/demo-data.json
# → public/seed.json  (array of { x, y, cluster })
```

## The portfolio

[ClauseLens](https://github.com/yusyuan9224/clauselens) ·
[RAGGauge](https://github.com/yusyuan9224/raggauge) ·
[DocWarden](https://github.com/yusyuan9224/docwarden) ·
[Kindling UI](https://github.com/yusyuan9224/kindling-ui) ·
[Latentscape](https://github.com/yusyuan9224/latentscape)

## License

[MIT](./LICENSE) © yusyuan9224
