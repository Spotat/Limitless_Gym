# Autonomous Business Website Generator & Adaptive UI Design System

> **Purpose:** Authoritative implementation blueprint for AI agents generating bespoke, localized, multi-page websites from a **Google Business Profile (GBP) URL or Business Name**. This specification combines automated business discovery, dynamic palette generation (preserving semantic token naming while creating unique brand colors per client), adaptive typography pairing (mixing curated DaFont display typefaces with Google Fonts), and high-converting structural patterns inspired by **Tonka Fitness**, **Just Train HQ**, **GRIT Miami**, and our athletic CSS component architecture.

---

## 1. Autonomous Business Discovery & Extraction Protocol

When given **only** a Business Name (e.g., `"BurnOut Fitness Nairobi"`) or a Google Business Profile / Google Maps URL, execute this research pipeline **before** writing any code:

### Step 1: Web & GBP Research Execution
1. Search the web for:
   - `"<Business Name>" "<City/Location>"`
   - `"<Business Name>" Google reviews hours location phone`
   - `"<Business Name>" Instagram OR Facebook OR WhatsApp OR website`
   - `"<Business Name>" services OR pricing OR classes OR membership`
2. Extract all verified business facts into the structured schema below.

### Step 2: Structured Business Data Schema
```json
{
  "brand": {
    "name": "Exact Business Name",
    "short_logo_part_1": "Primary Word (white/ink)",
    "short_logo_part_2": "Accent Word (--color-accent)",
    "tagline": "Bold, identity-driven hero headline",
    "industry_category": "e.g., CrossFit & HYROX Club / Strength & Conditioning Gym",
    "city_region": "e.g., Parklands, Nairobi, Kenya",
    "currency_code": "e.g., KES"
  },
  "contact_and_location": {
    "full_address": "Building, Floor, Street, Neighborhood, City",
    "landmark_directions": "Highway/road access, nearby landmarks, parking, transit",
    "map_coordinates": { "lat": "-1.2615", "lng": "36.8195" },
    "google_maps_url": "Verified Google Maps URL",
    "phone_display": "+254 7XX XXX XXX",
    "whatsapp_number_clean": "2547XXXXXXXX",
    "email_primary": "info@domain.co.ke",
    "email_secondary": "corporate@domain.co.ke"
  },
  "operating_hours": [
    { "days": "Monday - Friday", "hours": "6:00 AM - 10:00 PM" },
    { "days": "Saturday & Sunday", "hours": "7:00 AM - 9:00 PM" }
  ],
  "core_offerings": [
    {
      "badge": "DURATION / LEVEL / FORMAT",
      "title": "Program or Service Name",
      "description": "2-sentence outcome-focused summary",
      "schedule_or_meta": "Days/Time Slot",
      "cta_label": "Book Intro / Join Class"
    }
  ],
  "pricing_tiers": [
    {
      "name": "PLAN NAME",
      "currency": "KES",
      "amount": "4,500",
      "period": "/ month",
      "description": "Ideal member profile",
      "featured": false,
      "features": [
        { "text": "Included benefit", "included": true },
        { "text": "Excluded benefit", "included": false }
      ],
      "cta_label": "Select Plan"
    }
  ],
  "proof_numbers": [
    { "stat": "100+", "label": "Active members & athletes" },
    { "stat": "24/7", "label": "Open-gym floor access" },
    { "stat": "4.9★", "label": "Verified Google rating" }
  ],
  "team_or_specialists": [
    {
      "name": "Coach / Specialist Name",
      "role": "Credentials & Specialty",
      "socials": { "instagram": "#", "linkedin": "#" }
    }
  ],
  "social_proof_and_reviews": {
    "rating": "4.9",
    "review_count": "120+",
    "highlight_themes": ["Real review themes used for the 3-Step Onboarding, Why Us Pillars, and FAQs"],
    "instagram_handle": "@businesshandle"
  }
}
```

### Step 3: Missing Data & Localization Guardrails
- **Zero fabricated facts:** Never invent fake street addresses, phone numbers, or ratings. If specific staff names are unavailable publicly, replace individual portrait cards with a `"Coaching & Specialist Team"` section backed by verified GBP review highlights.
- **Localize naturally:** Match the target business's exact geography (e.g., for Nairobi/Kenya: use `KES`, M-Pesa Lipa na M-Pesa / Paybill details, local landmarks/roads, and EAT time zones).

---

## 2. Dynamic Color Tokenization & Chrome Accessibility Standards

### Rule 1: Preserve Token Naming, Generate Unique Brand Palettes
Do **not** copy-paste the exact hex values from the reference `root.css` (`#101412`, `#ef524a`, etc.) across different client websites—every generated website must look visually distinct and tailored to the target business's brand identity (e.g., tactical charcoal + electric amber, deep slate navy + lime/volt, obsidian + emerald, warm espresso + terracotta, or clean chalk-white + cobalt).

However, you **must preserve the exact CSS custom property naming convention** in `static/styles/root.css` so all stylesheets, theme toggles (`theme.js`), and component contracts work seamlessly without refactoring:

```css
/* TEMPLATE CONTRACT — Replace hex values per client brand while keeping exact variable names */
:root {
    color-scheme: dark;
    --color-ink: /* Darkest neutral ink */;
    --color-muted: /* Muted secondary label color (must pass WCAG AA on dark surfaces) */;
    --color-paper: /* Soft off-white body copy color */;
    --color-white: /* High-contrast primary text color on dark surfaces */;
    --color-line: /* Subtle divider border color */;
    --color-forest: /* Rich secondary accent surface for featured cards/banners */;
    --color-section-qualities: /* Alternating dark surface 1 */;
    --color-section-about: /* Raised card & input surface */;
    --color-section-banner: /* Deepest hero & footer foundation */;
    --color-section-programmes: /* Alternating dark surface 2 */;
    --color-section-timetable: /* Alternating dark surface 3 */;
    --color-accent: /* Primary brand CTA & highlight color */;
    --color-accent-hover: /* Darker/richer hover state for --color-accent */;
    --ease-out: cubic-bezier(0.2, 0.75, 0.25, 1);
}

:root[data-theme="light"] {
    color-scheme: light;
    --color-ink: /* Deep dark charcoal/ink for primary text */;
    --color-muted: /* Accessible dark slate/gray for secondary text */;
    --color-paper: /* Dark readable body text color */;
    --color-white: /* Dark primary heading/text color (inverted role in light mode) */;
    --color-line: /* Crisp light-mode border color */;
    --color-forest: /* Tinted light accent surface for featured cards/banners */;
    --color-section-qualities: /* Soft off-white surface 1 */;
    --color-section-about: /* Pure white (#ffffff) raised card surface */;
    --color-section-banner: /* Tinted light hero/footer foundation */;
    --color-section-programmes: /* Soft off-white surface 2 */;
    --color-section-timetable: /* Soft off-white surface 3 */;
    --color-accent: /* Deepened brand accent color that passes contrast on white */;
    --color-accent-hover: /* Darker hover state for light-mode --color-accent */;
}
```

### Rule 2: Mandatory Chrome DevTools & WCAG Accessibility Compliance
Every generated page **must satisfy Chrome Lighthouse / DevTools Accessibility contrast and legibility standards** in **both** `data-theme="dark"` and `data-theme="light"`:
1. **WCAG AA Minimum Contrast Ratios:**
   - Normal body copy (`< 18pt` / `< 24px`) **must achieve at least `4.5:1`** contrast against its background surface (`--color-paper` and `--color-white` against `--color-section-*` and `--color-forest`).
   - Large headings (`>= 18pt` or `>= 14pt bold`) and UI borders/icons **must achieve at least `3.0:1`** contrast.
   - Button text on `--color-accent` **must** use `#ffffff` or `#101412` depending on which achieves `>= 4.5:1` contrast (never put white text on bright yellow/lime/cyan accents without dark text `#101412`).
2. **Hero & Media Overlay Legibility:**
   - Any text placed over background videos or photographs (`.video-overlay`, `.contact-hero`, `.trainer-overlay`) **must** sit over a dark scrim (`rgba(0, 0, 0, 0.65)` to `0.85`) so text remains `>= 4.5:1` readable even when light mode (`data-theme="light"`) is toggled on.
3. **Focus Visibility & Semantic Structure:**
   - Never remove `:focus-visible` outlines (`outline: 2px solid var(--color-accent); outline-offset: 2px;`).
   - Maintain sequential heading hierarchy (`h1` -> `h2` -> `h3`), explicit `<label for="...">` tags on all inputs, `alt` attributes on images, and `>= 44px × 44px` touch targets on interactive elements.

---

## 3. Adaptive Typography System (Rotating Display + Google Fonts)

To ensure each generated website has a distinct typographic voice rather than looking identical, **rotate font pairings per project** by combining **1 Display Heading Font** (from our curated DaFont Athletic Display list or Google Fonts equivalent) with **1 Highly Readable Google Fonts Body/UI Sans-Serif**.

### Curated Display Fonts Pool (Rotate Per Website)
Select **one** primary display typeface for `h1`, `h2`, hero titles, and numeric stats:
1. **Tall & Condensed Athletic Display (Punchy Headlines & Schedules):**
   - `Bebas Neue` *(Dharma Type / Google Fonts)* — Tall, all-caps letters ideal for high-impact gym headlines, schedules, and promo banners.
   - `Gobold` *(7NTypes)* — Bold, compact lettering for workout programs and banners.
2. **Heavy & Wide Geometric Display (Commanding Hero Statements):**
   - `Akira Expanded` *(Typologic)* — Wide, heavy letterforms for short titles and section headers.
   - `Heavitas` *(Graphite)* — Thick, heavy display characters that hold up over dark photography.
   - `The Bold Font` *(Sven Pels)* — Extra-heavy letterforms built for commanding attention.
   - `Stretch Pro` *(Jetsmax Studio)* — Stretched, eye-catching letterforms for bold accent titles.
3. **Sharp & Modern Sport Sans-Serifs (Contemporary Studios & Performance Clubs):**
   - `Lemon Milk` *(Marsnev)* — Sharp geometric sans-serif across multiple weights.
   - `Sportex Workout` *(Qr Design)* / `Sport Break` *(Namara Creative)* / `NCL Maxipower` *(Enxyclo Studio)* — Dynamic sport-inspired display typefaces.
   - `Cocogoose` *(Zetafonts)* / `Coolvetica` *(Typodermic Fonts)* / `Fitness` *(Vladimir Nikolic)* / `Creato Display` *(Lafontype)*.

### Google Fonts Body & Pairing Pool (Rotate Per Website)
Pair the chosen display heading font with **one** clean Google Fonts sans-serif for body copy, navigation, tables, and forms (`font-size: clamp(14px, calc(12.85px + 0.306vw), 16px)`, `line-height: 1.6`):
- **Pairing A (Industrial / CrossFit / HYROX):** Display: `Bebas Neue` or `Gobold` + Body: `Plus Jakarta Sans` or `DM Sans`
- **Pairing B (Modern Strength & Conditioning):** Display: `Lemon Milk` or `Heavitas` + Body: `Inter` or `Manrope`
- **Pairing C (Wide / Performance / Hybrid Club):** Display: `Akira Expanded` or `Cocogoose` + Body: `Space Grotesk` or `Outfit`
- **Pairing D (Clean Studio / Wellness / Multi-Weight):** Display: `MADE Evolve Sans` or `Creato Display` + Body: `Work Sans` or `Rubik`

### Font Implementation & Licensing Rules
- Always include a clean fallback stack (`font-family: 'Chosen Display', 'Bebas Neue', 'Oswald', sans-serif;` for display headings and `font-family: 'Chosen Body', 'Inter', system-ui, sans-serif;` for body copy).
- When using locally hosted DaFont typefaces (`@font-face` in `static/fonts/`), verify commercial licensing terms on DaFont before production deployment, or load the matching Google Fonts pairing (`Bebas Neue`, `Oswald`, `Anton`, `Barlow Condensed`, `Plus Jakarta Sans`, `Manrope`, `Outfit`, `Space Grotesk`) directly via `<link href="https://fonts.googleapis.com/css2?...">`.
- **Dingbat/Icon Fonts Warning:** Do **not** use DaFont dingbat fonts (`Gym`, `Fitness Silhouettes`, `Workout Routine`) for UI icons—use **Font Awesome Free 6.5.2** exclusively so screen readers and ARIA attributes remain accessible.

---

## 4. Blended Architectural Blueprint (Tonka Fitness × Just Train HQ × GRIT Miami × BurnOut)

Synthesize the strongest conversion and storytelling sections from **Tonka Fitness**, **Just Train HQ**, and **GRIT Miami** into our existing semantic CSS grid architecture:

### 1. Identity-Driven Hero + Quick Info Strip *(Inspired by Tonka Fitness & GRIT Miami)*
- **Location Eyebrow Pill:** Top-left/center uppercase location & specialty tag (e.g., `PARKLANDS, NAIROBI · STRENGTH · HYROX · CONDITIONING`).
- **Identity Headline (`h1`):** Speak directly to the visitor's ambition (e.g., *"You're still an athlete. You're just in the wrong room."* or *"Build strength, confidence, and grit with coached hybrid training."*).
- **Dual CTAs:** Primary solid button (`Book Your Free Intro` / `Claim Free Trial`) + Secondary outline link (`Explore Programs →`).
- **Quick-Info 3-Card Bar:** Immediately below the hero, display **Opening Hours**, **Location & Landmarks**, and **Direct Phone/WhatsApp** (`.box` / `.channels-grid`).

### 2. "No More..." Problem-Solution & Community Story *(Inspired by Just Train HQ & GRIT Miami)*
- Pair an authentic community/training photo or lazy-loaded video with 3–4 punchy value pillars tackling real member pain points:
  - *No More Boring Workouts Alone* — Coached sessions scaled to every fitness level.
  - *No More Feeling Lost on the Floor* — Clear assessment, tailored game plan, and tracked numbers.
  - *Community That Keeps You Going* — Ego-free training partners who celebrate every PR.

### 3. "Pick What You're Training For" — Program Lanes Grid *(Inspired by Tonka Fitness & GRIT Miami)*
- **Beginner Callout Banner:** Include an inviting sub-banner for newcomers (*"New to the barbell? Start with a free No-Sweat Intro — a relaxed sit-down, no workout, and we build your plan from there."*).
- **4-Card or 3-Card Program Grid (`.classes-grid`):** Showcase core lanes (e.g., *Hybrid Strength & Conditioning*, *CrossFit / Functional Classes*, *Personal Training 1:1*, *Open Gym Access* or *Nutrition & Recovery*) with `16 / 10` imagery, `.class-badge`, schedule tags, and `Explore →` links.

### 4. "Getting Started Is Easy" — 3-Step Onboarding Strip *(Inspired by Just Train HQ & GRIT Miami)*
- A crisp 3-column numbered step band (`01` -> `02` -> `03`) removing friction for first-time visitors:
  - **01 · Book Your Free Intro / Consult:** Share your goals and assess your starting point with zero pressure.
  - **02 · Get a Tailored Plan:** Match with the right classes, coach, or schedule for your body and hours.
  - **03 · Train & Track Progress:** Build lasting habits alongside a supportive team.

### 5. "The Numbers" & "Why Train With Us" *(Inspired by Tonka Fitness)*
- Pair a full-width action photo (`object-fit: cover`) with a **3-Stat Proof Strip** (e.g., `100+ Active Athletes`, `24/7 or 7AM–10PM Access`, `8 Dedicated Training Zones`) and 3 numbered pillars (`01 · Progress`, `02 · Coaching`, `03 · The Room`).

### 6. Interactive Schedule / Timetable, Coaches & Pricing
- **Interactive Day-Filter Timetable (`#timetable`):** `day-tabs` (`All Days`, `Mon`–`Sat`) filtering `.schedule-row` items via `timetable.js`.
- **Coaches / Specialists Grid (`.trainers-grid`):** `3 / 4` portrait cards with dark bottom gradient overlays, credentials, and circular social buttons.
- **Transparent Membership Tiers (`.pricing-grid`):** 3-column comparison cards with `.pricing-card.featured` + `.popular-ribbon` (`MOST POPULAR`), localized currency (`KES`), and M-Pesa/Card payment clarity.

### 7. Local Landmark Map, Comprehensive 10-Point FAQ & Conversion Footer
- **Neighborhood Landmark Callout *(Tonka / Just Train style)*:** Give plain-English highway/road directions (e.g., *"Located on Masari Road, Parklands — 2 minutes off Limuru Road with basement parking"*), embedded map (`380px` desktop / `280px` mobile), and outbound Google Maps button.
- **Comprehensive Native `<details>/<summary>` FAQ Accordion:** Answer real beginner objections (*Do I have to be fit to join?*, *How often should I come?*, *What exercises should I expect?*, *Do I have to stop eating my favorite foods?*, *What payment methods/M-Pesa do you accept?*).
- **Pre-Footer CTA Banner + 4-Column Footer + Floating WhatsApp Pill:** High-contrast closing CTA (`Start with a free No-Sweat Intro`), 4-column footer (`Brand & Contact`, `Programs`, `About & Legal`, `Newsletter`), and persistent bottom-corner WhatsApp pill CTA (`border-radius: 999px`).

---

## 5. Corner Radius, Motion & Responsive Contracts

- **Corner Radius Discipline:** Keep **`border-radius: 2px`** across all cards, buttons, inputs, badges, and containers. Reserve `50%` for circular social icons, `999px` for the floating WhatsApp pill, `0.25rem` for the mobile nav drawer, and `0 0 2px 2px` for featured pricing ribbons.
- **Restrained Athletic Motion:**
  - Buttons lift `translateY(-2px)`; cards lift `translateY(-5px)` to `-6px`; images zoom `scale(1.06)`–`1.07`; arrows nudge `translateX(4px)`–`5px`.
  - Under `@media (prefers-reduced-motion: reduce)`, disable smooth scrolling and collapse transition durations to `0.01ms !important`.
- **Responsive Breakpoints:**
  - `<= 1024px`: Fixed header + full-viewport slide-in nav drawer (`100dvh`), `>= 44px` touch targets, 2-column grids for trainers/news/footer.
  - `<= 960px`: Contact form/sidebar stacks to 1 column.
  - `<= 900px`: Timetable rows switch to 2 columns (`1fr` at `<= 580px`).
  - `<= 768px`: Single-column collapse for Hero splits, About, Programs, Onboarding Steps, Trainers, News, and Footer.
  - `<= 640px`: Contact form rows stack to 1 column; map height `280px`; submit button `width: 100%`.
  - `<= 480px`: `.section-container` padding `1rem`; safe-area inset applied to floating WhatsApp pill.

---

## 6. File Wiring & Execution Prompt for Downstream Agents

### Required Stylesheet & Script Wiring
```html
<!-- Head: Fonts + Font Awesome 6.5.2 + Core Stylesheets -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Load selected Google Fonts Display + Body pairing here -->
<link rel="stylesheet" href="./static/assets/fontawesome-free-6.5.2-web/css/all.min.css">
<link rel="stylesheet" href="./static/styles/style.css">
<link rel="stylesheet" href="./static/styles/dividers.css">
<link rel="stylesheet" href="./static/styles/nav.css">
<link rel="stylesheet" href="./static/styles/root.css">
<link rel="stylesheet" href="./static/styles/responsive.css">
<!-- Include contact.css on contact page before theme.css -->
<link rel="stylesheet" href="./static/styles/theme.css">
<link rel="stylesheet" href="./static/styles/motion.css">

<!-- End of <body> (once per page) -->
<script src="./static/scripts/navigation.js" defer></script>
<script src="./static/scripts/theme.js" defer></script>
<script src="./static/scripts/media.js" defer></script>
<script src="./static/scripts/timetable.js" defer></script>
<script src="./static/scripts/motion.js" defer></script>
```

### System Prompt Instructions for Downstream Agents
> **Copy-paste or load this block when generating a new business website:**
>
> You are an expert Full-Stack Frontend Engineer, Brand Designer, and Accessibility Specialist. Given a **Business Name** or **Google Business Profile URL**, execute this workflow:
> 1. **Research & Extract:** Search the web for the business's verified Google Business Profile details, reviews, address, landmark directions, coordinates, hours, phone/WhatsApp, services/programs, pricing, staff, and social handles.
> 2. **Create a Bespoke Brand Palette (`static/styles/root.css`):** Keep the exact `--color-*` variable names for both `:root` (dark) and `:root[data-theme="light"]`, but generate a **fresh, brand-appropriate color palette** so no two websites look identical. Verify that **every text/background pair passes Chrome WCAG AA contrast (`>= 4.5:1` body, `>= 3.0:1` large headings)** in both dark and light modes.
> 3. **Rotate Typography Pairing:** Pick a distinct Display Font from Section 3 (e.g., *Bebas Neue*, *Akira Expanded*, *Lemon Milk*, *Heavitas*, *Gobold*, *Cocogoose*, or *Sportex Workout*) paired with a clean Google Fonts body sans-serif (*Inter*, *Plus Jakarta Sans*, *Manrope*, *Outfit*, or *Space Grotesk*).
> 4. **Synthesize High-Converting Sections:** Blend the **Tonka Fitness**, **Just Train HQ**, and **GRIT Miami** layout patterns (Identity Hero, Quick Info Strip, Problem-Solution Community Story, Program Lanes + Beginner No-Sweat Intro Callout, 3-Step Onboarding, Proof Numbers, Interactive Day-Filter Schedule, Coaches, Pricing Tiers, Landmark Map, 10-Point FAQ Accordion, and 4-Column Footer + WhatsApp Pill) using our `2px` border-radius CSS architecture and Font Awesome 6.5.2 icons.
