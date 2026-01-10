**Tech Stack:** Astro 5, Payload CMS 3, Tailwind 4, Critters (via `astro-critters`), Lucide Icons, Sharp.

---

### Task 0: Environment & Dependencies

**Files:**
- Modify: `apps/web/package.json`
- Modify: `apps/web/astro.config.mjs`

**Step 1: Install Critters**
Run: `pnpm --filter @repo/web add astro-critters`

**Step 2: Configure Critters in Astro**
Add `critters()` to the `integrations` array in `astro.config.mjs`.

---

### Task 1: Payload Global - Site Identity & Theming

**Files:**
- Create: `apps/cms/src/globals/SiteConfig.ts`
- Modify: `apps/cms/src/payload.config.ts`

**Step 1: Define SiteConfig Schema**
Include fields for:
- **General:** Site Name, Site URL, Default Description.
- **Identity:** Logo (Media), Favicon, Social Links.
- **Theming:** Primary Color, Secondary Color, Accent Color (hex codes).
- **SEO:** Global scripts (GTM/Analytics), default OG Image.

**Step 2: Register Global**
Add `SiteConfig` to the globals array in `payload.config.ts`.

---

### Task 2: Enhanced Header & Footer Schema

**Files:**
- Modify: `apps/cms/src/globals/Header.ts`
- Modify: `apps/cms/src/globals/Footer.ts`

**Step 1: Header Upgrades**
- Add `logoOverride` (optional Media).
- Add `ctaButton` (link field).
- Add `sticky` (checkbox).

**Step 2: Footer Upgrades**
- Add `columns` (array of arrays of links).
- Add `socialLinks` (checkbox to use SiteConfig defaults).
- Add `bottomText` (rich text for legal links).

---

### Task 3: Web - Theme Engine & Layout Injection

**Files:**
- Modify: `apps/web/src/layouts/Layout.astro`
- Modify: `apps/web/src/lib/payload.ts`

**Step 1: Fetch SiteConfig**
Create helper in `payload.ts` to fetch `SiteConfig` and use it in `Layout.astro` frontmatter.

**Step 2: Inject CSS Variables**
Inject a `<style is:global>` block:
```css
:root {
  --color-primary: ${config.theme.primary};
  --color-secondary: ${config.theme.secondary};
}
```

**Step 3: Tailwind 4 Config**
Ensure `global.css` maps these variables using `@theme`.

---

### Task 4: Full SEO Implementation

**Files:**
- Modify: `apps/web/src/layouts/Layout.astro`
- Create: `apps/web/src/components/SEO.astro`

**Step 1: Automated JSON-LD**
Refine `organizationJsonLd` and `websiteJsonLd` using `SiteConfig` data.

**Step 2: Meta Tag Perfection**
Implement fallback logic: `Page SEO > SiteConfig Default > Hardcoded Fallback`.

---

### Task 5: PageSpeed Index Optimization (Perf)

**Files:**
- Modify: `apps/web/astro.config.mjs`
- Modify: `apps/web/src/layouts/Layout.astro`

**Step 1: Font Loading**
Transition to local fonts or optimized preconnect/display-swap logic.

**Step 2: Critical CSS Verification**
Verify that `inlineStylesheets: 'always'` is correctly inlining Tailwind 4 output.

---

### Task 6: Header & Footer Component Refresh

**Files:**
- Modify: `apps/web/src/components/Header.astro`
- Modify: `apps/web/src/components/Footer.astro`

**Step 1: Render Logos & Dynamic Nav**
Implement logo rendering from `SiteConfig` using Astro's image optimization.
Render multi-column footer and enhanced header.

---

### Task 7: Vercel Deployment Configuration

**Files:**
- Create: `vercel.json` (Root)
- Create: `apps/web/vercel.json`
- Create: `apps/cms/vercel.json`

**Step 1: Monorepo Deployment Setup**
Configure Vercel to handle the two separate projects (Web & CMS) with proper build commands and output directories using Turborepo's remote caching.

