# AgenticOS landing page

The marketing site for [AgenticOS](https://github.com/vstorm-co/agenticos), the open-source,
self-hosted agent layer built by [Vstorm](https://vstorm.co). One page, exported as static HTML,
deployable to Vercel, GitHub Pages or any static host.

- **Stack:** Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS 4,
  Motion, lucide-react. Scrolling and pointer tracking are native. Decorative animations pause off screen.
- **Output:** a static site in `out/`, with no server, database or API keys.
- **Runtime calls:** one. The browser refreshes the GitHub star count from the public GitHub API;
  if that fails, the number recorded at build time stays.

## Quick start

Requirements: [bun](https://bun.sh) 1.3 or newer. Node 22 works for the scripts in `scripts/`.

```bash
bun install
bun run dev        # http://localhost:3100
```

| Command | What it does |
| --- | --- |
| `bun run dev` | Development server on port 3100, with hot reload |
| `bun run build` | Static export into `out/` |
| `bun run preview` | Serves `out/` on port 3100, to check the build |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run gen:logos` | Regenerates `src/lib/logos.generated.ts` from the CC0 `logos` icon set |
| `bun run gen:contributors` | Refreshes contributors, their avatars and the build-time star count from GitHub |

Stop `bun run dev` before `bun run build`: both use `.next/`, and a build under a running dev
server leaves the dev server serving stale routes.

## Configuration

Both variables are read at build time. Copy `.env.example` to `.env.local` for local builds.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://agenticos.vstorm.co` | The public origin, used for canonical links, `sitemap.xml`, `robots.txt`, Open Graph and structured data |
| `NEXT_PUBLIC_BASE_PATH` | empty | Set only when the site is served from a sub-path, such as a GitHub Pages project site (`/vstormos-landing`) |

## Deploy

### Vercel

1. Import the repository in Vercel. It detects Next.js; `vercel.json` sets the install and build
   commands to bun and adds security and cache headers.
2. In **Project → Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the production
   domain (for example `https://agenticos.vstorm.co`). Leave `NEXT_PUBLIC_BASE_PATH` unset.
3. Deploy. Every push to the default branch redeploys, and pull requests get preview URLs.

### GitHub Pages

The workflow `.github/workflows/pages.yml` builds and publishes on every push to `main`.

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`, or run the workflow by hand from the **Actions** tab.
3. The workflow asks Pages for the base path and the origin, so:
   - a project site is served at `https://<owner>.github.io/<repository>/`, with every asset and
     link under that path;
   - with a custom domain configured in **Settings → Pages**, the base path is empty and the site
     is served from the domain root.
4. To force the canonical origin (for example when a custom domain is added later), set a
   repository variable `SITE_URL` under **Settings → Secrets and variables → Actions → Variables**.

`public/.nojekyll` stops Jekyll from hiding the `_next/` directory, should the site ever be
published from a branch instead of the workflow.

### Any other static host

Netlify, Cloudflare Pages, S3 with CloudFront, nginx: the build command is `bun run build`, the
output directory is `out`, and `NEXT_PUBLIC_SITE_URL` should be set to the public origin. The
export uses trailing slashes (`/404/`, `index.html` in each directory) and ships a `404.html`,
which most hosts serve for missing paths without configuration.

## SEO and GEO

What the build produces, and why:

- **Metadata** in `src/app/layout.tsx`: title, description, keywords, canonical URL, Open Graph
  and Twitter cards with `public/images/og.jpg` (1200×630), robots directives with large image
  previews, theme colour, and the web app manifest (`src/app/manifest.ts`).
- **Structured data** (JSON-LD, one `@graph`): `Organization` (Vstorm), `WebSite`,
  `SoftwareApplication` (licence, price 0, version, features, download and docs links) and
  `FAQPage`, built from the same `faq` entries the page shows, so the two never disagree.
- **Crawling:** `robots.txt` allows every crawler, answer engines included, and points at
  `sitemap.xml`. Both are generated from `NEXT_PUBLIC_SITE_URL`.
- **`public/llms.txt`:** a plain-text summary for language models and AI search, following the
  [llms.txt](https://llmstxt.org) convention: what AgenticOS is, the key facts and figures, and
  links to the docs, the source and the contact page.
- **Content in the HTML:** every section is server-rendered into `index.html`, about 3,700 words
  readable without JavaScript. There is one `h1`, sections use `h2`, and every image carries
  an `alt` (empty for decorative ones).
- **Facts over claims:** figures come from the AgenticOS README and documentation, and Vstorm's
  from vstorm.co. Answer engines quote pages that state checkable facts.

To verify after a deploy:

```bash
curl -s https://<your-domain>/robots.txt
curl -s https://<your-domain>/sitemap.xml
curl -s https://<your-domain>/llms.txt | head
```

Then test the URL with Google's [Rich Results Test](https://search.google.com/test/rich-results)
for the FAQ and software markup, and with an Open Graph preview tool for the share card. Submit
`sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Updating the content

Copy, figures and links live in **`src/content.ts`**. Components only lay them out.

| To change | Where |
| --- | --- |
| Product figures (29 capabilities, 28 providers, 4,700+ MCP servers, 8 surfaces) and `RELEASE` | `src/content.ts`. Keep them in step with the AgenticOS README. The MCP count is the gallery's number and nothing else |
| FAQ (page and structured data) | `faq` in `src/content.ts` |
| Pricing plans | `src/components/pricing.tsx`; the hosted plan is `src/components/cloud-offer.tsx` |
| AgenticOS Cloud: price, terms and the Stripe Payment Link | `cloud` in `src/content.ts`. Change the price in Stripe at the same time |
| Vstorm offer, founders, case studies, awards, the conference talk | `vstorm` in `src/content.ts` |
| The facts in `llms.txt` | `public/llms.txt`, by hand, after any change to the figures above |
| Contributors and star count | `bun run gen:contributors`, then commit the generated file and avatars |
| Service logos | Add a row to `LOGOS` in `scripts/gen-logos.mjs`, then `bun run gen:logos` |

**Time-bound:** the announcement bar in `src/components/nav.tsx` and the `talk` entry in
`src/content.ts` advertise AGNTCon + MCPCon on 23 October 2026. Remove both after the event.

### Images and links in code

Plain `<img>` and `<a>` do not receive the base path from Next.js. Pass every path under
`public/` through the helpers in `src/lib/site.ts`:

```tsx
<img src={asset("/images/cta-1400.webp")} srcSet={assetSet("/images/cta-1400.webp 1400w, /images/cta-2800.webp 2800w")} />
```

## Project structure

```
src/
  app/                layout and metadata, the page, robots, sitemap, manifest, icons, 404
  components/         one file per section, plus shared pieces (ui, blob, logo, brand-icon)
    movie/            the "How it works" walkthrough, drawn in code
  content.ts          copy, figures and links
  lib/
    site.ts           site URL, base path and the asset helpers
    *.generated.ts    generated tables: brand glyphs, logos, contributors
    capability-art.ts isometric illustrations from the AgenticOS console
public/
  crew/               the five agents, mechanical artwork and overnight timeline clips
  images/             photography, landscapes, the brand mark and the social card
  screens/            screenshots of the AgenticOS console (Northwind Labs demo organization)
  people/, contributors/, logos/
  llms.txt, .nojekyll
scripts/              logo and contributor generators
.github/workflows/    GitHub Pages deploy
```

## Sources and licences

- The homepage uses the console’s Inter and Geist Mono, with Nunito for the supporting text.
  The fonts and their SIL Open Font License 1.1 notices are in `src/app/fonts/`.
- The desktop station, agents, pointing hand, press and conveyor are original Blender renders. The overnight example
  uses short Pexels clips of a [closing laptop](https://www.pexels.com/video/woman-closing-laptop-at-the-office-8873053/),
  an [empty office](https://www.pexels.com/video/an-empty-office-8347237/) and the
  [city at sunrise](https://www.pexels.com/video/drone-footage-of-city-buildings-5665029/).
- **Service logos:** the [`logos`](https://github.com/gilbarbara/logos) set, CC0, through
  `@iconify-json/logos`. Brand glyphs in `src/lib/brand-glyphs.ts` come from the AgenticOS console
  (Simple Icons CC0, Font Awesome Free CC BY 4.0, @lobehub/icons MIT). The marks are their owners'
  trademarks; the footer states they identify connection options and imply no partnership.
- **Console screenshots and in-app diagrams** come from the AgenticOS repository. The homepage and product guides use the same local 3D illustrations in `public/crew/`.
- **Photography and the engraving:** generated landscape images, layered and recoloured for the page.
  Trail Supply product photos are illustrative Unsplash images; source URLs, license and
  hashes are recorded in `public/screens/trail-supply/images.json`. Products and policies
  in the prepared demo are fictional.
- **Founder photos:** published by Vstorm on vstorm.co.

`examples/` holds reference screenshots used while designing. It is not part of the site and
is ignored by git.

## Workflow motion check

The product page's connected-work diagram is illustrative, separate from product
screenshots. Its traces play once on entry, finishing within 4.3 seconds, and stop outside
the viewport. There is no playback button. Reduced motion keeps the diagram static. Mobile uses a vertical
layout; tablets keep a compact horizontal one.

After building and serving the export, run the browser check with an existing
Playwright installation (no model or external service calls):

```bash
PREVIEW_URL=http://127.0.0.1:3100/product/ \
  PLAYWRIGHT_PACKAGE=/path/to/node_modules/@playwright/test \
  node scripts/check-workflow-motion.mjs
```

`PREVIEW_URL` overrides the local preview URL, `CHECK_OUTPUT` selects a capture
directory, and `BROWSER_CHANNEL` defaults to `chrome`. The check covers five widths,
actual trace movement, finite playback, absence of a pause control, offscreen
suspension and reduced motion. It writes screenshots and a compact JSON result.


### Homepage examples and film

Run `node scripts/check-scroll.mjs` against the production preview at `http://127.0.0.1:3100/`.
Set `PREVIEW_URL` to test a different URL and `PLAYWRIGHT_PACKAGE` to use an existing Playwright
installation. The check covers wheel input, anchor offsets, the active navigation item, off-screen
animations, the floating demo button, the mobile menu and film playback.

The desktop station and chat share five examples for Finance, Support, Operations, People and Sales.
Choose a team below the station or use the dial, the character, a swipe or the arrow keys.
The display opens the corresponding chat. Small screens also show the result below the team selector.
A mouse entering the station requests a single 30-view WebP sheet for the active agent.
Touch and reduced motion use the original stills. The A above the chat uses its own 56-frame strip. The overnight clips play in view and have still alternatives for reduced motion.
The sales example plays in view and pauses offscreen. With reduced motion or in manual mode you can walk through stock checks and approvals at your own pace. The workflow, draft editor, connection keys and approval switches run locally. They never send a quote, connect an account or edit permissions.

Run `node scripts/check-company.mjs` to check the carousel, draft editor, automatic sales workflow, approval paths, model options, capabilities, connection keys and guide navigation across screen sizes.
The check uses the same preview and Playwright settings as the scroll check.

The Subscriptions preview follows the Settings table in the December 13 console build. Its two sample account names and connected states are illustrative. Workflows and Spend open full captures. The console images come from the AgenticOS README and light-mode captures in the same build. The Trail Supply article keeps its own capture of the recorded shopping experiment.

In the product explorer, the agent builder, approval decisions, trigger switches and Leads views are local interactive examples. Visit `/#platform-tab-tables` to open the table directly. Edits last until the example unmounts and never reach a backend. Run `node scripts/check-interactions.mjs` to exercise them at five viewport sizes, including touch and reduced motion.

The launch film loads only when a visitor opens the player. The 720p web edition has English and Polish WebVTT tracks in `public/launch`. The illustrations are local WebP files. Run `node scripts/check-brand.mjs` after a static build to check both the artwork and the film assets. The same check works on a GitHub Pages build with a base path.

## Device presentation

The home page's Browser, desktop and mobile section uses real console captures in illustrative laptop
and phone frames. A shared Motion scroll timeline opens the laptop around its hinge, levels the perspective and brings the phone into view. The metal frame includes a labelled keyboard, speaker grilles and trackpad; the phone uses one clipped glass surface, vector status icons and side buttons. Platform rows use generated browser and operating-system marks (macOS, Windows, Linux, iOS and Android). The keyboard deck stays anchored; there is no timed bounce or animated brightness filter. The approach follows the scroll-driven pattern in Aceternity UI’s MacBook Scroll (https://ui.aceternity.com/components/macbook-scroll), using the existing Motion dependency.
Reduced-motion preferences show the final static composition.

- `public/screens/devices/desktop-chat.webp`: shared quote calculator conversation from the AgenticOS
  README source captures, with fictional offer data and complete console navigation.
- `public/screens/devices/mobile-chat.jpg`: browser-use capture on 3 November 2026 at 390×844 CSS pixels
  (390×844 native JPEG). A real AgenticOS response compares fictional campaign costs per lead: €37.50,
  €30.77 and €42.86. Conversation: `1f5c6f22-bb3b-4b0c-945c-bdc2694a6415` on the test deployment.
  This shows the **mobile browser console**, not a native iOS or Android installation. No upscaling.
  Capture provenance stays here; the device section has no production-note caption.

Product copy and structured FAQ describe v1.38.2. Installation instructions are grounded in the released
`docs/deploy.md`, `docs/desktop.md` and `docs/mobile.md`. Public native mobile distribution is unavailable;
link readers to the browser/home-screen route and development-build instructions instead of store badges.


### Installation entry points

`Quickstart` separates a company server setup from a desktop client download. `DesktopInstall` provides keyboard-accessible OS tabs, versioned release-asset links and Homebrew copying. The server panel includes an IT handoff brief and an explicitly incomplete configuration starting point linked to the full deployment guide. Local Docker exploration and mobile browser access are separate options. Keep release filenames aligned with `RELEASE`; do not imply that installing a client deploys the backend.
