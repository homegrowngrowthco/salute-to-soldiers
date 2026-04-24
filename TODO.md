# TODO — Salute to Soldiers Foundation Website

---

## Deployment Checklist (do these in order)

- [ ] **1. Push to GitHub** — `git init && git add . && git commit -m "Initial commit" && gh repo create salute-to-soldiers --public --source=. --push`
- [ ] **2. Connect to Netlify** — New site from Git → GitHub → select repo → confirm build command `npm run build`, publish dir `.next`
- [ ] **3. Test preview URL** — Verify all 8 pages work at `https://[site-name].netlify.app` before touching DNS
- [ ] **4. Add custom domain in Netlify** — Site settings → Domain management → Add domain → `asalutetosoldiers.com` → copy the 4 nameservers Netlify provides
- [ ] **5. Change nameservers at Squarespace** — Domains → `asalutetosoldiers.com` → DNS Settings → Use custom nameservers → paste the 4 Netlify NS records
- [ ] **6. Wait for DNS propagation** — 24–48 hours. Check at https://dnschecker.org (type: NS, host: asalutetosoldiers.com). Netlify auto-provisions SSL once done.
- [ ] **7. Cancel Squarespace website plan** — Settings → Billing → cancel the website subscription. **Do NOT cancel domain registration** (keep it active or transfer it — see README).

> Full instructions for each step are in `README.md → Deployment` and `README.md → Domain Migration`.

---

## Required Before Launch (Content)

### Logo
- [ ] Add your logo file to `/public/logo.png`
- [ ] In `components/Navbar.tsx` — replace the `<div>` placeholder with `<Image src="/logo.png" alt="Salute to Soldiers Foundation" width={48} height={48} />`
- [ ] In `components/Footer.tsx` — same as above

### Contact & Social Media
- [ ] `components/Footer.tsx` — replace Facebook/Instagram `href="#"` with real URLs
- [ ] `app/contact/page.tsx` — replace `href="#"` social links with real URLs
- [ ] Confirm email address (`info@asalutetosoldiers.com`) in both Footer and Contact page

### Contact Form (Formspree)
- [ ] Sign up at https://formspree.io (free plan)
- [ ] Create a new form, copy the Form ID
- [ ] `components/ContactForm.tsx` line 25 — replace `YOUR_FORM_ID` with your real Formspree form ID

### Donation Widget (Donorbox)
- [ ] Sign up at https://donorbox.org (select "Nonprofit")
- [ ] Create a campaign for Salute to Soldiers Foundation
- [ ] From your Donorbox dashboard → Embed Code, copy the embed
- [ ] `app/donate/page.tsx` — replace `#donorbox-placeholder` div with the Donorbox embed code

### Events
- [ ] `app/events/page.tsx` — update 2026 tournament date, location, and description
- [ ] `app/events/page.tsx` — update past event locations and amounts raised

### About / Leadership
- [ ] `app/about/page.tsx` — replace `leadershipTeam` array with real board member names and titles
- [ ] Add headshot photos to `/public/team/` and update the `<Image>` tags in the leadership grid

### Sponsors
- [ ] `components/SponsorGrid.tsx` — replace placeholder sponsor names with real sponsor names
- [ ] Add real sponsor logo files to `/public/sponsors/`
- [ ] Replace placeholder `<div>` boxes with `<Image>` tags pointing to real logos
- [ ] Add the sponsorship package PDF to `/public/sponsorship-package.pdf`
- [ ] `app/sponsors/page.tsx` — update sponsorship pricing if desired (currently "Call for pricing")

### Gallery
- [ ] Add real event photos to `/public/gallery/` (named `photo-1.jpg`, `photo-2.jpg`, etc.)
- [ ] `components/GalleryGrid.tsx` — update the `placeholderSlides` array with real paths and captions

### Photos
- [ ] Add hero background photo to `/public/hero-bg.jpg`, then uncomment the `<Image>` block in `components/HeroSection.tsx`
- [ ] Add mission section photo to `/public/mission-photo.jpg` and update `components/MissionSection.tsx`
- [ ] Add VetDogs partnership photo to `/public/vetdogs-partnership.jpg` and update `app/about/page.tsx`
- [ ] Add past event photos to `/public/events/` and update `components/EventCard.tsx`

---

## Nice-to-Have (Post-Launch)

- [ ] Google Analytics — add GA4 tag to `app/layout.tsx`
- [ ] Facebook Pixel — add to `app/layout.tsx` if running FB ads
- [ ] OG Image — add `/public/og-image.jpg` (1200×630) and update metadata in `app/layout.tsx`
- [ ] Google Maps embed for event venue in `app/contact/page.tsx`
- [ ] Phone number in footer and contact page if applicable
- [ ] Blog / News section if desired
- [ ] 2026 event registration form (Formspree or Google Form embed)
- [ ] Animate the timeline in `app/about/page.tsx` with Framer Motion
- [ ] Transfer domain registration from Squarespace to Cloudflare Registrar (free, at-cost pricing) for full independence
