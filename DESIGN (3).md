---
version: alpha
name: webdemo-real-estate-homepage-design
siteName: webdemo
description: A warm, premium serviced-apartment homepage for webdemo. The design uses full-bleed apartment photography, a dark wine-red brand accent, ivory backgrounds, gold micro-accents, card-based property listings, a filter bar over the hero, and a high-visibility right-side floating contact bubble stack. The layout should feel similar in rhythm to a boutique real-estate rental website: hero slideshow first, search filters immediately under the hero, trust/why-choose section, apartment cards, map, testimonials, photo gallery, partners/building logos, and footer.

brandRules:
  brandName: "webdemo"
  forbiddenInUI:
    - original reference brand name
    - original logo
    - original email, phone, office address
    - original testimonial names
    - visible watermark or text overlay from source photos
  copyTone: "premium, calm, service-oriented, friendly for expats and long-term tenants"
  imageRule: "Apartment photos may be used as real-estate illustration only after renaming locally and cropping/removing any visible brand mark, text overlay, or logo. Do not expose external source URLs in final UI."

colors:
  primary: "#A30D12"
  primary-hover: "#83090D"
  primary-soft: "#F7E8E6"
  primary-ring: "rgba(163, 13, 18, 0.22)"
  accent-gold: "#C8A04C"
  accent-gold-soft: "#F3E7C9"
  canvas: "#FBF8F3"
  canvas-alt: "#F4EFE7"
  surface: "#FFFFFF"
  surface-glass: "rgba(255, 255, 255, 0.88)"
  surface-dark: "#261A17"
  ink: "#241916"
  body: "#5F5651"
  muted: "#8B817B"
  hairline: "#E8DED3"
  hairline-strong: "#D6C7B8"
  success: "#2F8E54"
  warning: "#D99221"
  danger: "#B42318"
  on-primary: "#FFFFFF"
  on-dark: "#FFFFFF"
  overlay: "rgba(20, 12, 10, 0.38)"

fontStrategy:
  display: "Playfair Display, Georgia, serif"
  ui: "Inter, Manrope, Arial, sans-serif"
  number: "Inter, Manrope, Arial, sans-serif"
  fallback: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

typography:
  hero-display:
    fontFamily: "{fontStrategy.display}"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -1px
  display-lg:
    fontFamily: "{fontStrategy.display}"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.5px
  display-md:
    fontFamily: "{fontStrategy.display}"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.2px
  title-md:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0
  title-sm:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-md:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-sm:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  caption:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0.08em
    textTransform: uppercase
  nav-link:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0.04em
    textTransform: uppercase
  button:
    fontFamily: "{fontStrategy.ui}"
    fontSize: 14px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0.04em
  price:
    fontFamily: "{fontStrategy.number}"
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: -0.2px

rounded:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 20px
  xl: 28px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 88px
  section-mobile: 56px

shadows:
  card: "0 18px 45px rgba(42, 28, 20, 0.10)"
  card-hover: "0 24px 70px rgba(42, 28, 20, 0.16)"
  floating: "0 16px 36px rgba(163, 13, 18, 0.32)"
  search: "0 24px 70px rgba(42, 28, 20, 0.18)"
  bubble: "0 12px 28px rgba(163, 13, 18, 0.36)"

components:
  page-shell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    maxWidth: "100%"

  container:
    maxWidth: 1180px
    margin: "0 auto"
    paddingDesktop: "0 32px"
    paddingTablet: "0 24px"
    paddingMobile: "0 18px"

  top-nav:
    height: 82px
    position: sticky
    top: 0
    zIndex: 60
    backgroundColor: "rgba(255, 255, 255, 0.92)"
    backdropFilter: "blur(18px)"
    borderBottom: "1px solid {colors.hairline}"
    layout: "logo left, navigation center, language/CTA right"
    logoText: "webdemo"
    logoTypography: "{typography.title-lg}"
    logoColor: "{colors.primary}"

  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    hoverColor: "{colors.primary}"
    activeUnderlineColor: "{colors.accent-gold}"

  language-toggle:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
    typography: "{typography.caption}"

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    minHeight: 46px
    hoverBackgroundColor: "{colors.primary-hover}"
    focusRing: "0 0 0 4px {colors.primary-ring}"

  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    border: "1px solid {colors.hairline-strong}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
    minHeight: 44px

  hero-slider:
    heightDesktop: "calc(100vh - 82px)"
    minHeightDesktop: 640px
    heightMobile: 660px
    backgroundColor: "{colors.surface-dark}"
    imageTreatment: "full-bleed apartment interior image, cover, center; dark overlay for readability"
    overlay: "linear-gradient(90deg, rgba(20,12,10,.66) 0%, rgba(20,12,10,.26) 48%, rgba(20,12,10,.12) 100%)"
    contentMaxWidth: 1180px
    contentAlign: "left center"
    copyWidth: 620px

  hero-kicker:
    typography: "{typography.caption}"
    textColor: "{colors.accent-gold}"
    marginBottom: "{spacing.md}"

  hero-title:
    typography: "{typography.hero-display}"
    textColor: "{colors.on-dark}"
    marginBottom: "{spacing.md}"

  hero-subtitle:
    typography: "{typography.body-lg}"
    textColor: "rgba(255,255,255,.88)"
    maxWidth: 540px

  hero-search-card:
    position: "absolute bottom: 36px left: 50% translateX(-50%)"
    maxWidth: 1080px
    backgroundColor: "{colors.surface-glass}"
    backdropFilter: "blur(18px)"
    rounded: "{rounded.xl}"
    boxShadow: "{shadows.search}"
    padding: "18px"
    display: "grid"
    desktopColumns: "1.2fr .8fr .8fr .9fr auto"
    mobileColumns: "1fr"
    gap: "12px"

  filter-field:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
    labelTypography: "{typography.caption}"
    valueTypography: "{typography.body-md}"
    iconColor: "{colors.primary}"

  section-header-centered:
    kickerTypography: "{typography.caption}"
    kickerColor: "{colors.accent-gold}"
    titleTypography: "{typography.display-md}"
    titleColor: "{colors.ink}"
    bodyTypography: "{typography.body-md}"
    bodyColor: "{colors.body}"
    maxWidth: 680px
    align: center
    marginBottom: "{spacing.xxl}"

  why-choose-section:
    backgroundColor: "{colors.canvas}"
    padding: "{spacing.section} 0"
    layoutDesktop: "two columns: text 5/12, image collage 7/12"
    layoutMobile: "stacked"

  why-feature-card:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.lg}"
    padding: "24px"
    boxShadow: "{shadows.card}"
    iconBubbleColor: "{colors.primary-soft}"
    iconColor: "{colors.primary}"

  image-collage:
    layout: "one large rounded photo, two smaller overlapping photos"
    mainRounded: "{rounded.xl}"
    smallRounded: "{rounded.lg}"
    shadow: "{shadows.card}"
    accentFrame: "2px solid {colors.accent-gold-soft}"

  apartments-section:
    backgroundColor: "{colors.canvas-alt}"
    padding: "{spacing.section} 0"

  apartment-grid:
    desktopColumns: 3
    tabletColumns: 2
    mobileColumns: 1
    gap: "28px"

  apartment-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    overflow: hidden
    boxShadow: "{shadows.card}"
    hoverShadow: "{shadows.card-hover}"
    transition: "transform .28s ease, box-shadow .28s ease"
    hoverTransform: "translateY(-6px)"

  apartment-card-image:
    aspectRatio: "4 / 3"
    objectFit: cover
    imageOverlay: "linear-gradient(180deg, rgba(0,0,0,0) 42%, rgba(0,0,0,.48) 100%)"

  apartment-status-badge:
    backgroundColor: "{colors.success}"
    textColor: "#FFFFFF"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
    position: "top-left over image"

  apartment-price-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.price}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    position: "bottom-left over image"

  apartment-card-body:
    padding: "22px"
    titleTypography: "{typography.title-md}"
    titleColor: "{colors.ink}"
    metaTypography: "{typography.body-sm}"
    metaColor: "{colors.muted}"

  amenity-chip:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.body}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.pill}"
    padding: "8px 10px"
    typography: "{typography.body-sm}"

  editorial-band:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.section} 0"
    layoutDesktop: "left image, right copy/stat cards"
    photoRounded: "{rounded.xl}"

  stat-card-dark:
    backgroundColor: "rgba(255,255,255,0.08)"
    border: "1px solid rgba(255,255,255,0.12)"
    rounded: "{rounded.lg}"
    padding: "22px"
    numberColor: "{colors.accent-gold}"
    numberTypography: "{typography.display-md}"

  map-section:
    backgroundColor: "{colors.canvas}"
    padding: "{spacing.section} 0"
    mapHeightDesktop: 520px
    mapHeightMobile: 380px
    mapRounded: "{rounded.xl}"
    mapBorder: "1px solid {colors.hairline}"
    mapOverlayCard: "floating card with location clusters and CTA"

  testimonial-section:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.section} 0"

  testimonial-card:
    backgroundColor: "rgba(255,255,255,0.08)"
    border: "1px solid rgba(255,255,255,0.13)"
    rounded: "{rounded.xl}"
    padding: "32px"
    quoteIconColor: "{colors.accent-gold}"
    bodyTypography: "{typography.body-lg}"

  gallery-section:
    backgroundColor: "{colors.canvas}"
    padding: "{spacing.section} 0"

  gallery-masonry:
    desktopColumns: 4
    tabletColumns: 3
    mobileColumns: 2
    gap: "14px"
    imageRounded: "{rounded.md}"
    imageHoverTransform: "scale(1.035)"

  partners-section:
    backgroundColor: "{colors.canvas-alt}"
    padding: "64px 0"

  partner-tile:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.lg}"
    padding: "22px"
    minHeight: 88px
    display: "centered logo/text"

  footer:
    backgroundColor: "{colors.surface-dark}"
    textColor: "rgba(255,255,255,.78)"
    padding: "72px 0 28px"
    columnGap: "36px"
    logoColor: "#FFFFFF"
    linkHoverColor: "{colors.accent-gold}"

  floating-contact-stack:
    position: fixed
    rightDesktop: 24px
    rightMobile: 14px
    top: "50%"
    transform: "translateY(-50%)"
    zIndex: 80
    display: "flex column"
    gap: "12px"
    alignItems: "flex-end"
    behavior: "TikTok-style vertical bubble rail: circular/squircle buttons, strong color, icon centered, label slides out on hover/focus"

  contact-bubble-base:
    widthDesktop: 62px
    heightDesktop: 62px
    widthMobile: 54px
    heightMobile: 54px
    rounded: "22px"
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    boxShadow: "{shadows.bubble}"
    border: "2px solid rgba(255,255,255,0.82)"
    iconSize: 27px
    transition: "transform .22s ease, box-shadow .22s ease, width .22s ease"
    hoverTransform: "translateX(-4px) scale(1.04)"

  contact-bubble-phone:
    extends: "{components.contact-bubble-base}"
    backgroundColor: "#A30D12"
    label: "Call"
    icon: "phone"

  contact-bubble-message:
    extends: "{components.contact-bubble-base}"
    backgroundColor: "#D79A16"
    label: "Message"
    icon: "message-circle"

  contact-bubble-mail:
    extends: "{components.contact-bubble-base}"
    backgroundColor: "#8C1116"
    label: "Email"
    icon: "mail"

  contact-bubble-zalo-or-chat:
    extends: "{components.contact-bubble-base}"
    backgroundColor: "#118CFF"
    label: "Chat"
    icon: "chat"

  contact-bubble-label:
    position: "absolute right: 72px top: 50% translateY(-50%)"
    backgroundColor: "{colors.surface-dark}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "9px 13px"
    typography: "{typography.caption}"
    opacityDefault: 0
    opacityHover: 1
    pointerEvents: none

layout:
  pageOrder:
    - sticky top-nav
    - hero-slider with large headline and search card overlay
    - why-choose-section with intro text and photo collage
    - apartments-section with featured apartment grid
    - editorial-band with service promise and stat cards
    - map-section with interactive map placeholder
    - testimonial-section with quote carousel
    - gallery-section masonry photos
    - partners-section logo/building tiles
    - footer
    - floating-contact-stack always visible on right

  heroSearchFields:
    - label: Location
      values: ["All locations", "West Lake", "Old Quarter", "Ba Dinh", "Hai Ba Trung"]
    - label: Bedrooms
      values: ["Any", "1", "2", "3", "4+"]
    - label: Baths
      values: ["Any", "1", "2", "3+"]
    - label: Budget
      values: ["Any budget", "$500+", "$700+", "$1000+", "$2000+"]
    - label: Action
      value: "Find Homes"

  sampleApartments:
    - title: "West Lake Calm Residence"
      location: "Tay Ho, Hanoi"
      price: "$850/month"
      beds: 1
      baths: 1
      area: "55 m²"
      status: "Available"
    - title: "Old Quarter City Apartment"
      location: "Hoan Kiem, Hanoi"
      price: "$1,250/month"
      beds: 2
      baths: 2
      area: "82 m²"
      status: "Available"
    - title: "Ba Dinh Garden Suite"
      location: "Ba Dinh, Hanoi"
      price: "$1,600/month"
      beds: 3
      baths: 2
      area: "120 m²"
      status: "Available"
    - title: "Central Studio With Balcony"
      location: "Hai Ba Trung, Hanoi"
      price: "$620/month"
      beds: 1
      baths: 1
      area: "42 m²"
      status: "Available"
    - title: "Family Lakeview Home"
      location: "West Lake, Hanoi"
      price: "$2,200/month"
      beds: 3
      baths: 3
      area: "160 m²"
      status: "Available"
    - title: "Minimal Serviced Apartment"
      location: "Dong Da, Hanoi"
      price: "$760/month"
      beds: 1
      baths: 1
      area: "48 m²"
      status: "Available"

imageDirection:
  mood: "warm interior, wooden floor, soft daylight, balcony, lake/city view, furnished serviced apartments"
  ratioHero: "16:9 or wider; cover full viewport"
  ratioCards: "4:3"
  ratioGallery: "mixed 1:1, 4:5, 3:2"
  treatment:
    - "Use warm color grading; avoid over-saturated real estate HDR."
    - "Crop out any visible source logo or text overlay."
    - "Rename assets to neutral webdemo names, e.g. webdemo-living-01.jpg, webdemo-bedroom-02.jpg."
    - "Use <img> with alt text describing the room, not the original source."

interaction:
  heroSlider:
    autoplay: true
    interval: 5200ms
    transition: "fade + slight zoom"
    controls: "small dot indicators bottom-left near copy; pause on hover"
  apartmentCards:
    hover: "image zoom 1.04, card lift -6px, shadow stronger"
  filters:
    desktop: "horizontal card"
    mobile: "vertical accordion-like stacked fields"
  floatingContact:
    default: "vertical bubble stack visible on right"
    hover: "bubble expands slightly; dark tooltip label slides out to left"
    click: "phone opens tel:, email opens mailto:, chat opens configured chat link"
    mobile: "stay right-bottom, top 58%, smaller size; do not cover cards"

accessibility:
  contrast: "Primary red with white text passes high contrast. Gold is decorative; avoid gold for body text."
  focus: "All buttons and bubbles need visible 4px primary-ring focus outline."
  labels: "Every filter field must have a label. Floating bubbles must include aria-label."
  reducedMotion: "Disable hero zoom and card hover transform when prefers-reduced-motion is enabled."

responsive:
  breakpoints:
    mobile: "< 768px"
    tablet: "768px - 1023px"
    desktop: ">= 1024px"
  mobileRules:
    - "Nav collapses to hamburger; logo remains visible."
    - "Hero title drops to 38px, search card stacks into one column."
    - "Apartment grid becomes one column."
    - "Gallery becomes two columns with tighter gaps."
    - "Floating contact bubbles shrink to 54px and sit right: 14px."
  tabletRules:
    - "Apartment grid uses two columns."
    - "Hero search grid becomes 2 columns + full-width CTA."
    - "Why-choose collage stacks below text if space is tight."
  desktopRules:
    - "Max content width 1180px."
    - "Hero search is a single horizontal glass card."
    - "Apartment cards use three columns."

implementationNotes:
  framework: "Any modern frontend stack; if using React/Next.js, build page as components matching the names above."
  icons: "Use lucide-react or similar line icons: Phone, Mail, MessageCircle, MapPin, BedDouble, Bath, Ruler, Search, Menu, ChevronDown."
  animationLibrary: "Framer Motion optional; keep motion subtle and premium."
  CSSVariables:
    - "--color-primary: #A30D12"
    - "--color-accent-gold: #C8A04C"
    - "--color-canvas: #FBF8F3"
    - "--color-surface-dark: #261A17"
  contentSafety:
    - "Do not copy original company names, addresses, phones, emails, staff names, or testimonials."
    - "Do not display any image that still contains visible original brand text."
    - "All public-facing text must use webdemo or generic property wording."
---

# Overview

webdemo should feel like a boutique serviced-apartment website for central Hanoi: warm, trustworthy, image-led, and easy to contact. The design is built around **large apartment photography**, **wine-red primary actions**, **ivory backgrounds**, and **card-based property browsing**. The page is a single long-scroll homepage, not a multi-page product dashboard.

The page rhythm is direct: a sticky navigation bar leads into a full-screen hero slideshow, a glass search/filter card overlays the hero, and the user is immediately guided into featured apartments. After the listings, the page shifts into trust-building sections: service promises, map coverage, customer quotes, photo gallery, partners/buildings, and footer.

The most important custom addition is the **right-side floating contact bubble stack**. It should always be visible, visually louder than the rest of the interface, and shaped like a TikTok-style vertical floating action rail: rounded square/circular bubbles, bright red/gold/chat colors, strong shadow, white icon, and hover labels sliding out to the left.

# Visual Personality

webdemo is not a minimal white SaaS page. It should feel like a warm real-estate concierge: comfortable interiors, soft daylight, wood textures, rich red accents, gold details, and plenty of trust signals. The design should look premium but not cold.

Core cues:
- Full-width apartment photography first.
- Wine-red CTAs and contact bubbles.
- Ivory/off-white page background instead of pure white.
- Rounded property cards with warm shadows.
- Large elegant serif headings paired with clean sans-serif UI text.
- Search/filter bar placed immediately over or under the hero image.
- Contact stack fixed on the right side of the screen.

# Page Sections

## 1. Sticky Header

Use a sticky 82px top navigation with white translucent background and blur. Left side is the `webdemo` wordmark in primary red. Center contains menu items: About, Apartments, Services, Locations, Gallery, News. Right side contains language toggle and a primary CTA: `Book a Viewing`.

On mobile, collapse menu items into a hamburger. Keep the wordmark and CTA/contact access visible.

## 2. Hero Slider

Use a full-viewport image slider showing warm apartment interiors. Overlay a dark gradient so text remains readable. The hero copy should be placed left-center.

Suggested hero copy:
- Kicker: `Serviced Apartments In Central Hanoi`
- Title: `Find a calm home for your stay in Hanoi`
- Subtitle: `Fully furnished apartments with thoughtful service, flexible stays, and central locations.`
- CTAs: `Explore Apartments` and `Contact Us`

The hero should not include the original reference brand name, original logo, or any source text overlay.

## 3. Search Filter Card

Place a glassmorphism search card near the bottom of the hero. It contains Location, Bedrooms, Baths, Budget, and a red Find Homes CTA. On desktop it is horizontal; on mobile it stacks.

This filter is a visual/UX anchor even if the first implementation only filters local mock data.

## 4. Why Choose Us

Create a two-column section: left copy, right image collage. The copy should emphasize managed serviced apartments, quiet central neighborhoods, long-term comfort, flexible stays, and responsive support.

Use 3 feature cards:
- Managed & serviced homes
- Central Hanoi locations
- Flexible long-term comfort

## 5. Featured Apartments

Use a 3-column card grid on desktop. Each apartment card contains image, status badge, price pill, title, location, meta chips, and CTA.

Card data should use webdemo sample names, not original property names. Example card titles are defined in `layout.sampleApartments`.

## 6. Service Promise Band

Use a dark warm band with image and stats. This creates contrast after the light listings section.

Suggested stats:
- `24/7` support coordination
- `6+` central districts
- `100+` furnished homes

## 7. Interactive Map Section

Show a large rounded map placeholder or real map integration. Add an overlay card explaining location clusters: West Lake, Old Quarter, Ba Dinh, Hai Ba Trung. On mobile, show a note: `Use two fingers to move and zoom the map.`

## 8. Testimonials

Use a dark testimonial carousel. Keep quotes short and generic. Replace all original customer names with generic initials or sample names created for webdemo.

## 9. Photo Gallery

Use a masonry gallery of apartment interiors. Images should crop responsively and zoom slightly on hover. Keep the gallery image-first with minimal text.

## 10. Partners / Buildings

Use a neutral grid of partner/building tiles. If real logos are not available, use simple text tiles such as `West Lake Residence`, `Central Suites`, `Garden Homes`, `City Apartments`.

## 11. Footer

Use a dark footer with webdemo logo, generic contact info, quick links, services, locations, and newsletter/contact CTA. Do not include original contact details.

## 12. Floating Contact Bubble Stack

The floating contact component is mandatory.

Desktop position:
- fixed right: 24px
- top: 50%
- transform: translateY(-50%)
- z-index: 80
- stack gap: 12px

Bubble shape:
- 62px × 62px
- rounded 22px
- bright background
- white line icon
- 2px white border
- strong red shadow

Recommended stack:
- Phone: red `#A30D12`
- Message/booking: gold `#D79A16`
- Email: deep red `#8C1116`
- Chat: bright blue `#118CFF`

Hover/focus behavior:
- bubble shifts left 4px and scales 1.04
- label pill appears to the left
- tooltip uses dark background and white uppercase label

Mobile behavior:
- 54px × 54px
- right: 14px
- top: 58%
- keep labels hidden unless tapped/focused

# Do's and Don'ts

## Do

- Use `webdemo` as the only visible brand.
- Use warm apartment photos and crop out any visible source text/logo.
- Keep primary actions wine-red with white icons/text.
- Place search filters immediately after the hero impression.
- Make apartment cards image-led and easy to scan.
- Keep the floating contact stack visually prominent.
- Use generic sample data until real project data is available.

## Don't

- Do not display the original reference brand name anywhere in the UI.
- Do not reuse original phone, email, office address, or testimonial names.
- Do not show source photos with visible logo/text overlays.
- Do not make the contact bubbles tiny or low-contrast.
- Do not use pure black/white as the main mood; use warm dark and ivory.
- Do not overuse gold for body text; gold is an accent only.

# Suggested Component Tree

```txt
HomePage
  TopNav
  HeroSlider
    HeroCopy
    HeroSearchCard
  WhyChooseSection
    FeatureCard[]
    ImageCollage
  FeaturedApartments
    ApartmentCard[]
  ServicePromiseBand
  LocationMapSection
  TestimonialsCarousel
  PhotoGalleryMasonry
  PartnersGrid
  Footer
  FloatingContactStack
    ContactBubble(phone)
    ContactBubble(message)
    ContactBubble(mail)
    ContactBubble(chat)
```

# Tailwind-style Implementation Hints

Use these values as a quick translation layer:

```css
:root {
  --primary: #A30D12;
  --primary-hover: #83090D;
  --accent-gold: #C8A04C;
  --canvas: #FBF8F3;
  --canvas-alt: #F4EFE7;
  --surface-dark: #261A17;
  --ink: #241916;
  --body: #5F5651;
  --hairline: #E8DED3;
}
```

Floating contact CSS target:

```css
.floating-contact {
  position: fixed;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 80;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-end;
}

.contact-bubble {
  width: 62px;
  height: 62px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  color: #fff;
  border: 2px solid rgba(255,255,255,.82);
  box-shadow: 0 12px 28px rgba(163,13,18,.36);
  transition: transform .22s ease, box-shadow .22s ease;
}

.contact-bubble:hover,
.contact-bubble:focus-visible {
  transform: translateX(-4px) scale(1.04);
  box-shadow: 0 18px 42px rgba(163,13,18,.44);
}
```

# Final Acceptance Checklist

- Homepage contains all required sections in the specified page order.
- Header logo says `webdemo` only.
- No original reference brand text/contact details appear in public UI.
- Hero has apartment photo background with dark overlay and search card.
- Apartment grid has status badge, price, beds, baths, area, and location.
- Floating contact stack is fixed on the right and visually prominent.
- Mobile layout keeps contact bubbles accessible without covering main content.
