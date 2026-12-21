# Narmin Gahramanova — Portfolio

A single-page portfolio for Narmin Gahramanova, Flutter Developer (Baku, Azerbaijan).

Built with **Next.js 16 (App Router) · TypeScript · SCSS Modules · GSAP + ScrollTrigger · Lenis · Three.js (React Three Fiber)**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run lint     # ESLint
npm run build    # static export into out/
```

## Deploying

The site is a static export (`output: "export"`) hosted on **GitHub Pages**.
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and
publishes it on every push to `main` — push and it is live a minute or two later.

The workflow sets two variables from the Pages configuration:

| Variable | Without a custom domain | With a custom domain |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | `/narmin-portfolio` | empty |
| `NEXT_PUBLIC_SITE_URL` | `https://<user>.github.io/narmin-portfolio` | `https://your-domain.com` |

`NEXT_PUBLIC_SITE_URL` drives `metadataBase`, Open Graph, `robots.txt` and `sitemap.xml`.

### Custom domain

1. Repository → **Settings → Pages → Custom domain** → enter the domain → Save.
2. At the registrar, add DNS records: four `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` for `www` → `<user>.github.io`.
3. Once the DNS check passes, tick **Enforce HTTPS**, then re-run the workflow (Actions → Deploy to GitHub Pages → Run workflow) so the base path and URLs switch to the domain.

Files in `/public` referenced by a plain `<a href>` or a `next/image` `src` must go through `withBasePath()` from [`src/lib/basePath.ts`](src/lib/basePath.ts).

## Editing the content

All copy lives in one place, so nothing has to be hunted for in JSX:

| File | Contents |
| --- | --- |
| [`src/data/site.ts`](src/data/site.ts) | Name, role, location, email, phone, LinkedIn, nav items, languages |
| [`src/data/experience.ts`](src/data/experience.ts) | AzeriMed, UNMATRIX, Codewus and GreenTech roles |
| [`src/data/skills.ts`](src/data/skills.ts) | Skill categories and the marquee strip |
| [`src/data/projects.ts`](src/data/projects.ts) | Aisha Couture case study |
| [`src/data/education.ts`](src/data/education.ts) | Degree and training |

### Adding a project

Append an object to `projects` in `src/data/projects.ts`. The card, the case-study overlay and the `01 / 02` counters all follow automatically. Add a `url` only when the project is actually public.

### Rebranding

The whole palette is CSS custom properties at the top of [`src/app/globals.scss`](src/app/globals.scss). Changing `--accent` (in both the dark and light blocks) restyles every accent in the site — cursor, active nav dot, link underlines, rules, tags, the WebGL point field.

## Architecture

```
src/
  app/            layout, page, 404, robots.ts, sitemap.ts, globals.scss
  components/
    layout/       Navbar, Footer, SmoothScroll (Lenis provider), ThemeToggle
    sections/     Hero, About, Experience, Skills, Projects, Education, Contact
    ui/           CustomCursor, MagneticButton, RevealText, SectionHeading,
                  Marquee, Loader, PhoneMock, CopyEmail, ScrollIndicator
    three/        HeroScene — GPU point field (shaders in shaders.ts)
  data/           all CV- and LinkedIn-derived content
  hooks/          useGsap, useMediaQuery, useIsomorphicLayoutEffect
  lib/            gsap (plugin registration), appReady (loader → hero handoff)
  styles/         _variables.scss, _mixins.scss
```

Component styles are SCSS Modules; `globals.scss` holds only the reset, tokens, base typography and accessibility rules. `next.config.ts` adds `src/styles` to the Sass load path, so any module can `@use "variables" as *;`.

## Performance and accessibility notes

- **WebGL is desktop-only.** The hero scene is a `next/dynamic` import with `ssr: false` and only mounts on pointer-fine viewports ≥1024px. Phones and reduced-motion users get a CSS gradient instead, so Three.js never ships to them.
- **The scene stops when it is off screen.** An `IntersectionObserver` plus a `visibilitychange` listener flip the canvas to `frameloop="never"`.
- **`prefers-reduced-motion` is honoured in JS, not just CSS.** GSAP tweens are driven from JS, so every animated component checks the preference before building a timeline; Lenis is not instantiated at all.
- **Nothing is hidden behind an animation without a fallback.** Masked text starts at `visibility: hidden`; a `<noscript>` rule in `layout.tsx` reveals it and hides the loader when JavaScript never runs.
- **The theme is applied before first paint** by a small blocking script, then read through `useSyncExternalStore` so React never fights the DOM.
- Keyboard support covers the skills tablist (arrow keys, Home/End), the experience accordion, the case-study dialog (focus trap, Escape, focus restore) and a skip link.

## Content policy

Every fact on the site comes from the CV or Narmin's LinkedIn profile. There are no invented employers, metrics, clients, awards, user counts or testimonials.

The Aisha Couture preview uses real captures of the live storefront at phone width, and the caption says so — the Flutter application itself is still pre-launch. `PhoneMock` falls back to an abstract CSS composition for any project without captures, rather than fabricating a UI.

The site description mentions Next.js in the context of how this portfolio itself is built — the CV lists React, not Next.js, and the copy does not claim otherwise.
