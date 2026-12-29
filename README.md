# 🔭 Xgo Space Telescope — v1000.0

An educational guide to space telescopes: Hubble, James Webb, Chandra,
Kepler, Gaia, Roman, SPHEREx, XRISM, CHEOPS and more (20 telescopes) — how they work, the types of light they see
(optical, infrared, radio, X-ray, gamma, microwave, ultraviolet),
famous discoveries, backyard observing tips, a quiz and an observing
log — phone-first, dark terminal style, left scrolling spacey 3D nebula
icon rail, big transparent 3D watermark icon behind the title over a generated
Milky Way picture whose black background blends transparently under
the front writing (watermark style, AI-generated illustration — not
a photograph), smaller
clearer 15.5px font, and a labelled SVG "How it works — picture guide"
in 4 steps.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline (links need internet) · Every button works

## Features

- **Guide (front page)** — quick live links right under the title/icon
  (🔴 Slooh live feed + 🛰️ MicroObservatory), then a prominent pair of
  cards at the top of the front page: **Slooh live telescope feed**
  (opens https://slooh.com/partners/sspi — external provider; a Slooh
  login/account may be needed, paid tiers may apply, not embedded in
  this app, no fake feed) beside **MicroObservatory — request your own image** (official Harvard-Smithsonian / Observing With NASA robotic
  telescopes; honestly not a live feed — you request an image for that
  night, download usually next day / within about 48 hours), both with
  copy-link fallback. Then why telescopes fly above the atmosphere, the 4-step
  picture guide, headline facts (Hubble 2.4 m, Webb 6.5 m / 18
  segments, L2 at 1.5 million km) and Hubble vs Webb.
- **Scopes** — 20 searchable, light-filterable telescope cards (Hubble,
  James Webb, Chandra, Spitzer, Kepler, TESS, Gaia, Euclid, Fermi,
  XMM-Newton, Herschel, Planck, Nancy Grace Roman, SPHEREx, XRISM,
  Swift, NuSTAR, WISE/NEOWISE, CHEOPS, eROSITA) with agency, launch
  year, mirror, orbit, famous results and a fun fact.
- **Types** — labelled SVG electromagnetic-spectrum diagram plus 7
  tappable types: optical, infrared, radio, X-ray, gamma ray,
  microwave, ultraviolet — what each sees and why it needs space.
- **How** — labelled SVG "How the mirrors work" diagram (starlight →
  primary mirror → secondary mirror → instruments) with tappable mirror
  parts (primary, secondary, segmented, X-ray grazing, detectors),
  detectors, cooling, pointing and data downlink,
  an interactive mirror-size light-grasp calculator (vs Hubble), and
  tappable orbit guide (low Earth orbit, Sun–Earth L2, Earth-trailing).
- **Finds** — 12 famous discoveries in detail (when, telescope, how it
  was found, why it matters, what came next): Hubble Deep Field,
  accelerating universe, Kepler's exoplanets, Webb's first images
  (12 July 2022), Pillars of Creation, Chandra black holes, Gaia's
  billion-star map, Planck's Big Bang afterglow, Webb exoplanet
  atmospheres, TESS nearby planets, Swift gamma-ray bursts and Euclid's
  dark-universe map.
- **Gallery** — 8 realistic pictures (Hubble-like and Webb-like
  telescopes, Pillars-like nebula, deep field, X-ray telescope/black
  hole, exoplanet transit, spiral galaxy, backyard telescope), every
  one labelled **AI-generated illustration — not a photograph**, not a
  NASA/ESA image.
- **Use a Telescope** — the same prominent Slooh live-feed card at
  the top of the page, then real public ways to observe: Slooh live
  online telescopes (external provider, login/account may be needed,
  paid tiers), MicroObservatory / Observing With
  NASA image requests, NASA Space Telescope Live (Hubble/Webb targets
  now, no real-time imagery), observatory public nights (e.g. Mt
  Stromlo/ANU), backyard guide and how Hubble/Webb science proposals
  really work. Honest: the public cannot directly control Hubble/Webb.
  Link cards with detail + copy panel.
- **Observe** — backyard observing tips with a tick-off readiness
  checklist, good first targets, and solar-viewing safety.
- **Quiz** — 8 questions with instant feedback and score.
- **Log** — observing log saved in localStorage only, with delete,
  clear, copy and JSON export.
- **Links** — official live/latest NASA, ESA and STScI pages (Space
  Telescope Live, Webb latest images, Hubble latest releases, NASA
  Observatories, NASA Image Library, ESA Webb/Hubble, STScI), each with
  a detail panel and copy link. The app itself has no live feed.
- **Realistic icon** — `icon.webp` (256×256) embedded in `index.html`
  as a base64 data URI for the watermark, favicon and apple-touch
  icon, so the single-file preview shows it. **AI-generated
  illustration — not a photograph.**

## Honest limits — read this

- **Guide only — no live telescope feed in this app.** The Slooh live
  feed is an external provider link (header, front page + Use page),
  never embedded here; a Slooh login/account may be needed. The
  MicroObservatory front-page card is an official external request
  link, honestly not a live feed. Official
  live/latest links and real public observing options (Slooh provider, MicroObservatory, public nights) are signposted; the public cannot directly control Hubble/Webb. This app does not show live
  images, telescope positions, tracking or data from any observatory,
  and it fetches nothing. For real images and mission news, use the
  official NASA, ESA and STScI links.
- **Not affiliated with NASA, ESA or STScI.** Names belong to their
  owners; links go to their official sites.
- No sky chart, GPS or weather — it cannot tell you what is visible
  tonight from your location.
- **Never look at the Sun** through binoculars or a telescope without
  a proper certified solar filter — it can blind you instantly.
- Dates, sizes and distances are public mission teaching values;
  mission status changes over time, so check official pages.
- Privacy: log in localStorage only. No account, no tracking, no
  network calls except links you tap.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` ·
`test.js` (9 files)

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

