# Stash

Share files without the stress. Stash is a file-sharing utility with three tools:

- **WiFi transfer**: send files between devices on the same network (iPhone, Android, Mac, Windows, Linux) with no account and no app.
- **Link shortener**: turn a long link into a short one.
- **File links**: upload a file and share a link that expires, with optional password and download limit.

This repository currently contains the **front end only**: a static marketing site and tool previews. The tools are demos; nothing is uploaded, sent or saved yet.

## Project structure

```
stash/
├── index.html          Home: hero with product preview, features, metrics, steps
├── tools.html          Tool picker (WiFi transfer, link shortener, file links)
├── how-it-works.html   Detailed explanation of every feature
├── pricing.html        Plans, billing toggle, file size checker
├── faq.html            Searchable FAQ + live expiry demo
├── about.html          About, short-link demo, contact
├── build.py            Run `python build.py` to regenerate dist/index.html
├── dist/
│   └── index.html      Compiled single-file build of the whole site (generated, do not edit)
├── css/
│   ├── base.css        Reset, typography, links, focus rings
│   ├── layout.css      Site chrome: header, menu, footer, back-to-top button
│   ├── components.css  Buttons, cards, scrolling strip, shared text styles
│   ├── animations.css  Every @keyframes rule + page-load, reveal and drop-in animations
│   └── pages/          One file per page (home, tools, how-it-works, pricing, faq, about)
└── js/
    ├── main.js         Shared: menu, scroll reveal, counters, back-to-top
    ├── home.js         Home: transfer rows in the product preview
    ├── features.js     Home: feature tabs that swap the device screen
    ├── pricing.js      Pricing: size checker, billing toggle, price count-up
    ├── faq.js          FAQ: search, countdown demo
    ├── tools.js        Tools: picker, shortener, file link, WiFi file list
    └── about.js        About: short-link typing demo
```

`dist/index.html` is every page, stylesheet and script combined into one file with a small hash router, handy for previewing or sharing. Regenerate it with `python build.py` whenever you change the split files; do not edit it by hand.

Every page loads the four shared stylesheets (in the order above), then its own file from `css/pages/`. Every page loads `js/main.js`, plus its own script if it has one. `how-it-works.html` needs no page script.

## Running it locally

No build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## How the code is organised

- **Dark mode.** The toggle in the header sets `data-theme="dark"` on `<html>` and remembers the choice. All colours are variables in `css/base.css`; the dark theme just redefines them. A section with class `is-dark` is a dark band in either theme.
- **Clickable vs picture.** Things you can click or type into (buttons, tabs, filters, inputs, the contact card) have a chunky 2px border and hard shadow. Previews and illustrations (windows, device rows, charts) stay hairline and soft and carry a "Preview" tag.
- **No inline styles.** Every element is styled by a class. Find the class in `css/`. Colours, radii and shadows are CSS variables in `:root` at the top of `css/base.css`.
- **Where a class lives:** header, menu and footer are in `layout.css`; buttons, cards, forms, app windows and other reusable pieces are in `components.css`; anything specific to one page is in that page's file in `css/pages/`.
- **Class names are readable** (`btn--primary`, `bento-card`, `plan--featured`). The product previews (app window, device list, transfer rows) are plain HTML and CSS, not images.
- **Scroll reveal:** elements with class `reveal` start hidden and fade in via `js/main.js`.
- **Counting numbers:** `<span class="cnt" data-from data-to data-suf>`.
- **JS hooks:** scripts find elements by `id`, `data-*` attributes, or the classes `cnt`, `pn` and `pu`. Don't remove those.
- **Shared helpers:** `main.js` exposes `window.Stash.shortCode()` and `window.Stash.tween()` for the page scripts.
- Comments in the HTML mark each section, and every CSS and JS file has a header explaining its contents.

Earlier looks are saved as `stash-v1-bold.zip` (thick outlines) and `stash-v2-reskin.zip`.

The accent colour is orange `#FF4D2E` (ink `#0E0E0E` and paper `#F6F5F1` are the base).

## Placeholders to replace before launch

- Prices and plan limits in `pricing.html` (`data-m` monthly, `data-y` yearly) and the thresholds in `js/pricing.js`.
- Contact email `hello@yourdomain.com` in `about.html`.
- The `stash.link` domain used in demo links.
- Copy on the pages describes planned behaviour (for example, files deleted at expiry). Make sure the product matches before launch.

## Deploying

The site is static, so it works on Cloudflare Pages, GitHub Pages or Netlify. For Cloudflare Pages: connect the repository, leave the build command empty and set the output directory to the project root.

## Roadmap (core app)

1. **Short links**: Cloudflare Worker plus D1 database, redirect route.
2. **File links**: upload to Cloudflare R2 (presigned URLs), expiry, passwords, download limits and stats.
3. **WiFi transfer**: peer-to-peer over WebRTC. A Cloudflare Durable Object matches devices on the same network and relays connection setup; files then go directly between devices. Fallback: connect by code or QR when a network isolates devices.
4. **Accounts and payments** for the paid tier (larger cloud files).
5. Replace the demo handlers in `js/tools.js` and `js/about.js` with real API calls.

## Git quick start

```
git init
git add .
git commit -m "Initial front end"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
