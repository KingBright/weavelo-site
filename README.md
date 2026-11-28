# Weavelo — Product Launch & Early Access Page

Official product showcase and early-access registration site for **Weavelo 2.0** — the hardware-accelerated, zero-occlusion cross-platform remote desktop and multi-screen collaboration suite built in Rust.

## Live Site

Hosted on GitHub Pages: `https://kingbright.github.io/weavelo-site/`

## Structure

- `index.html` — Semantic bilingual (zh-CN / EN) commercial launch page with native `<dialog>` early-access modal.
- `styles.css` — Weavelo Air 2.0 dual-theme design system (**Obsidian Craft** dark & **Prism Air** light) powered by CSS `light-dark()`, scroll-driven animations, and `content-visibility: auto`.
- `app.js` — Interactive multi-device showcase, Prism Air / Obsidian Craft split comparator, 3D Privacy Curtain studio, 3-tier network explorer, and early-access registration flow.
- `config.js` — Optional webhook endpoint configuration for private waitlist collection.
- `assets/` — Official Weavelo brand marks, real multi-platform UI captures, 3D Privacy Curtain previews, and animated network architecture diagram.

## Optional Private Waitlist Backend

Out of the box, the registration form generates an instant Early Access Pass and provides a privacy-safe pre-filled GitHub Issue link (automatically omitting private email addresses from public issues) plus one-click copy.

To collect email registrations silently via a private endpoint (such as Formspree, Cloudflare Workers, or a custom webhook), set `endpoint` in `config.js`:

```js
window.WEAVELO_WAITLIST_CONFIG = {
  endpoint: "https://formspree.io/f/your-form-id",
  githubIssueRepo: "KingBright/weavelo-site",
  issueLabels: ["early-access"],
};
```
