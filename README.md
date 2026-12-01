# Weavelo — Product Launch & Early Access Page

Official product showcase and early-access registration site for **Weavelo 2.0 Alpha** — the hardware-accelerated, zero-occlusion cross-platform remote desktop and multi-screen collaboration suite built in Rust.

## Live Site

Hosted on GitHub Pages: `https://kingbright.github.io/weavelo-site/`

## Structure

- `index.html` — Semantic bilingual (`zh-CN` / `en`) launch page aligned with Weavelo's actual shipping capabilities, platform boundaries, and real Computer Use MCP tool registry.
- `styles.css` — Weavelo Air 2.0 dual-theme design system (**Obsidian Craft** dark & **Prism Air** light) matching `design/weavelo-air-tokens.json` via native CSS `light-dark()`.
- `app.js` — Interactive multi-device showcase, Prism Air / Obsidian Craft split comparator, HD 1280×720 wgpu 3D Privacy Curtain studio, 3-tier network explorer, and server-confirmed early-access registration flow.
- `config.js` — Live Waitlist API endpoint configuration (`POST /v1/waitlist`) with CORS, rate limiting, honeypot protection, and email deduplication.
- `assets/` — Official Weavelo brand marks, sanitized multi-platform UI captures, 1280×720 HD `wgpu` 3D Privacy Curtain renders (`assets/curtain/hd/*.webp`), and animated network architecture diagram.
