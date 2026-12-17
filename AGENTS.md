<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site copy, partner lists and image lists live in `src/lib/content.ts`; page files only arrange sections. Why: old-site and new-brief text are merged in one place.
- Shared page sections live in `src/components/site/sections.tsx` and are reused across routes. Why: the home page and inner pages show the same blocks.
- Motion timing and easing live in src/styles.css; keep menu and testimonial layers mounted for exit transitions, with inactive content inert or aria-hidden and reduced-motion overrides. Why: smooth changes must not expose hidden controls or force animation.
- PageHero accepts a headingClassName override, with title font styling defined as a utility in src/styles.css. Why: an individual page title can change without restyling other pages.
- Images are real files in `src/assets/vybora/*.avif` and `src/assets/brand/*.png`, bundled by Vite and read through the `asset()` helper in `src/lib/content.ts`; do not use Lovable CDN `.asset.json` pointers. Why: the site is hosted on Vercel, where Lovable asset URLs return 404.
- The enquiry form validates with `src/lib/enquiry.schema.ts` and posts from the browser to Web3Forms through `src/lib/enquiry-delivery.ts` (public access key constant there); it keeps no database of its own and uses no Lovable backend or secrets. Why: the user chose email-only delivery to the official address and full independence from Lovable; FormSubmit never delivered its activation.
- Big headings use the `heading-display` utility (`--font-display`, weight and tracking set in the utility, sentence case): never add `font-bold`, `uppercase` or `italic` to it; small card headings and body text stay in the body sans font. Why: the user wants headings clearly distinct from descriptions and rejected slanted and ALL-CAPS headings.
- The theme is dark-only: tokens are defined once in `:root` in `src/styles.css` (no `.dark` block). Why: the brand is black and deep green with an ivory mark.
- The logo is the uploaded artwork (`src/assets/brand/*.png`) rendered as images by `src/components/site/Logo.tsx`; do not replace it with drawn shapes or text. Why: the user asked for their exact logo.
- Entrance and scroll motion lives in `src/components/site/motion.tsx` (`useReveal`, `WordRise`, `ScrollBand`) with its CSS in `src/styles.css`; `Panel` reveals itself and grids opt in with the `stagger` class. Content renders visible on the server and only hides after mount when below the fold. Why: pages must stay readable without scripts and for reduced-motion visitors.
- Sections take a `compact` prop for the home page instead of separate copies. Why: the home page stays headings-first, and each section opts into its short line there only when the user asks for it.
- Big scroll-driven set pieces (home hero, growing picture, photo ring) live in `src/components/site/showpieces.tsx`; they read scroll progress from `useScrollVar` (`--p` on the element) and do their maths in CSS in `src/styles.css`, with fallbacks that show the finished state. Why: without scripts or with reduced motion every piece must still read as a normal section.
- Page-wide motion (Lenis smooth scrolling, top progress line, pointer glow on `.motion-card`/`.spot`) is set up once in `src/components/site/page-motion.ts`, called from `__root.tsx`. Why: one scroller and one set of listeners for all pages.
- Sticky pieces (`.stack-card`) must not sit inside `Panel`, which clips overflow. Why: an overflow-hidden ancestor stops sticky positioning.
- The background ribbons animate inside `WaveBackdrop` (`.wave-ribbon` in `src/styles.css`), so every page shares the same drift; the home hero shows the logo mark with no animation on it. Why: the user wants the motion in the background, not on the logo.
- A brand partner with no logo file renders its name in the tile (empty `src` in `BRAND_PARTNERS`). Why: partners can be listed before their artwork arrives.
- The site-wide green fog is drawn by `body::before`/`body::after` in `src/styles.css` (fixed, behind all content). Why: one background effect for every page without extra markup.
- Production self-hosting targets Vercel through Nitro's platform auto-detection, with `vercel.json` declaring `tanstack-start`; do not hard-pin the Nitro preset in `vite.config.ts`. Why: the same source must still build correctly for Lovable previews and hosting.
- Phones and tablets run a light motion mode: `prefersLiteMotion()` in `src/components/site/motion.tsx` and the matching `(pointer: coarse), (width < 48rem)` blocks in `src/styles.css` keep each big effect but never tie it to scroll position: pieces play once on entering view (`data-seen`) or drift as one transform/opacity-only layer while visible (`data-live`), with no wide shadows, backdrop blur or whole-section fades; new effects must provide such a phone form too. Why: iPhone Safari stuttered with scroll-linked effects, and the user rejected simply removing them.
