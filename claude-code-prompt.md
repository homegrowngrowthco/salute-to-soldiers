# Claude Code Prompt: Salute to Soldiers Foundation Website

## Project Overview

Build and deploy a full production website for the **Salute to Soldiers Foundation** — a veteran-focused nonprofit that raises money through an annual charity golf tournament to sponsor service dogs (via America's VetDogs) for disabled veterans, active-duty service members, and first responders. Since 2018 they've raised $100,000+ and sponsored 14 service dogs.

**Live domain:** asalutetosoldiers.com  
**Design reference:** feedthekidsgolf.com (layout/structure inspiration only — NOT the color scheme)  
**Deployment pipeline:** GitHub (new repo) → Netlify (auto-deploy on push to main)

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Netlify via GitHub CI/CD
- **Animations:** Framer Motion (subtle entrance animations)
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Email (Contact form):** Resend (free tier) or Formspree as fallback

---

## Brand Colors

Extract these exactly from the Salute to Soldiers Foundation logo:

```
Navy Blue (primary):   #0D2B4E   (dark navy — dominant brand color)
Red (accent):          #B8272E   (flag red — CTAs, highlights)
White:                 #FFFFFF   (backgrounds, text on dark)
Light Gray:            #F5F5F5   (section backgrounds)
Dark Gray:             #333333   (body text)
```

Configure in `tailwind.config.ts`:
```ts
colors: {
  navy: { DEFAULT: '#0D2B4E', light: '#1B3F6E', dark: '#091E38' },
  red:  { DEFAULT: '#B8272E', light: '#D13038', dark: '#8E1E24' },
}
```

---

## Site Structure & Pages

### 1. Shared Components

**Navbar**
- Logo (SVG or PNG — use `/public/logo.png`) left-aligned
- Nav links: Home, About, Events, Gallery, Sponsors, Contact
- "Donate" button (red, filled) right-aligned — always visible
- Sticky on scroll with a white/navy shadow transition
- Mobile: hamburger menu with slide-down drawer
- Active link state with navy underline

**Footer**
- Dark navy background, white text
- Logo + tagline: *"Honoring those who served. Changing lives one dog at a time."*
- Quick links column
- Contact info column (email, social links)
- 501(c)(3) disclaimer text
- Copyright line

---

### 2. Home Page (`/`)

Model the layout structure after feedthekidsgolf.com but use the Salute to Soldiers brand. Sections in order:

**Hero Section**
- Full-bleed, edge-to-edge background (dark navy overlay at ~70% opacity over a hero image placeholder — use a solid navy gradient as placeholder since real photos will be swapped in)
- Centered content:
  - Small eyebrow text: `SALUTE TO SOLDIERS FOUNDATION`
  - H1: `Honoring Those Who Served`
  - Subheadline: `Every year, we rally around our veterans — raising funds to provide life-changing service dogs to those who've sacrificed everything for our country.`
  - Two CTA buttons: `Donate Now` (red, filled) + `Learn More` (white, outlined)
- Subtle fade-in animation on load

**Impact Stats Bar**
- Full-width navy background band
- 3–4 stats displayed in a row with large numbers and labels:
  - `$100,000+` — Raised Since 2018
  - `14` — Service Dogs Sponsored
  - `6+` — Annual Events Held
  - `100%` — Goes to America's VetDogs
- Animate numbers counting up on scroll (use a simple counter hook)

**Mission Section**
- Two-column layout (text left, image placeholder right)
- H2: `Our Mission`
- Body copy: *"Since 2018, the Salute to Soldiers Foundation has hosted an annual golf tournament fundraiser dedicated to supporting America's VetDogs — a nonprofit that provides highly trained service dogs at no cost to disabled veterans, active-duty service members, and first responders. These remarkable animals assist with mobility, alert to danger, and provide critical support to those living with PTSD."*
- CTA link: `Read Our Story →`

**How It Works Section**
- Light gray background
- 3-column card layout with icons:
  1. **We Raise Funds** — Annual golf tournament brings together sponsors, donors, and supporters.
  2. **VetDogs Trains the Dogs** — America's VetDogs uses donations to train and certify service dogs.
  3. **Veterans Receive Dogs** — Qualifying veterans, service members, and first responders receive dogs at no cost.

**Upcoming Event CTA Banner**
- Navy background, white + red text
- Teaser for the next golf tournament (use placeholder date: `Fall 2026`)
- `View Event Details` button (red)

**Sponsor Logos Strip**
- White background, headline: `Thank You to Our Sponsors`
- Horizontal logo grid — use placeholder boxes labeled `[Sponsor Logo]` for now
- Note in code: `// TODO: Replace placeholder divs with real <Image> tags for each sponsor`

**Final Donation CTA**
- Red background section
- H2: `Make a Difference Today`
- Body: *"Your gift funds the training of a service dog that will change a veteran's life forever."*
- `Donate Now` button (white, filled)

---

### 3. About Page (`/about`)

**Hero:** Navy banner with page title `Our Story`

**Sections:**
- **The Foundation** — Full paragraph about the history (2018 founding, golf tournament format, America's VetDogs partnership)
- **America's VetDogs Partnership** — Explain the partnership, link to vetdogs.org
- **Impact Timeline** — Year-by-year vertical timeline (2018–present) with placeholders for event highlights
- **Leadership Team** — 2-column card grid with headshot placeholder, name, and title for each board member (use placeholder structure; note to swap real data)
- **Our Values** — 3 value cards: Honor, Service, Impact

---

### 4. Events Page (`/events`)

**Layout:**
- Hero banner: `Events & Tournaments`
- **Featured Upcoming Event card** (prominent, full-width-ish):
  - Event name: `Annual Salute to Soldiers Golf Tournament`
  - Date: `TBD — Fall 2026`
  - Location: placeholder
  - Description placeholder
  - Two buttons: `Register to Play` (red) + `Become a Sponsor` (navy outlined)
- **Past Events grid** — Card grid with 3 placeholder past event cards, each with: year, event name, amount raised placeholder, photo placeholder
- Note in code comments: `// TODO: Replace with dynamic data from CMS or JSON file`

---

### 5. Donate Page (`/donate`)

**Layout:**
- Navy hero: `Support Our Mission`
- Copy explaining impact of donations (e.g., a $5,000 gift helps fund one service dog)
- **Donation Tiers** — 4 cards:
  - $25 — Friend of the Foundation
  - $100 — Supporter
  - $500 — Patriot
  - $5,000 — Service Dog Sponsor (featured/highlighted)
- **Donation Integration:** Embed a **Donorbox** iframe widget (nonprofit-friendly, free to set up at donorbox.org). Use a clearly labeled placeholder div:
  ```html
  <!-- DONORBOX EMBED: Replace src with your Donorbox campaign URL -->
  <!-- Sign up at donorbox.org, create a campaign, and paste the embed code here -->
  <div id="donorbox-placeholder" style="...">
    [Donorbox Widget Will Appear Here]
  </div>
  ```
- Note: Donorbox is recommended because it's free for nonprofits, supports recurring donations, and embeds in 5 minutes. Alternatively, a Stripe Payment Link can be used — just replace the embed with a button linking to the Stripe-hosted checkout URL.

---

### 6. Gallery Page (`/gallery`)

- Masonry or grid layout (3 columns desktop, 2 tablet, 1 mobile)
- 9 placeholder image slots with navy background + caption area
- Lightbox on click (use `yet-another-react-lightbox` package)
- Note in code: `// TODO: Add real event photos to /public/gallery/`

---

### 7. Sponsors Page (`/sponsors`)

- **Headline:** `Our Partners & Sponsors`
- **Tier sections:** Presenting Sponsor → Gold → Silver → Community Partners
- Logo grid per tier (placeholder boxes per tier with labeled sizes)
- **Become a Sponsor CTA section** at bottom:
  - Brief pitch for sponsorship benefits
  - `Download Sponsorship Package` button (placeholder PDF link)
  - `Contact Us to Sponsor` button linking to `/contact`

---

### 8. Contact Page (`/contact`)

- Two-column layout:
  - **Left:** Contact info card — email placeholder, social media links (Facebook, Instagram), note about the best way to reach them
  - **Right:** Contact form with fields: Name, Email, Phone (optional), Subject (dropdown: General Inquiry / Sponsorship / Volunteer / Media), Message, Submit button
- Form submits via **Formspree** (free, no backend needed):
  ```
  action="https://formspree.io/f/YOUR_FORM_ID"
  ```
  - Note in code: `// TODO: Replace YOUR_FORM_ID with your Formspree form ID from formspree.io`
- Success state: Show a thank-you message after submission

---

## Design System Details

**Typography:**
- Font: `Inter` (Google Fonts) — clean, modern, readable
- H1: `text-5xl font-bold` (navy or white depending on background)
- H2: `text-3xl font-bold`
- Body: `text-base text-gray-700 leading-relaxed`

**Buttons:**
- Primary (red): `bg-red text-white px-6 py-3 rounded-md font-semibold hover:bg-red-dark transition`
- Secondary (navy outline): `border-2 border-navy text-navy px-6 py-3 rounded-md font-semibold hover:bg-navy hover:text-white transition`
- Ghost (white outline, for dark backgrounds): `border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-navy transition`

**Cards:**
- White background, subtle shadow (`shadow-md`), rounded corners (`rounded-xl`), hover lift effect

**Spacing:** Use generous vertical padding between sections (`py-20` or `py-24`)

---

## Netlify Deployment Setup

Create the following files:

**`netlify.toml`** (in project root):
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

**`.github/workflows/deploy.yml`** — NOT needed if using Netlify's native GitHub integration. Instead, in the README include instructions:
1. Push repo to GitHub
2. Log into Netlify → "New site from Git" → connect repo → set build command `npm run build` and publish dir `.next`
3. Netlify auto-deploys on every push to `main`

---

## README Instructions

Generate a `README.md` that includes:
- Project overview
- Local dev setup (`npm install && npm run dev`)
- How to swap in real content (photos, copy, sponsor logos)
- How to set up Donorbox embed (link to their docs)
- How to set up Formspree contact form
- How to connect the GitHub repo to Netlify
- Folder structure explanation

---

## Placeholder & TODO Strategy

Every piece of placeholder content should be clearly marked so the brother can swap it in without developer help:

- Images: Use solid navy (`bg-navy`) divs with alt text describing what photo goes there
- Text: Wrap placeholders in `{/* TODO: */}` comments
- Sponsor logos: `[Sponsor Logo Placeholder]` divs clearly sized
- All TODOs should also be listed in a `TODO.md` file in the project root

---

## Accessibility & SEO

- All images must have descriptive `alt` text
- Semantic HTML throughout (`<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`)
- `<title>` and `<meta description>` for each page via Next.js `metadata` export
- Focus states visible on all interactive elements
- Color contrast meets WCAG AA on all text

---

## File Structure

```
salute-to-soldiers/
├── app/
│   ├── layout.tsx          (root layout with Navbar + Footer)
│   ├── page.tsx            (Home)
│   ├── about/page.tsx
│   ├── events/page.tsx
│   ├── donate/page.tsx
│   ├── gallery/page.tsx
│   ├── sponsors/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── StatsBanner.tsx
│   ├── DonationTiers.tsx
│   ├── EventCard.tsx
│   ├── SponsorGrid.tsx
│   └── ContactForm.tsx
├── public/
│   ├── logo.png            (← DROP LOGO HERE)
│   └── gallery/            (← DROP EVENT PHOTOS HERE)
├── tailwind.config.ts
├── netlify.toml
├── TODO.md
└── README.md
```

---

## Final Notes for Claude Code

- Prioritize visual impact and mobile responsiveness — this site will be shown to potential sponsors and donors on phones at events
- The tone should be dignified, patriotic, and warm — NOT over-the-top flashy
- Every page should have a persistent "Donate" CTA — either in the navbar, a section, or a sticky footer bar
- Do NOT use stock photo URLs — use styled placeholder divs for all images
- Generate all files end-to-end; do not leave incomplete implementations
- After scaffolding, run `npm run build` to confirm there are no TypeScript or build errors before finishing
