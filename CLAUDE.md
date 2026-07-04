# Autumn Atelier

A scroll-driven 3D painting gallery for the artist Sanya Agarwal, built with
React + Vite + React Three Fiber. No backend — inquiries and commissions are
composed as `mailto:` links.

- **Live site:** https://autumn-atelier.vercel.app/
- **Repo:** https://github.com/aman007kai/autumn-atelier
- **Deploy:** pushing to `main` auto-deploys via Vercel (usually live within
  about a minute). Nothing else needs to be done to "publish" a change.

## Where things live

- `src/config.ts` — gallery name, tagline, quote, artist bio (array of
  paragraphs), contact email/phone/Instagram, outro eyebrow/heading.
- `src/data/paintings.ts` — one object per painting: `id`, `order` (controls
  display sequence — lower shows first; spaced in tens so a new piece can
  be slotted between two others, e.g. `order: 25`, without renumbering
  everything), `title`, `medium`, `year`, `size`, `price`, `image` path,
  `aspect` (image width ÷ height), `blurb` (short narrative hook, not a
  literal visual description — match that tone for new entries).
- `public/paintings/` — painting image files.
- `public/artist/sanya.jpg` — the artist photo shown in the closing "About"
  card.

## Architecture

- `src/components/Scene.tsx` — the R3F `Canvas` + `ScrollControls`; renders
  one `PaintingFrame` per painting plus `Floor`, `FollowLight`, `CameraRig`.
- `src/components/PaintingFrame.tsx` — a bare textured plane per painting.
  A wood/gold-fillet/mat frame was built and then explicitly removed at the
  user's request — don't reintroduce it unless asked.
- `src/lib/layout.ts` — camera keyframes (entrance → one stop per painting →
  exit/outro) and `focusIndexFromOffset`, which maps scroll position to
  which painting (or the hero/outro state) is currently shown.
- `src/components/Overlay.tsx` — the HTML overlay: header, hero card,
  per-painting info card (with a minimise/expand toggle), and the closing
  "about the artist" card.
- `src/components/InquiryModal.tsx` / `CommissionModal.tsx` — mailto-based
  forms for buying a piece or requesting a commission.

## Known gotchas — don't reintroduce these bugs

- Any clickable element inside the HTML overlay (`Overlay.tsx`) needs
  `pointer-events: auto` on **only that element**, never on a whole card or
  container. The scroll-jacking gallery container lives outside the
  overlay's DOM subtree, so a container-level `pointer-events: auto`
  silently blocks scroll/wheel input to the whole page whenever the cursor
  is over that card. This was a real, reported bug — see git history
  ("Fix scroll getting trapped by overlay cards").
- The outro/about card must not get its own internal scroll (`overflow-y`)
  as a fix for overflowing content — that reintroduces the bug above. If
  it grows too tall, tighten spacing/font-size instead.

## Conventions

- Visual style: near-black background (`#0a0a0d`), serif typography, gold
  accent (`#d8b56a`). Keep new UI consistent with this — see `index.css`.
- No payment/cart system by design. "Inquire to buy" and "Commission a
  piece" both open the visitor's email client with a pre-filled message.
  Keep it that way unless the user explicitly asks for real checkout.
- Painting images are resized to a 1600px long edge and compressed before
  committing (see git history for the `sips` command used) — don't commit
  multi-megabyte originals straight from a phone/scanner.

## Open items

- Confirm spelling: "Sanya **Agarwal**" is what's live everywhere. An early
  draft the user sent used "Agrawal" once — worth a final check with her.
- No custom domain yet (site is on the free `autumn-atelier.vercel.app`
  subdomain). Can be added later via the Vercel dashboard → Project
  Settings → Domains.
