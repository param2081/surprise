# For Diksha 🌷 — a tiny 7-screen story site

A single-page, dependency-free site. Open `index.html` in a browser — that's it. No build, no npm, no framework.

```
website/
├── index.html      all 7 screens as markup
├── styles.css      design tokens, layout, every keyframe
├── app.js          navigation, transition, stars, hearts, chips burst
└── img/            the illustrations
```

## Run it

- Double-click `index.html`, or
- In Cursor: install the "Live Server" extension → right-click `index.html` → Open with Live Server.

To publish: drag the whole `website` folder onto [netlify.com/drop](https://app.netlify.com/drop) or push it to a GitHub repo and turn on GitHub Pages. No configuration needed.

## The plan (screen by screen)

| # | Screen | Image | Layout | Button |
|---|--------|-------|--------|--------|
| 1 | Hey Diksha | `hero-rain-dinner.jpeg` | image left | Okay, show me → |
| 2 | First things first (the checklist) | `medicine.jpeg` | image right | Okay okay, next 😒 → |
| 3 | You are allowed to have bad days | `soup.jpeg` | image left | One more thing → |
| 4 | call me | `porch.jpeg` | image right | Okay, you're getting emotional now 🥺 → |
| 5 | The future / our Bangalore home | `night-balcony.jpeg` | image left | Show me our future home → then One last thing → |
| 6 | The final letter (night) | `growing-old.jpeg` | image right, dark | wait, one surprise 🎁 |
| 7 | The surprise (SuperYou chips) | `superyou.jpeg` | centered, white | ek aur packet 🍟 (unlimited) |

The image side alternates left → right → left → right on purpose, so scrolling feels like turning pages instead of reading a list.

## Type

Loaded from Google Fonts in `index.html`:

- **Baloo 2** (`--font-display`) — headings, buttons. Rounded and friendly, carries the "cute" without going full comic.
- **Gaegu** (`--font-hand`) — captions, asides, the signature. Reads like handwriting in the margins.
- **Nunito** (`--font-body`) — body copy. Soft-cornered but neutral, so long paragraphs stay easy.

Rule of thumb: display for anything short and loud, hand for anything whispered, body for anything she actually has to read.

## Colour

All tokens are CSS variables at the top of `styles.css`. Change them there, never inline.

| Token | Value | Used for |
|---|---|---|
| `--bg-top` / `--bg-bottom` | `#FDF4EE` → `#F1E2D8` | page gradient |
| `--card` | `#FFFCFA` | card surface |
| `--panel` | `#F7EFE8` | the image column |
| `--ink` | `#3C2F35` | headings |
| `--body` | `#4E3C42` | body text |
| `--muted` | `#8A7078` | secondary lines |
| `--hand` | `#A98D95` | handwritten captions |
| `--rose` / `--rose-btn` | `#C0808D` / `#DE8593` | accent text, primary button |
| `--sage` | `#93AF93` | the "future home" button |
| `--night` | `#1B1A2C` | screen 6 background |
| `--night-rose` | `#F5C9CF` | screen 6 highlights |
| `--chips-red` | `#E0525E` | SuperYou button (pulled from the packet) |

Two backgrounds only: warm cream everywhere, deep night on screen 6, white on the surprise. That contrast is what makes screen 6 feel like the emotional bottom of the story and screen 7 feel like the lights coming back on.

## Animations

Every keyframe lives at the bottom of `styles.css`. Nothing is JS-driven except which element gets the class.

**1. Full-screen transition between screens** — the one you asked for.
`playWipe()` in `app.js` appends a `.wipe` overlay holding one of the four `TRANSITIONS` images. Two animations run together:
- `veil` (3.6s) — dims the page behind
- `wipeThrough` (3.6s) — the image fades in from 45vw left, holds centred (22%–68% of the timeline), then drifts out to the right

Timing knobs at the top of `app.js`:
```js
const WIPE_MS = 3600;  // total length of the transition
const SWAP_MS = 1700;  // when the screen underneath actually changes
```
Slower/faster: change both, and the two `3.6s` durations in `.wipe` / `.wipe-inner`.

**2. Chips burst (screen 7)** — `playChips()` rebuilds the stage on every click.
- `chipsFly` — the packet swings in from the left, overshoots to `scale(1.25)`, then parks centred and stays visible
- `chipPop` — 10 chip squares fly outward along a fan; each chip's direction is set in JS as `--cx`, `--cy`, `--cr` custom properties, which the keyframe reads

**3. Ambient**: `bob` (buttons, moon), `breathe` (the sage button), `twinkle` (34 stars generated in JS), `fadeUp` (card + reveals), `floatUp` (30 hearts/tulips released when she hits the surprise).

`prefers-reduced-motion` collapses all of it to near-zero for anyone who needs that.

## How the screens work

There is no router. All seven `<section class="screen">` blocks are in the DOM; `render()` toggles `.is-active`, which flips `display`. Nav paths: the `[data-next]` buttons, the progress dots, `← back`, and arrow keys.

## Editing it

- **Change copy** — edit `index.html` directly. The words are the point; keep them.
- **Add a screen** — copy a `<section class="screen" data-screen="N">` block, bump `TOTAL` in `app.js`. Dots are generated from the sections, so they update themselves.
- **Swap an image** — drop a file in `img/` and change the `src`. Portrait illustrations work best; `.col-img img` caps them at 430px wide.
- **Add a transition image** — push another `{ src, line }` into `TRANSITIONS`.
- **Change a chips line** — edit `CHIP_LINES`. Index 0 shows on arrival, 1 is "bass karrr", 2 is "chal ro mat, le le", and everything after loops through the rest.

## Note on the illustrations

The images in `img/` are the ones you supplied — they're other artists' work (several are signed). Fine for a private page you send to one person; if this ever goes public, credit the artists or replace them with licensed art.
