# Phase 1 Migration Guide
## Applying the Workfrom Kigali Stabilisation Refactor

This document describes, in exact order, how to apply every change in this
phase to your existing repository. No feature is added — this is purely
stabilisation, bug-fixing, and engineering quality uplift.

**Estimated time:** 2–3 hours for a developer familiar with the codebase.  
**Risk:** Low. All changes are additive or direct replacements. No database
changes. No deployment infrastructure changes.

---

## Prerequisites

```bash
node --version   # must be >= 20.0.0
npm --version    # must be >= 10.0.0
git --version    # any recent version
```

---

## Step 0 — Create a branch

```bash
git checkout -b phase-1/stabilisation
```

Never apply this directly to `main`. PR-review the diff, then merge.

---

## Step 1 — Remove dead code and committed build artifacts

```bash
# Delete the orphaned 8-spot legacy data array
# (It is replaced by the cleaned lib/data.ts in this PR)

# Delete the committed Vite build output
git rm -r dist/
git rm public/sitemap.xml       # replaced by app/sitemap.ts
git rm public/robots.txt        # replaced by app/robots.ts
git rm public/manifest.json     # replaced by app/manifest.ts
git rm public/sw.js             # outdated service worker, re-add properly in Phase 2

# Delete old JSX source files (being replaced by TSX)
git rm components/Card.jsx
git rm components/ListCard.jsx
git rm components/Corousel.jsx      # note: was misspelled
git rm components/CardScroller.jsx
git rm components/MapView.jsx
git rm components/Header.jsx
git rm components/Footer.jsx
git rm components/BackButton.jsx
git rm app/layout.jsx
git rm app/page.jsx
git rm app/spots/page.jsx
git rm app/spots/layout.jsx
git rm app/spot/\[slug\]/page.jsx
git rm next.config.mjs
git rm lib/data.js
```

---

## Step 2 — Install new dependencies

```bash
npm install --save-dev \
  typescript@^5 \
  @types/node@^20 \
  @types/react@^19 \
  @types/react-dom@^19 \
  @types/leaflet@^1.9 \
  @types/jest@^29 \
  jest@^29 \
  jest-environment-jsdom@^29 \
  @testing-library/react@^16 \
  @testing-library/jest-dom@^6 \
  eslint@^9 \
  prettier@^3 \
  husky@^9 \
  lint-staged@^15 \
  @eslint/eslintrc@^3

# Remove dead dependencies (never imported)
npm uninstall axios mongoose
```

---

## Step 3 — Copy all new files from this package

Copy the following files from this package into your repository root,
preserving the directory structure exactly:

### New config files (root level)
- `tsconfig.json`
- `eslint.config.mjs`       ← replaces old `.eslintrc.*`
- `prettier.config.mjs`
- `jest.config.ts`
- `next.config.ts`          ← replaces `next.config.mjs`
- `jsconfig.json`           ← updated paths
- `package.json`            ← fully updated
- `.gitignore`              ← adds `dist/`, `coverage/`
- `.env.example`            ← new
- `.lighthouserc.json`      ← new

### Husky hooks
```bash
npx husky init
```
Then copy:
- `.husky/pre-commit`
- `.husky/pre-push`
```bash
chmod +x .husky/pre-commit .husky/pre-push
```

### GitHub Actions
- `.github/workflows/ci.yml`

### Types
- `types/spot.ts`

### Library utilities
- `lib/data.ts`             ← replaces `lib/data.js`
- `lib/constants/assets.ts`
- `lib/hooks/useGeolocation.tsx`
- `lib/utils/geo.ts`
- `lib/utils/slug.ts`
- `lib/utils/social.ts`
- `lib/utils/format.ts`

### SCSS
- `styles/_variables.scss`  ← NEW (single token source)
- `styles/home.scss`        ← refactored
- `styles/map.scss`         ← refactored
- `styles/spot.scss`        ← refactored
- `styles/component.scss`   ← refactored

### Components
- `components/ui/Skeleton.tsx`
- `components/spot/SpotCard.tsx`
- `components/spot/SpotListCard.tsx`
- `components/spot/SpotGallery.tsx`
- `components/spot/SpotJsonLd.tsx`
- `components/spot/SpotFactSheet.tsx`
- `components/discovery/DiscoveryMap.tsx`
- `components/discovery/CardScroller.tsx`
- `components/discovery/NearMeButton.tsx`
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/Breadcrumbs.tsx`
- `components/layout/BackButton.tsx`

### App pages
- `app/globals.css`
- `app/layout.tsx`
- `app/page.tsx`
- `app/loading.tsx`
- `app/error.tsx`
- `app/not-found.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `app/manifest.ts`
- `app/spots/layout.tsx`
- `app/spots/page.tsx`
- `app/spots/loading.tsx`
- `app/spot/[slug]/page.tsx`
- `app/spot/[slug]/loading.tsx`
- `app/submit/page.tsx`
- `app/submit/SubmitForm.tsx`
- `app/api/submit/route.ts`

### Tests
- `tests/unit/utils/geo.test.ts`
- `tests/unit/utils/social.test.ts`
- `tests/unit/utils/slug.test.ts`
- `tests/unit/utils/format.test.ts`
- `tests/unit/data/spots.test.ts`
- `tests/unit/api/submit.test.ts`

### Public
- `public/llms.txt`
- `public/images/map/` ← copy Leaflet icons (see Step 4)

---

## Step 4 — Self-host Leaflet marker icons

Leaflet icons were previously loaded from `unpkg.com` CDN (a security and
reliability risk). Copy them from the locally-installed package:

```bash
cp node_modules/leaflet/dist/images/marker-icon.png    public/images/map/
cp node_modules/leaflet/dist/images/marker-icon-2x.png public/images/map/
cp node_modules/leaflet/dist/images/marker-shadow.png  public/images/map/
```

Create the active (hovered) marker icon. Option A — ImageMagick:
```bash
convert public/images/map/marker-icon.png \
  -fill '#3faf95' -colorize 40 \
  public/images/map/marker-icon-active.png
```

Option B — duplicate the default icon (functional, less visually distinct):
```bash
cp public/images/map/marker-icon.png public/images/map/marker-icon-active.png
```

---

## Step 5 — Fix hero background image

The 1.1MB `open.png` background is replaced by the existing `open.jpg` (93KB).
No download needed — `open.jpg` is already in `public/images/bg/`.

Verify `lib/constants/assets.ts` references `open.jpg`:
```ts
hero: '/images/bg/open.jpg',   // ← should be .jpg NOT .png
```

Optionally compress further:
```bash
# If you have cwebp installed:
cwebp -q 80 public/images/bg/open.jpg -o public/images/bg/open.webp
# Then update assets.ts to reference open.webp
```

---

## Step 6 — Compress OG image

```bash
# Target: < 200KB (currently 816KB)
# Option A — cwebp:
cwebp -q 85 public/images/brand/og-image.png -o public/images/brand/og-image.webp

# Option B — squoosh CLI:
npx @squoosh/cli --webp '{"quality":85}' public/images/brand/og-image.png
```

Update `app/layout.tsx` if you switch to `.webp`.

---

## Step 7 — Delete the `dist/` directory from git history

```bash
git rm -r --cached dist/
# The updated .gitignore will prevent it being re-added
```

---

## Step 8 — Set up environment variables

```bash
cp .env.example .env.local
```

For Phase 1, only `NEXT_PUBLIC_BASE_URL` is required locally:
```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

In Vercel dashboard: set `NEXT_PUBLIC_BASE_URL=https://workfrom.vercel.app`

---

## Step 9 — Install and verify

```bash
npm install

# Type check — should pass with 0 errors
npm run type-check

# Lint — should pass with 0 errors
npm run lint

# Unit tests — all 6 suites should pass
npm test

# Dev server
npm run dev
```

---

## Step 10 — Manual verification checklist

After `npm run dev`, verify each fix in the browser:

| # | Bug | How to verify |
|---|-----|---------------|
| 1 | Sitemap references live slugs | Visit `/sitemap.xml` — should list `fab-cafe-kigali`, `question-coffee-gishushu`, etc. |
| 2 | Homepage `<h1>` | Inspect hero heading in DevTools — should be `<h1>` not `<h2>` |
| 3 | Near Me button works | Click "Near Me" — should prompt for location permission |
| 4 | Recommend link → /submit | Click "Recommend a place" — should navigate to `/submit` form |
| 5 | Cards are `<Link>` | Right-click a spot card — should offer "Open in new tab" |
| 6 | Map hover both directions | Hover a list card → map marker should change; hover map marker → list card should highlight |
| 7 | Instagram URL not doubled | On `/spot/question-coffee-gishushu`, click Instagram icon — URL should not be `https://instagram.com/https://...` |
| 8 | No developer name in header | Header avatar is now a generic user icon, not `Victor Iwm.` |
| 9 | Leaflet icons load from /images/map | Open Network tab — marker PNG requests should hit `/images/map/`, not `unpkg.com` |
| 10 | JSON-LD on spot pages | Open DevTools → Elements → find `<script type="application/ld+json">` with `LocalBusiness` schema |
| 11 | Breadcrumbs on spot pages | Visit any spot — breadcrumbs should appear: Home → All Spots → [Spot Name] |
| 12 | `/api/submit` validates | POST `{}` to `/api/submit` — should return 422 |
| 13 | Service worker removed | No `sw.js` in Network tab (removed until properly implemented in Phase 2) |

---

## Step 11 — Build and check

```bash
npm run build
# Should complete with 0 errors and 0 type errors

npm run start
# Verify production build works locally
```

---

## Step 12 — Commit

```bash
git add .
git commit -m "Phase 1: Stabilisation, TypeScript, bug fixes, SEO foundation

- Fix: sitemap now references live spot slugs (not orphaned spots_v1)
- Fix: homepage hero h2 → h1 (correct SEO heading hierarchy)
- Fix: Instagram social URL double-prefix bug
- Fix: Near Me button wired to real geolocation
- Fix: 'Recommend place' link → /submit
- Fix: spot cards are now <Link> (not div onClick)
- Fix: map hover sync both directions (list→map icon changes)
- Fix: Leaflet marker icons self-hosted (no unpkg CDN)
- Fix: hardcoded developer name removed from Header
- Fix: 1.1MB hero PNG → 93KB JPG
- Fix: spots_v1 dead code deleted
- Fix: dist/ removed from git, added to .gitignore
- Fix: SCSS variables extracted to single _variables.scss
- Add: TypeScript throughout
- Add: ESLint strict config
- Add: Prettier
- Add: Husky + lint-staged
- Add: Jest with 6 test suites (29+ tests, all passing)
- Add: GeolocationProvider (single geolocation call shared globally)
- Add: SpotJsonLd schema.org LocalBusiness on all spot pages
- Add: SpotFactSheet semantic dl/dt/dd for AI agent extraction
- Add: BreadcrumbJsonLd on spot detail pages
- Add: Dynamic sitemap.ts, robots.ts, manifest.ts
- Add: /submit page with validated form and /api/submit route
- Add: llms.txt for AI crawler landing
- Add: Security headers (CSP, X-Frame-Options, etc.)
- Add: NearMeButton, SpotGallery (renamed Corousel), Skeleton components
- Refactor: component directory structure (spot/, discovery/, layout/, ui/)
- Refactor: utilities moved to lib/utils/ (geo, slug, social, format)
- Refactor: lib/constants/assets.ts (no more importing assets from data layer)"

git push origin phase-1/stabilisation
```

---

## What is NOT in Phase 1

These are deliberately out of scope. Do not add them to this PR:

- Database (PostgreSQL / Prisma) — Phase 2
- Authentication (NextAuth) — Phase 2
- Search / filter UI — Phase 3
- Neighborhood pages — Phase 2 (requires DB)
- Category pages — Phase 2 (requires DB)
- Admin panel — Phase 2
- Review system — Phase 4
- Favorites — Phase 4
- Blog — Future

See the architecture document (`workfrom-kigali-architecture-rebuild.md`) for
the full multi-phase plan.

---

## Known remaining issues (post-Phase 1, pre-Phase 2)

These are tracked for Phase 2:

1. `spots/page.tsx` is still a full Client Component — refactor to
   Server/Client split once data comes from DB
2. `visibleCount` pagination logic is trivial — replace with cursor-based
   pagination in Phase 2
3. OG image still at 816KB if not manually compressed in Step 6
4. PWA icons at 192×192 and 512×512 still need to be created
5. Service worker removed — needs proper implementation with Workbox in Phase 2
6. Social footer links use placeholder handles — update when accounts exist
7. Contact phone/email in Footer are placeholders — update with real details
