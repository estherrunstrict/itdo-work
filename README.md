# ITDO public website

The public `itdo.work` showcase introduces everyday care, faith and routines,
four businesses, and family learning through short animated walkthroughs.
Examples use sample content. Live AI and personal records belong in the private
workspace at `https://itdo.work/control/`, behind Cloudflare Access and the
application's personal sign-in.

## Homepage since 2026-11-30: architecture walkthrough

`index.html` now explains how itdo. works (Jae's request): a hero made from a photo of the real living-room
sideboard, the four-layer architecture, four device flows with redrawn app screens (diary app → blog, Slack,
KakaoTalk → morning brief, routine → WiiM Amp) and the six-step agent flow. It uses only `home.css`,
`home-apps.css`, `home.js`, `businesses.css` and `assets/home/`; the business directory block and its markers
are unchanged, so `scripts/build-business-pages.py` still works. `styles.css`, `site.js`, `devices.css` and
`agent-system.css` remain for the business pages and the previous homepage, which is kept in
`../runtime/review/homepage-architecture-20261130/before/index.html`. Bump the `?v=` of the three home files in
`index.html` when they change. The three photos in `assets/home/` were generated in Google Flow (Nano Banana) from
Jae's own photo; all app screens show sample content. The sections below describe the previous homepage.

## Experience

- A 27-second phone, tablet and speaker sequence introduces life, business and
  learning. Visitors can select a scene or pause all decorative animation.
- Care, Faith and Routines show sample reminders. Audio starts only after a click,
  uses browser speech synthesis, includes a transcript and stop control, and stops
  when the page is hidden. It does not operate a household speaker or microphone.
- RunStrict, TosBurger and TAP Work show Jae's business processes. OpenEdu shows
  Esther's. Each example moves from input to an AI draft and human review, with a
  link to the real business website.
- Simon and Sia have separate sample homework lists and mistake notebooks. The
  first answer remains visible beside a tutor hint and a separate example retry.
  Switching students resets the sample; nothing is saved or sent.
- Education consulting illustrates official-source research, comparison and a
  learning plan. This is an animated process preview, without a live search or
  current admissions recommendations.

The layout adapts to phones and desktops. Reduced-motion preferences disable
animation and start the walkthrough paused. Content stays readable without
JavaScript; interactive controls require JavaScript.

## Customize

- Edit the headline, section introductions and navigation in `index.html`.
- Edit `sceneData`, `routines`, `businesses` and `students` in `site.js` for sample
  messages, business owners and links, homework and tutor examples. Keep the
  default HTML examples in sync for visitors without JavaScript.
- Edit the color variables at the start of `styles.css` for the theme. The same
  file contains the responsive layouts, device artwork and motion.
- Keep the public examples separate from private records and credentials. This
  directory is the complete publication boundary.

## Preview

From the parent workspace:

```sh
python3 -m http.server 9130 --bind 127.0.0.1 --directory public-site
```

Open `http://127.0.0.1:9130/`. From inside this directory, omit
`--directory public-site`. The relative `/control/` link reaches the private
workspace on the production domain; a local static preview does not host it.

No build step, package installation, third-party JavaScript, analytics, forms or
API connection is required. The page does not execute agents or search jobs.

## Publishing

Publish only this directory to `estherrunstrict/itdo-work`, with GitHub Pages
serving `main` at `/ (root)`. Keep `.nojekyll` and `CNAME` (`itdo.work`). Preserve
the existing Cloudflare DNS and protected `/control/` route. The public homepage
continues to use GitHub Pages; no hosting migration is needed.

Include the `assets` directory when publishing: the two agent illustrations and
`assets/businesses/` supply the original artwork for the homepage and product pages. Never upload the enclosing workspace or review files.
When changing CSS or JavaScript, update its `v` query in `index.html` to refresh
cached files. Verify the live HTML, CSS, JavaScript and image assets after deployment.

## Artwork

The supplied transparent logo is `itdo-logo-transparent-v2.png`; CSS frames its
transparent margins. The family illustration is `family-portrait-v1.png`, loaded
on demand near the bottom of the page. Original public artwork is preserved.

The character lineup uses `assets/agents_persona.webp` and
`assets/leaderAgent_persona.webp`. The personal sheet maps blue to jaedo, green
to hado, yellow to wondo and pink to siado. The crowned leader is itdo. Device
illustrations and animation are HTML, CSS and SVG; no reference-site assets are
copied. Source photographs and private generation notes are excluded.

## Business marketing pages

`/businesses/runstrict/`, `/businesses/tosburger/`, `/businesses/tap2work/` and
`/businesses/openedu/` contain reviewed product details, original SSD logos,
available app screenshots, official links and FAQs. The homepage directory at
`/#apps` links directly to each business’s official homepage, using the `homepage`
field in the catalog. TAP Work is explicitly a development preview.

Edit `../content/businesses.json`, then run `python3 scripts/build-business-pages.py`
from the workspace root. The generator updates the homepage directory, four
detail pages and content-hashed CSS links. Shared styling is in `businesses.css`.
Publish the resulting public files and assets together. The generator never reads
private campaign drafts or the local wiki. See `../ITDO_BUSINESS_MARKETING.md` for
the private editor, source provenance and Qwen knowledge workflow.

## Room audio artwork

The hero and everyday-life scenes use `assets/wiim-amp.svg`, a code-drawn WiiM
Amp illustration with a low silver enclosure, front indicator lights and volume
dial. `devices.css` controls its sizing, placement and surrounding waveform.
The [official product page](https://wiimhome.com/wiimamp/overview) supplied the
visual reference; its photos are not embedded. Existing pause and reduced-motion
controls apply. The public sample still plays through the visitor’s browser.

## AI host and agent hierarchy

The hero and everyday-life scene show `assets/mac-mini.svg` beside WiiM Amp.
Mac mini is labeled as the main AI host; the hero includes the four personal
agent portraits below it. The `/#agents` section replaces the five-person row
with itdo as administrator above jaedo, hado, wondo and siado. Desktop uses four
connected child cards; phones use a vertical branch from the administrator.

`agent-system.css` styles this hierarchy, while `devices.css` controls the device
illustrations. Both use the original agent artwork. The Mac mini illustration is
code-drawn with the [official Mac mini page](https://www.apple.com/mac-mini/) as a
visual reference; reference photography is not published. This is a public
explanation of the existing roles, not a change to runtime permissions or agents.

Run `python3 scripts/build-business-pages.py` from the workspace root after
editing either stylesheet to update their versioned homepage URLs.

## Transparent personal agent icons

The four personal characters use individual transparent PNGs in `assets/agents/`
through `agent-icons.css`. These replace quadrant crops of the original sheet.
The dashboard uses identical PNGs. Source prompts and hashes are recorded in
`../assets/agent-icons/README.md` and `manifest.json`.
