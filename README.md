# Lace — دعوة زفاف (النسخة العربية)

An Arabic (RTL) wedding invitation, built on the Mithaq "Lace" design
([reference](https://mithaq-invitation.com/preview-sample/lace)) as a
component-based React + TypeScript app.

حنين وقصي · 10 كانون الثاني 2027، الساعة 7 مساءً · قاعة الروبي للاحتفالات، عمّان.

## Running it

```bash
npm install
npm run dev        # http://localhost:5180
```

Other scripts:

```bash
npm run build      # type-check, then build to dist/
npm run preview    # serve the production build
npm run typecheck  # types only
```

Requires Node 18+.

## What's where

```
public/assets/lace/      the artwork, video and illustrations
src/
  config/invitation.ts   every piece of copy, date and link — all Arabic
  styles/index.css       design tokens, typography, reveal + swap behaviour
  hooks/
    useCountdown.ts      ticks once a second toward the wedding date
    useScrollReveal.ts   adds `.in` to `.rv` / `.rvf` blocks as they come into view
  lib/maps.ts            Google Maps URL helpers
  components/
    CoverOverlay.tsx     the sealed cover the guest taps to open
    art/SwansArt.tsx     the animated swans above the invitation message
    sections/            one component per section, in page order
    ui/                  AnimatedArt, DecorImage, OutlineButton
```

Five sections: **Hero · Welcome · Countdown · Location · Closing.**

The reference's other six — The Day, Dress Code, Transportation, Where to Stay,
Wedding Gift and RSVP — were removed on request. Each took its components,
config, styles and artwork with it, so nothing unused ships: `public/assets/lace/`
is down from 13 MB to 4.7 MB, and the CSS and JS bundles from 28 kB / 204 kB to
15 kB / 166 kB.

## The Arabic version

The page is `<html lang="ar" dir="rtl">`, so the whole layout mirrors — the
countdown reads أيام first, and text starts from the right.

**Typography.** The reference's Latin faces are swapped for Arabic equivalents,
loaded from Google Fonts in `index.html`:

| Reference | Arabic | Used for |
| --- | --- | --- |
| Instrument Serif | **Amiri** | headings and body — a classic naskh |
| Ballet / Monsieur La Doulaise | **Aref Ruqaa** | the couple's names and the venue, in ruqʿah calligraphy |
| Inter | **IBM Plex Sans Arabic** | small text and labels |

Four things the Latin original does that Arabic cannot take, all changed
deliberately in [`src/styles/index.css`](src/styles/index.css) and the sections:

- **No `letter-spacing`.** Arabic is cursive; tracking severs the joins between
  letters and breaks the word apart. Every `tracking-*` class was removed, along
  with the `uppercase` classes, which do nothing to Arabic.
- **No `-webkit-text-stroke`.** The reference paints a hairline of background
  colour over its headings to lighten them. Arabic letters join through thin
  strokes, which that outline eats into.
- **Looser leading.** Tailwind ships `line-height: 1` with its large sizes, which
  clips the dots and descenders Arabic hangs below and above the baseline. Every
  heading carries an explicit `leading-*`, and the body runs at 1.7 rather than
  the reference's 1.55.
- **Larger small text.** Arabic needs more size than Latin to read at the same
  optical weight, so the 11–13px tiers were lifted to 12–15px.

Dates and countdown figures stay as Western digits. The map query is written in
Arabic — Google Maps resolves قاعة الروبي للاحتفالات in Amman from it.

**There is no background music.** The audio track and its floating toggle were
removed; the cover's opening clip is silent.

## Changing the content

Everything a couple would edit lives in [`src/config/invitation.ts`](src/config/invitation.ts) —
names, the date (which also drives the countdown), venue and every line of copy.
Nothing else needs touching.

The countdown target is `date.iso`; the printed forms are `date.dots`,
`date.long` and `date.time`, kept separate so they can be written however the
couple likes.

`couple.firstFather` and `couple.secondFather` print under each name in the hero,
the way Arabic invitations are written, and both appear in the invitation message
in `welcome.message`.

`closing.messageLine1` / `messageLine2` carry «دخلك يا طير الطاير، بشّر أهلنا
وحبايبنا» — from the Palestinian wedding songs, where the bird carries the good
news to family and loved ones. The two lines stack, so keep them short.

## Notes

- Decorative images carry their intrinsic `width`/`height`
  ([`DecorImage`](src/components/ui/DecorImage.tsx)), so sections hold their
  height before the artwork arrives instead of collapsing and reflowing.
- `prefers-reduced-motion` holds the still artwork and drops the scroll reveals.
- Checked at 1280×900 and 375×812: no horizontal overflow, every section renders
  and mirrors correctly, the countdown ticks, and the map and directions button
  both resolve the venue.

## Credits

Artwork, video and illustrations are the Mithaq "Lace" template's own assets.
Arabic fonts are Amiri, Aref Ruqaa and IBM Plex Sans Arabic, all under the SIL
Open Font License.

## Deployment

The invitation is published with **GitHub Pages** from this repository:

**https://hazemsa09.github.io/wedding-invitation/**

That address redirects to the account's custom domain,
`http://hazemsaadah.me/wedding-invitation/`.

It is not on Vercel. A deployment there works, but Jordanian ISPs block the
`vercel.app` domain at the TLS layer — the TCP connection opens and is then
reset once the hostname is seen, so the page loads only intermittently. Every
`*.vercel.app` host fails the same way while `vercel.com` and the same project
on a custom domain both load normally, so the block is on the wildcard domain
rather than on any one deployment.

`vite.config.ts` sets `base` to `/wedding-invitation/` for builds, because
Pages serves the site from a sub-path rather than the domain root. Asset URLs
in `src/config/invitation.ts` are built from `import.meta.env.BASE_URL` so they
follow that base; dev still runs at a plain `/`.

Pushing to `main` redeploys — `.github/workflows/deploy.yml` builds and
publishes on every push.
