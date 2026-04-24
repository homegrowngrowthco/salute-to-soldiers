# Salute to Soldiers Foundation Website

Official website for the **Salute to Soldiers Foundation** — a veteran-focused nonprofit raising funds through an annual charity golf tournament to sponsor service dogs for disabled veterans via America's VetDogs.

**Live domain:** asalutetosoldiers.com

---

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** with custom brand colors
- **TypeScript**
- **Framer Motion** for animations
- **React Hook Form** for the contact form
- **Formspree** for contact form submissions (no backend required)
- **Donorbox** for donation processing (no backend required)
- **Deployed on Netlify** via GitHub CI/CD

---

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
# Build for production (run before deploying)
npm run build
```

---

## Folder Structure

```
Website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout — Navbar + Footer wrap all pages
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About / Our Story
│   ├── events/page.tsx     # Events & Tournaments
│   ├── donate/page.tsx     # Donate page with Donorbox embed
│   ├── gallery/page.tsx    # Photo gallery with lightbox
│   ├── sponsors/page.tsx   # Sponsors & partnership tiers
│   └── contact/page.tsx    # Contact form + info
├── components/             # Reusable UI components
│   ├── Navbar.tsx          # Sticky nav with mobile drawer
│   ├── Footer.tsx          # Site footer
│   ├── HeroSection.tsx     # Reusable hero (full-bleed or page banner)
│   ├── StatsBanner.tsx     # Animated stats counter bar
│   ├── MissionSection.tsx  # Two-column mission block (home)
│   ├── HowItWorks.tsx      # 3-card process section (home)
│   ├── DonationTiers.tsx   # 4-tier donation card grid
│   ├── EventCard.tsx       # Individual event card
│   ├── SponsorGrid.tsx     # Sponsor logo grid (with tier grouping)
│   ├── GalleryGrid.tsx     # Masonry photo grid with lightbox
│   └── ContactForm.tsx     # Contact form (Formspree)
├── public/
│   ├── logo.png            # ← DROP LOGO HERE
│   ├── hero-bg.jpg         # ← DROP HERO PHOTO HERE
│   ├── mission-photo.jpg   # ← DROP MISSION PHOTO HERE
│   ├── gallery/            # ← DROP EVENT PHOTOS HERE
│   ├── team/               # ← DROP HEADSHOTS HERE
│   ├── sponsors/           # ← DROP SPONSOR LOGOS HERE
│   └── sponsorship-package.pdf  # ← DROP PDF HERE
├── tailwind.config.ts      # Brand colors defined here
├── netlify.toml            # Netlify build config
├── TODO.md                 # Content swap checklist
└── README.md               # This file
```

---

## Swapping in Real Content

All placeholder content is clearly marked with `// TODO:` comments. See `TODO.md` for the full checklist. Key steps:

1. **Logo** — drop `logo.png` in `/public/` and uncomment the `<Image>` tags in `Navbar.tsx` and `Footer.tsx`
2. **Photos** — add photos to `/public/` and update the corresponding component files
3. **Sponsor logos** — add PNG files to `/public/sponsors/` and update `SponsorGrid.tsx`
4. **Event details** — update dates, locations, and amounts in `app/events/page.tsx`
5. **Board members** — update the `leadershipTeam` array in `app/about/page.tsx`

---

## Setting Up Formspree (Contact Form)

1. Go to [https://formspree.io](https://formspree.io) and create a free account
2. Click **New Form** and name it "Salute to Soldiers Contact"
3. Copy your **Form ID** (looks like `xyzabc12`)
4. Open `components/ContactForm.tsx` and replace `YOUR_FORM_ID` on line 25:
   ```ts
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```
5. Deploy — form submissions will land in your Formspree dashboard and get emailed to you

---

## Setting Up Donorbox (Donations)

1. Go to [https://donorbox.org](https://donorbox.org) and select **Nonprofit**
2. Create a campaign for the Salute to Soldiers Foundation
3. Connect your bank account or Stripe to receive funds
4. In your Donorbox dashboard, click **Embed** and copy the embed code
5. Open `app/donate/page.tsx` and replace the `#donorbox-placeholder` div with the embed code

Donorbox supports one-time and recurring donations, accepts credit cards, PayPal, and ACH, and charges 0% platform fees for nonprofits under $1,000/month.

**Alternative:** Use a [Stripe Payment Link](https://stripe.com/payments/payment-links) — create a product in Stripe, generate a payment link, and replace the Donorbox placeholder with a button that links to it.

---

## Deployment: GitHub → Netlify

### Step 1 — Push to GitHub

```bash
# From the Website/ directory
git init
git add .
git commit -m "Initial commit — Salute to Soldiers Foundation website"

# Create the repo and push (requires GitHub CLI — https://cli.github.com)
gh repo create salute-to-soldiers --public --source=. --remote=origin --push
```

Or create the repo manually at github.com, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/salute-to-soldiers.git
git branch -M main
git push -u origin main
```

### Step 2 — Connect to Netlify

1. Log into [https://netlify.com](https://netlify.com)
2. Click **Add new site → Import an existing project → GitHub**
3. Authorize GitHub and select the `salute-to-soldiers` repo
4. Netlify will auto-detect Next.js. Confirm these settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Click **Deploy site**

Netlify auto-deploys on every push to `main` from this point forward — same as copperline/homegrowngrowth/theautomationsguide.

### Step 3 — Verify the preview URL

Before touching the domain, confirm the site works on Netlify's preview URL:
`https://[your-site-name].netlify.app`

Test every page, the contact form (after adding your Formspree ID), and mobile layout.

---

## Domain Migration: Squarespace → Netlify

> **Read this before touching anything.** The Squarespace site is live. Changing DNS cuts over traffic immediately once it propagates. Do Step 3 last, only after the Netlify site is fully tested.

### Understanding what Squarespace controls

Squarespace has two separate products:

| Product | What it is | What to do |
|---|---|---|
| **Website plan** (Personal/Business/Commerce) | The Squarespace site builder — this is what you're replacing | Cancel *after* DNS cutover is confirmed live |
| **Domain registration** | `asalutetosoldiers.com` registered through Squarespace Domains | Keep paying for this (or transfer it out — see below) |

**Do not cancel the domain registration.** That's a separate $20/year charge and you need to keep it active. You're only canceling the website builder subscription.

---

### Option A: Change nameservers (recommended)

This hands full DNS control to Netlify. It's the cleanest approach and enables Netlify's automatic SSL, instant CDN, and branch deploy previews.

**In Netlify:**

1. Go to **Site settings → Domain management → Add a domain**
2. Enter `asalutetosoldiers.com` and click **Verify**
3. Netlify will show you **4 nameserver addresses**, something like:
   ```
   dns1.p04.nsone.net
   dns2.p04.nsone.net
   dns3.p04.nsone.net
   dns4.p04.nsone.net
   ```
   These are specific to your Netlify account — copy all four.

**In Squarespace:**

4. Log in → **Domains** (in the top navigation or Settings → Domains)
5. Click on `asalutetosoldiers.com`
6. Find **DNS Settings** or **Nameservers**
7. Switch from "Use Squarespace nameservers" to **"Use custom nameservers"**
8. Paste all 4 Netlify nameservers
9. Save

**Wait and verify:**

10. DNS propagation takes **24–48 hours** (often much faster). You can check progress at [https://dnschecker.org](https://dnschecker.org) — search for `asalutetosoldiers.com` with record type `NS` and watch for Netlify's nameservers to appear globally.
11. Once propagated, Netlify automatically provisions a free **Let's Encrypt SSL certificate** — no action needed.
12. Your site will be live at `https://asalutetosoldiers.com` ✓

---

### Option B: Keep Squarespace DNS, add records manually

Use this only if you can't change nameservers (e.g., Squarespace restricts it on your plan).

In Squarespace → Domains → DNS Settings → Custom Records, add:

| Type | Host | Value |
|---|---|---|
| `A` | `@` | `75.2.60.5` |
| `CNAME` | `www` | `[your-site-name].netlify.app` |

Then in Netlify → Domain management, add both `asalutetosoldiers.com` and `www.asalutetosoldiers.com`. SSL provisioning may require manual verification — Netlify will walk you through it.

> Option A is strongly preferred. With Option B, Netlify can't always auto-provision SSL for apex domains, and CDN performance is reduced.

---

### After DNS propagates — cancel Squarespace website plan

1. Log into Squarespace → **Settings → Billing & Account → Billing**
2. Find your **website subscription** (Personal/Business/etc.) and cancel it
3. **Leave the domain registration active** — that's a separate line item

If you want to move the domain registration away from Squarespace entirely (fully cutting the relationship):
- Transfer to **Cloudflare Registrar** (at-cost pricing, ~$10/year for .com, no markup) at [https://cloudflare.com](https://cloudflare.com) → Registrar → Transfer
- Or **Namecheap** (~$14/year for .com)
- Domain transfers require the domain to not be locked. In Squarespace: Domains → asalutetosoldiers.com → Unlock domain, then copy the **Auth/EPP code** and paste it into the receiving registrar

---

## Brand Colors

```
Navy Blue:  #0D2B4E  (primary)
Red:        #B8272E  (CTAs, accents)
White:      #FFFFFF
Light Gray: #F5F5F5
Dark Gray:  #333333  (body text)
```

Configured in `tailwind.config.ts` — use `bg-navy`, `text-red`, etc.
