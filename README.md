# Nigeria Journal of Pure and Applied Physics (NJPAP)

Official public website for the **Nigeria Journal of Pure and Applied Physics (NJPAP)**, a peer-reviewed, Open Access quarterly journal hosted by the **Department of Physics, The Federal University of Technology, Akure (FUTA)**.

- **Live Preview:** https://njpap.vercel.app/
- **Official Domain (target):** `www.njpap.futa.edu.ng`
- **Repository:** https://github.com/Demilade01/njpap

---

## Table of Contents

1. [Project Status & Scope](#project-status--scope)
2. [Tech Stack & Key Conventions](#tech-stack--key-conventions)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [How to Update Content & Assets](#how-to-update-content--assets)
6. [Design System & UI Components](#design-system--ui-components)
7. [SEO, Metadata & Social Previews](#seo-metadata--social-previews)
8. [Deployment & Branching](#deployment--branching)
9. [Phase 2 Roadmap (Submission Portal & Peer Review)](#phase-2-roadmap-submission-portal--peer-review)

---

## Project Status & Scope

- **Phase 1 (Complete):** Static, responsive public website containing all journal information, Call for Papers, 21 Research Areas, detailed Author Guidelines, 15% Plagiarism Policy, Open Access Publishing Model, Publication Fees, Editorial Board (with placeholders for TBA members), Contact details, and Google Form submission + QR code.
- **Phase 2 (Planned / Scoped):** Full-stack Manuscript Submission Portal (author authentication, multi-author & multi-file/LaTeX `.zip` uploads, editorial inbox) and Peer-Review / Lecturer Assignment dashboard. See [Phase 2 Roadmap](#phase-2-roadmap-submission-portal--peer-review).

---

## Tech Stack & Key Conventions

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Next.js 16.4** (App Router, Turbopack) | `cacheComponents: true` and `partialPrefetching: true` enabled in `next.config.ts` |
| UI Runtime | **React 19** + **TypeScript 5** | Strict mode enabled |
| Styling | **Tailwind CSS v4** (`@tailwindcss/turbopack`) | Theme tokens defined in `app/globals.css` |
| UI Primitives | **shadcn/ui** (`base-nova` style) + **`@base-ui/react`** | **Important:** Uses Base UI, not Radix UI (see below) |
| Class Merging | **`cn`** (`lib/utils.ts`) | Drop-in compiled replacement for `clsx` + `tailwind-merge` |
| Icons | **`lucide-react`** | Import with `Icon` suffix (e.g. `MailIcon`, `AtomIcon`) |
| Fonts | `next/font/google` (`Geist`, `Geist_Mono`, `Oswald`) | `Oswald` is used for uppercase display headings (`--font-display`) |
| Hosting | **Vercel** | All Phase 1 routes prerender as static content |

### Important Gotchas for New Developers

1. **Base UI, not Radix UI:** `components.json` uses `"style": "base-nova"` backed by `@base-ui/react`. Base UI uses the `render` prop (and `nativeButton={false}` when rendering a link inside a button-like primitive) instead of Radix's `asChild`. See `components/site-nav.tsx` for an example.
2. **Next.js 16 Cache Components (`usePathname`):** Because `cacheComponents: true` is enabled, Client Components calling `usePathname()` inside layouts should be wrapped in `<Suspense>` (already done in `components/site-header.tsx`) so future dynamic routes do not fail prerendering.
3. **Next.js 16 `<Image>` props:** `priority` is deprecated in Next.js 16; use `loading="eager"` and `fetchPriority="high"` (or `preload`) instead.
4. **Turbopack Root Pinning:** `next.config.ts` sets `turbopack.root = __dirname` to prevent Next.js from picking up stray lockfiles outside the repo.
5. **Next.js 16 Bundled Docs:** Version-matched Next.js 16 documentation is available locally in `node_modules/next/dist/docs/`.

---

## Getting Started

### Prerequisites

- **Node.js 20 LTS** or newer
- **npm** (bundled with Node.js)
- **Git**

### Local Setup

```bash
git clone https://github.com/Demilade01/njpap.git
cd njpap
git checkout dev
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

```bash
npm run dev    # Start local dev server (Turbopack)
npm run lint   # Run ESLint (eslint-config-next + TypeScript rules)
npm run build  # Production build + TypeScript typecheck
npm run start  # Serve production build locally
```

> **Tip:** If a local build ever fails with a Turbopack `next/font/google` cache error after switching branches or restarting weeks later, delete `.next` and run `npm run build` again.

---

## Project Structure

```text
njpap/
├── app/
│   ├── layout.tsx                 # Root layout, fonts, global SEO/OG/Twitter metadata
│   ├── globals.css                # Tailwind v4 imports, NJPAP brand tokens, utilities
│   ├── page.tsx                   # Home page
│   ├── about/page.tsx             # About, Aims & Scope, Open Access, Plagiarism Ethics
│   ├── research-areas/page.tsx    # All 21 physics research areas + article types
│   ├── call-for-papers/page.tsx   # 3-step submission guide + QR code & Google Form CTA
│   ├── author-guidelines/page.tsx # Plagiarism & Open Access cards, 7 guideline sections, downloads
│   ├── publication-fees/page.tsx  # Nigerian (₦50,000) & International (US$100) APCs
│   ├── editorial-board/page.tsx   # Editor-in-Chief spotlight + board members grid
│   ├── contact/page.tsx           # Editorial office address, mailto:, tel:, website
│   ├── not-found.tsx              # Custom 404 page
│   ├── sitemap.ts                 # Dynamic /sitemap.xml generated from navLinks
│   └── robots.ts                  # /robots.txt
├── components/
│   ├── ui/                        # shadcn/ui primitives (badge, button, card, separator, sheet)
│   ├── journal-blocks.tsx         # ResearchAreaGrid, SubmitButton, SubmitPanel, FeeCards, CtaBanner
│   ├── logo.tsx                   # Brand mark (/icon.png) + NJPAP wordmark
│   ├── page-header.tsx            # PageHeader, SectionHeading, Container
│   ├── site-header.tsx            # Top FUTA bar + sticky main header
│   ├── site-nav.tsx               # DesktopNav + MobileNav (Sheet drawer)
│   └── site-footer.tsx            # Global footer with quick links & editorial office
├── content/
│   └── site.ts                    # SINGLE SOURCE OF TRUTH for all journal text & config
├── lib/
│   └── utils.ts                   # Re-exports `cn`
├── public/
│   ├── icon.png                   # Transparent NJPAP globe/robotic-hand logo & favicon
│   ├── hero.png                   # Hero artwork (globe + physics equations)
│   ├── qr-submit.svg              # Vector QR code pointing to the Google Form
│   └── screenshot.png             # 1346x648 Open Graph / Twitter social preview image
├── components.json                # shadcn/ui configuration
├── next.config.ts                 # Next.js 16 + Turbopack configuration
└── package.json
```

---

## How to Update Content & Assets

Almost all site copy lives in **`content/site.ts`**. You can update fees, contact details, guidelines, research areas, or board members without touching page components.

### 1. Updating the Editorial Board
Edit `site.editorialBoard` in `content/site.ts`. Set `placeholder: false` and fill in `name` and `affiliation` as real members are confirmed:

```ts
{
  role: "Managing Editor",
  name: "Dr. A. B. Example",
  affiliation: "Department of Physics, FUTA",
  placeholder: false,
}
```

### 2. Enabling Author Guidelines PDF & Manuscript Template Downloads
1. Place the files in `public/downloads/` (e.g. `public/downloads/njpap-guidelines.pdf` and `public/downloads/njpap-template.docx`).
2. Update `site.downloads` in `content/site.ts`:

```ts
downloads: {
  guidelines: "/downloads/njpap-guidelines.pdf",
  template: "/downloads/njpap-template.docx",
}
```

The buttons on `/author-guidelines` will automatically switch from **"File upload pending / Request by email"** to active **Download** buttons.

### 3. Updating the Submission URL & QR Code
1. Change `site.submissionUrl` in `content/site.ts`.
2. Regenerate `public/qr-submit.svg` (the `qrcode` package is already in `devDependencies`):

```bash
node -e "require('qrcode').toString('https://YOUR_NEW_URL',{type:'svg',margin:1,errorCorrectionLevel:'M',color:{dark:'#1e2a78',light:'#ffffff'}},(e,s)=>{if(e)throw e;require('fs').writeFileSync('public/qr-submit.svg',s);})"
```

### 4. Adding New Research Areas
Add the area name to `site.researchAreas` in `content/site.ts`. Optionally map a custom Lucide icon in `areaIcons` inside `components/journal-blocks.tsx` (unmapped areas fall back to `AtomIcon`).

---

## Design System & UI Components

Brand colours are matched to the official NJPAP Call for Papers flyer and defined as CSS variables in `app/globals.css`:

- `--navy` (`oklch(0.32 0.13 268)`) — Primary headings, header/footer bars, accents (`bg-navy`, `text-navy`).
- `--primary` (`oklch(0.53 0.2 259)`) — Bright blue buttons, links, highlights (`bg-primary`, `text-primary`).
- `--brand-soft` (`oklch(0.965 0.02 255)`) — Subtle blue-tinted panels (`bg-brand-soft`).
- `.bg-grid` — Subtle physics/graph-paper grid utility used behind hero and page header bands.

### Adding More shadcn/ui Components

```bash
npx shadcn@latest add <component-name>
```
*(On Windows PowerShell with restricted script execution, use `npx.cmd shadcn@latest add <component-name>`.)*

---

## SEO, Metadata & Social Previews

Configured in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts`:
- `metadataBase` is driven by `site.url` in `content/site.ts` (currently `https://njpap.vercel.app`).
- **Favicon / App Icon:** `public/icon.png` (transparent PNG).
- **Open Graph & Twitter Card:** `public/screenshot.png` (`1346x648`).
- **When moving to the official domain (`https://www.njpap.futa.edu.ng`):**
  1. Update `site.url` in `content/site.ts`.
  2. Attach the custom domain in Vercel and add the DNS records through FUTA ICT.
  3. Refresh `public/screenshot.png` if the homepage design changes.

---

## Deployment & Branching

- Active development happens on the **`dev`** branch (`origin/dev`).
- Merge **`dev` → `main`** when cutting a stable release.
- Pushing to the connected branch triggers an automatic Vercel build and deployment.
- No environment variables are required for Phase 1.

---

## Phase 2 Roadmap (Submission Portal & Peer Review)

The client has scoped a paid Phase 2 upgrade that converts the site from a static brochure into a full-stack Journal Management System. The codebase is structured so Phase 2 can be added directly inside this Next.js app (e.g. under `app/submit/`, `app/dashboard/`, `app/admin/`, and `app/api/`).

### Phase 2A — Author Submission Portal
Requested requirements:
- **Authentication:** Author sign-up, login, email verification, and password reset.
- **Structured Manuscript Submission Form:**
  - Full names and institutional affiliations of **all authors** (not only the corresponding author).
  - Manuscript category selection (`Original Research`, `Review Article`, `Short Communication`, `Technical Note`).
  - Dedicated **Abstract** input pane.
  - Separate file upload panes for:
    - **LaTeX documents** in `.zip` format
    - **Main manuscript file** (`.docx` / `.pdf`)
    - **Tables** (uploaded separately)
    - **Figures** (uploaded separately)
- **Editorial Admin Inbox:** Authenticated view for editors to inspect submissions, download all uploaded files, and update status.
- **Transactional Emails:** Automated confirmation email to authors and alert email to the editorial office.

### Phase 2B — Full Peer-Review & Lecturer Assignment Workflow
Previously discussed architecture:
- **User Roles:**
  1. **Editor-in-Chief / Admin:** Full control, approves lecturer accounts, manages all manuscripts, makes final publication decisions.
  2. **Associate / Section Editors:** Assigned to specific research areas; can assign reviewers and recommend decisions.
  3. **Reviewers (Lecturers):** Can be from FUTA or external universities; **self-register → approved by Admin**; tagged with their physics research areas so editors can filter reviewers by specialty.
- **Workflow:** Submission received → Editorial screening (including 15% plagiarism check) → Assign to reviewer(s) → Reviewer accepts/declines, downloads manuscript, submits recommendation (`Accept`, `Minor Revision`, `Major Revision`, `Reject`) → Editor makes final decision → Author notified automatically.
- **Optional Add-on (Separate Scope/Cost):** Automated plagiarism checking via a third-party API (e.g. Copyleaks / iThenticate) — requires a recurring third-party subscription.

### Recommended Phase 2 Stack Additions
- **Database & Auth:** Supabase (PostgreSQL + Auth + Row-Level Security) or Prisma + Neon + Auth.js/Better Auth.
- **File Storage:** Cloudflare R2, AWS S3, or Supabase Storage (for large `.zip` LaTeX packages, figures, and PDFs).
- **Email:** Resend (for verification, submission receipts, reviewer invites, and decision emails).
- **Validation:** `zod` + `react-hook-form`.
