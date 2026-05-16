# DESIGN.md — Kanina Nara Florist Website Design System

## 1. Design Identity

Kanina Nara Florist uses a soft, feminine, playful, and romantic visual language. The design is strongly associated with a boutique flower shop aesthetic: pastel pink, white space, delicate line details, cute decorative motifs, thin borders, and soft product photography.

The overall mood should feel:

- Sweet and romantic
- Feminine and gentle
- Clean and airy
- Youthful but still neat
- Boutique florist style
- Pastel, bright, and soft
- Simple e-commerce layout with emotional branding

The website should not feel dark, heavy, corporate, luxurious-black, or overly modern-tech. It should feel friendly, light, approachable, and gift-oriented.

---

## 2. Core Visual Direction

### 2.1 Main Style Keywords

Use these keywords as the foundation for all visual decisions:

- Pastel pink florist boutique
- Romantic gift shop
- Soft feminine e-commerce
- Cute but clean
- Light, airy, and whitespace-heavy
- Thin-line interface
- Rounded minimal cards
- Decorative heart and scallop accents
- Simple grid-based product catalog

### 2.2 Design Personality

The visual identity is not minimalist in a cold way. It is simple, but decorated with small cute details. The website uses a lot of white background and soft pink sections, then adds charm through:

- Heart icons
- Scalloped borders
- Pink logo marks
- Soft background stripes
- Thin pink dividers
- Small circular product badges
- Light pink service icon circles

---

## 3. Color Palette

The website is dominated by white and pastel pink. Pink is used as the main brand color for navigation, logo, buttons, headings, icons, borders, and decorative elements.

### 3.1 Primary Colors

| Token | Hex | Usage |
|---|---:|---|
| `--color-primary-pink` | `#EC5C9B` | Main brand color, logo, primary text accents, buttons, active navigation, headings |
| `--color-primary-pink-hover` | `#D94E8D` | Button hover, active link hover, stronger accent states |
| `--color-soft-pink` | `#F9DDEA` | Large background sections, footer background, promo blocks |
| `--color-pale-pink` | `#FDF1F7` | Header strip, hero background, subtle cards, decorative background |
| `--color-blush` | `#F6C3DA` | Icon circles, small decorative accents, light badges |

### 3.2 Neutral Colors

| Token | Hex | Usage |
|---|---:|---|
| `--color-white` | `#FFFFFF` | Main page background, product cards, content blocks |
| `--color-off-white` | `#FFFBFD` | Slightly warm page background alternative |
| `--color-text-dark` | `#2D2D2D` | Main headings and important product names |
| `--color-text-body` | `#565656` | Paragraphs, descriptions, body copy |
| `--color-text-muted` | `#8A8A8A` | Metadata, product subtitles, helper text |
| `--color-border-light` | `#F3C6DA` | Thin pink borders, dividers, product card borders |
| `--color-border-subtle` | `#F1E1E8` | Very subtle section dividers and form borders |

### 3.3 Supporting Product Image Colors

Product photos naturally introduce floral colors. These should come from photography, not from UI components:

- Soft rose pink
- Cream white
- Pale yellow
- Leaf green
- Lavender purple
- Natural kraft/brown tones

Do not use these as large UI background colors. Keep the interface pink and white so the flowers remain the visual highlight.

### 3.4 Color Usage Rules

1. Use white as the dominant background color for product listing sections.
2. Use pastel pink for brand areas, not saturated magenta blocks.
3. Use strong pink only for interactive elements and headings.
4. Avoid black backgrounds.
5. Avoid high-contrast neon colors.
6. Product cards should stay white with thin pink outlines or very subtle neutral borders.
7. Large pink sections should use pale pink, not intense pink.
8. Text should remain dark gray, not pure black, except for emphasis.

---

## 4. Typography

The website uses a clean sans-serif style for most interface text. The logo uses a custom decorative serif/script-like brand mark, but regular page text should remain simple and readable.

### 4.1 Recommended Font Stack

Use a rounded, friendly sans-serif for UI text:

```css
font-family: "Nunito", "Poppins", "Inter", Arial, sans-serif;
```

Recommended pairing:

- Logo: custom image/logo asset only
- Headings: `Nunito` or `Poppins`
- Body: `Nunito`, `Inter`, or system sans-serif
- Product names: `Nunito Sans` or `Poppins`

### 4.2 Typography Style

The typography should be light, soft, and compact. Avoid overly bold or corporate typography.

| Element | Size | Weight | Line Height | Color |
|---|---:|---:|---:|---|
| Topbar small text | 10–12px | 400–500 | 1.4 | Primary pink / muted gray |
| Navigation links | 11–13px | 600 | 1.2 | Primary pink |
| Hero logo text | Use logo image | N/A | N/A | Pink |
| Section title | 20–26px | 700 | 1.3 | Primary pink |
| Product name | 13–15px | 700 | 1.35 | Dark gray |
| Product description | 11–12px | 400 | 1.4 | Muted gray |
| Price | 12–14px | 700 | 1.3 | Dark gray |
| Button text | 11–13px | 600 | 1.2 | Primary pink or white |
| Footer text | 10–12px | 400 | 1.5 | Pink / gray |

### 4.3 Font Weight Rules

- Use `700` only for section headings and product names.
- Use `600` for navigation, labels, and buttons.
- Use `400` for body text.
- Avoid very heavy weights such as `800` or `900`.
- Avoid condensed fonts.
- Avoid all-caps paragraphs.
- Navigation may use uppercase or small uppercase, but keep it small and delicate.

### 4.4 Text Case

- Navigation: uppercase or title case, compact.
- Product names: title case.
- Section headings: title case.
- Buttons: title case, for example `Order Now`, `See More`, `Chat Now`.
- Footer labels: title case or sentence case.

---

## 5. Layout System

### 5.1 Page Width

The layout uses a centered container with generous side margins.

Recommended container sizes:

```css
.container {
  max-width: 1120px;
  margin-inline: auto;
  padding-inline: 24px;
}
```

For desktop product grids, use a tighter visual width around `960px–1100px` depending on screen size.

### 5.2 Global Spacing Scale

Use a consistent spacing scale:

| Token | Value | Usage |
|---|---:|---|
| `--space-1` | 4px | Tiny icon gaps, badge spacing |
| `--space-2` | 8px | Small gaps, product text spacing |
| `--space-3` | 12px | Card inner spacing, form gaps |
| `--space-4` | 16px | Button padding, paragraph gaps |
| `--space-5` | 24px | Card grid gaps, section inner spacing |
| `--space-6` | 32px | Medium section spacing |
| `--space-7` | 48px | Large vertical spacing |
| `--space-8` | 64px | Major section separation |
| `--space-9` | 80px | Hero and large promotional section spacing |

### 5.3 Section Spacing

Recommended vertical spacing:

```css
.section {
  padding-block: 64px;
}

.section-compact {
  padding-block: 40px;
}

.section-large {
  padding-block: 80px;
}
```

Observed layout behavior:

- Hero section appears full-width with pastel decorative background.
- Best Sellers section has large white space above and below.
- Feature/service section uses a full-width soft pink background.
- Promotional content sections alternate between white and pale pink backgrounds.
- Footer uses a full-width pink background.

---

## 6. Header Design

The website header is slim, soft pink, and lightweight. It consists of a top information bar and a navigation bar.

### 6.1 Top Header Bar

Characteristics:

- Full-width pale pink background.
- Small logo on the left.
- Center area contains short shipping/promo text.
- Right area contains cart/status information.
- Height approximately `40–50px`.
- Text size around `10–12px`.
- Pink text accents.

Recommended style:

```css
.topbar {
  height: 44px;
  background: #F9DDEA;
  color: #EC5C9B;
  font-size: 11px;
  font-weight: 500;
}
```

### 6.2 Main Navigation

Characteristics:

- White or very pale pink background.
- Centered menu items.
- Small navigation text.
- Pink active state.
- Thin underline or tiny pink accent for active menu.
- Minimal height, around `40–48px`.

Navigation items are visually compact and arranged horizontally.

Recommended style:

```css
.navbar {
  height: 44px;
  background: #FFFFFF;
  border-bottom: 1px solid #F3C6DA;
}

.nav-link {
  font-size: 11px;
  font-weight: 600;
  color: #EC5C9B;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 8px 10px;
}

.nav-link.active {
  border-bottom: 2px solid #EC5C9B;
}
```

### 6.3 Header Rules

- Keep the header thin and delicate.
- Do not use a tall, heavy navbar.
- Do not use dark text-heavy navigation.
- Keep all icons small.
- Keep brand color consistent across header text and icons.

---

## 7. Decorative Motifs

The site relies on cute decorative motifs to strengthen the florist brand.

### 7.1 Heart Border Pattern

A repeated row of small hearts appears as a decorative divider near the hero area.

Rules:

- Heart size: `5–8px`
- Color: primary pink or soft pink
- Repetition: evenly spaced horizontally
- Use as a section divider, especially above and below hero
- Keep it subtle and not too dense

Example implementation:

```css
.heart-divider {
  height: 22px;
  background-image: radial-gradient(circle, #EC5C9B 2px, transparent 3px);
  background-size: 24px 12px;
  background-repeat: repeat-x;
}
```

### 7.2 Scalloped Border

The hero area includes a scallop-like decorative edge. This creates a cute packaging/gift-card feeling.

Rules:

- Use scallops sparingly.
- Best used around hero, banner, or promotional blocks.
- Scallop color should be white or pale pink.
- Accent dots may use primary pink.

### 7.3 Background Stripes

The hero uses subtle vertical pink stripes.

Recommended style:

```css
.hero-pattern {
  background-color: #FDF1F7;
  background-image: repeating-linear-gradient(
    90deg,
    rgba(236, 92, 155, 0.06) 0,
    rgba(236, 92, 155, 0.06) 8px,
    transparent 8px,
    transparent 22px
  );
}
```

Rules:

- Stripes must be very subtle.
- Never use high-contrast stripes.
- The pattern should support the logo, not compete with it.

---

## 8. Hero Section

### 8.1 Visual Structure

The hero section is a large pink brand banner with the Kanina Nara logo centered. It communicates the brand first before products.

Characteristics:

- Full-width soft pink background.
- Subtle vertical stripe pattern.
- Decorative heart/scallop divider near top and bottom.
- Large centered logo.
- Small tagline or description under the logo.
- Carousel navigation dots at the bottom center.
- Small carousel arrows on left and right.

Recommended dimensions:

```css
.hero {
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 56px 24px;
}
```

### 8.2 Hero Logo

The logo should dominate the hero section.

Rules:

- Logo width desktop: `360–520px`
- Logo width tablet: `280–360px`
- Logo width mobile: `220–280px`
- Keep logo centered.
- Do not place busy photos behind the logo.
- Keep tagline much smaller than the logo.

### 8.3 Hero Carousel Controls

Arrows:

- Circular gray or soft dark overlay buttons.
- Size around `28–34px`.
- Positioned vertically centered left and right.
- Low visual priority.

Dots:

- Small circles or pills.
- Centered below hero content.
- Active dot uses primary pink.
- Inactive dots use pale pink or muted gray.

---

## 9. Section Title Style

Section titles use centered pink text with horizontal divider lines extending left and right.

Example: `Best Sellers`

Recommended style:

```css
.section-title-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
}

.section-title-wrap::before,
.section-title-wrap::after {
  content: "";
  height: 1px;
  background: #F3C6DA;
  flex: 1;
}

.section-title {
  color: #EC5C9B;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
}
```

Rules:

- Section title should be pink.
- Divider line should be thin and light pink.
- Keep the title centered.
- Do not use overly large headings.

---

## 10. Product Grid

### 10.1 Desktop Grid

The Best Sellers section uses a 4-column product grid on desktop.

Recommended layout:

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 48px 28px;
}
```

Observed product layout:

- 4 product cards per row.
- Multiple rows.
- Large vertical gap between rows.
- Product cards have minimal framing.
- Product image is the dominant element.
- Text and button are compact below image.

### 10.2 Responsive Grid

```css
@media (max-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 16px;
  }
}

@media (max-width: 420px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
```

### 10.3 Product Card Structure

Each product card contains:

1. Product image
2. Small rounded category/label badge over the lower image area
3. Product name
4. Short description
5. Price
6. Outlined pink button

Recommended structure:

```html
<article class="product-card">
  <div class="product-image-wrap">
    <img src="..." alt="..." class="product-image" />
    <span class="product-badge">New</span>
  </div>
  <h3 class="product-name">Product Name</h3>
  <p class="product-description">Short product description</p>
  <p class="product-price">Rp 250.000,00</p>
  <button class="product-button">Order Now</button>
</article>
```

---

## 11. Product Card Design

### 11.1 Card Container

The product card itself is mostly borderless and white. The visual focus is on the image and the thin button.

Recommended style:

```css
.product-card {
  background: #FFFFFF;
  border-radius: 4px;
  overflow: visible;
}
```

Rules:

- Do not use heavy shadows.
- Do not use thick borders around the full card.
- Keep spacing compact inside the text area.
- Product images should align consistently.

### 11.2 Product Image

Product photos are rectangular, portrait-oriented, and crop-filled.

Recommended style:

```css
.product-image-wrap {
  position: relative;
  aspect-ratio: 1 / 1.18;
  overflow: hidden;
  background: #FDF1F7;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

Rules:

- Use consistent image aspect ratio.
- Use `object-fit: cover`.
- Avoid rounded images; the original style appears mostly squared with very small radius.
- Keep product photos bright and natural.
- Avoid strong image filters.

### 11.3 Product Badge

Small badges appear near the bottom-left of product images. They use a pink circular icon area and a white/pink rounded pill.

Recommended style:

```css
.product-badge {
  position: absolute;
  left: 8px;
  bottom: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 18px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 1px solid #F3C6DA;
  color: #EC5C9B;
  font-size: 9px;
  font-weight: 600;
}
```

Rules:

- Badge must be very small.
- Use rounded pill shape.
- Pink icon or dot on the left is recommended.
- Keep badge text short.

### 11.4 Product Text

Recommended style:

```css
.product-name {
  margin-top: 10px;
  margin-bottom: 4px;
  font-size: 13px;
  font-weight: 700;
  color: #2D2D2D;
  line-height: 1.35;
}

.product-description {
  margin: 0 0 10px;
  font-size: 11px;
  font-weight: 400;
  color: #686868;
  line-height: 1.4;
}

.product-price {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 700;
  color: #2D2D2D;
}
```

Rules:

- Product title should be short and bold.
- Description should be small and muted.
- Price should be clearer than description.
- Avoid long product descriptions in grid cards.

### 11.5 Product Button

The product button is outlined, thin, pink, and rectangular with slight rounding.

Recommended style:

```css
.product-button {
  width: 100%;
  height: 32px;
  border: 1px solid #EC5C9B;
  border-radius: 3px;
  background: #FFFFFF;
  color: #EC5C9B;
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  transition: 160ms ease;
}

.product-button:hover {
  background: #EC5C9B;
  color: #FFFFFF;
}
```

Rules:

- Button should be full-width within the product card.
- Keep border thin.
- Use very small radius, not pill shape.
- Use pink outline by default.
- Hover may invert to filled pink.

---

## 12. Service Feature Section

The service feature area uses a full-width pale pink background and a two-column layout.

### 12.1 Structure

Left side:

- Large heading: `Making Special Moments Super Easy!`
- Short paragraph description

Right side:

- 2x2 grid of service items
- Each item has a small circular icon and text

Services include concepts such as:

- Easy Payment
- Easy Delivery
- Open Daily
- Help With The Selections

Recommended layout:

```css
.service-section {
  background: #F9DDEA;
  padding-block: 72px;
}

.service-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.4fr;
  gap: 64px;
  align-items: center;
}

.service-items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px 48px;
}
```

### 12.2 Service Heading

```css
.service-heading {
  color: #EC5C9B;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 12px;
}
```

### 12.3 Service Icon

```css
.service-icon {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: #F6C3DA;
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}
```

Rules:

- Icons should be line icons.
- Icon circles should be soft pink.
- Service titles should be dark and bold.
- Descriptions should be small and muted.

---

## 13. Promotional Content Sections

The website includes marketing blocks such as `Daily Flowers`, `By Occasions`, and `Simple Steps to Order Your Flowers`.

### 13.1 Daily Flowers Section

This section uses image and text side-by-side.

Layout:

- Left: promotional image card with model/brand visual.
- Right: heading, paragraph, and outlined pink CTA button.
- White background.
- Generous vertical spacing.

Recommended layout:

```css
.promo-section {
  background: #FFFFFF;
  padding-block: 72px;
}

.promo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
}
```

CTA button:

```css
.promo-button {
  width: 100%;
  max-width: 420px;
  height: 32px;
  border: 1px solid #EC5C9B;
  border-radius: 3px;
  background: #FFFFFF;
  color: #EC5C9B;
  font-size: 12px;
  font-weight: 600;
}
```

### 13.2 By Occasions Section

This section combines explanatory text and a compact category grid/list.

Layout:

- Left column: heading and paragraph.
- Right column: two-column occasion list.
- White background.
- Small bordered list cells.

Occasion cell style:

```css
.occasion-item {
  height: 34px;
  border: 1px solid #F1E1E8;
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 11px;
  color: #565656;
  background: #FFFFFF;
}

.occasion-item.active {
  color: #EC5C9B;
  border-color: #F3C6DA;
}
```

Rules:

- Occasion list should look like small form fields or category buttons.
- Use thin borders.
- Keep text small.
- Use pink only for active or highlighted item.

### 13.3 Simple Steps Section

This section uses a pale pink background with an illustration on the left and text on the right.

Layout:

```css
.steps-section {
  background: #F9DDEA;
  padding-block: 56px;
}

.steps-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 56px;
  align-items: center;
}
```

Illustration style:

- Simple icon-like drawing.
- Pink shopping bag/gift motif.
- Decorative pastel circles/hearts.
- Large whitespace around illustration.

---

## 14. Footer Design

The footer uses a pale pink background and a multi-column layout.

### 14.1 Footer Structure

Footer content includes:

- Customer service contact area
- Newsletter or subscription input
- Menu links
- Product/category links
- Centered brand logo
- Store location/address
- Embedded map preview
- Copyright text

Recommended style:

```css
.footer {
  background: #F9DDEA;
  padding: 48px 0 24px;
  color: #EC5C9B;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.4fr;
  gap: 48px;
  align-items: start;
}
```

### 14.2 Footer Typography

```css
.footer-title {
  font-size: 12px;
  font-weight: 700;
  color: #EC5C9B;
  margin-bottom: 12px;
}

.footer-link,
.footer-text {
  font-size: 10px;
  font-weight: 400;
  line-height: 1.6;
  color: #EC5C9B;
}
```

Rules:

- Keep footer text small.
- Use pink headings.
- Use compact lists.
- Footer should feel light, not dense.

### 14.3 Footer Form Fields

```css
.footer-input {
  height: 28px;
  border: 1px solid #F3C6DA;
  border-radius: 2px;
  background: #FFFFFF;
  padding: 6px 10px;
  font-size: 10px;
  color: #565656;
}
```

---

## 15. Buttons

The button language is consistent: thin pink border, white background, small text, and slight radius.

### 15.1 Primary Outline Button

```css
.btn-outline-pink {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 20px;
  border: 1px solid #EC5C9B;
  border-radius: 3px;
  background: #FFFFFF;
  color: #EC5C9B;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  transition: 160ms ease;
}

.btn-outline-pink:hover {
  background: #EC5C9B;
  color: #FFFFFF;
}
```

### 15.2 Small Button

```css
.btn-small {
  height: 28px;
  padding: 0 14px;
  font-size: 11px;
  border-radius: 3px;
}
```

### 15.3 Button Rules

- Prefer outline buttons over filled buttons.
- Use thin borders only.
- Keep height compact.
- Avoid large pill buttons.
- Avoid heavy shadows.
- Use pink as the only CTA color.

---

## 16. Borders, Radius, and Shadows

### 16.1 Border Style

The interface uses very thin borders.

```css
--border-thin: 1px solid #F3C6DA;
--border-subtle: 1px solid #F1E1E8;
```

Rules:

- Most borders should be `1px`.
- Use pink-tinted borders for brand areas.
- Use very light neutral/pink borders for forms and category boxes.

### 16.2 Border Radius

The website does not use highly rounded cards. Most elements have small radius, while icons and badges are circular/pill.

| Element | Radius |
|---|---:|
| Product image | 0–4px |
| Product card | 0–4px |
| Buttons | 3–4px |
| Form fields | 2–4px |
| Occasion boxes | 4px |
| Badges | 999px |
| Icon circles | 999px |
| Promo image card | 4–8px |

### 16.3 Shadows

Shadows are minimal or absent.

Recommended shadow only when needed:

```css
--shadow-soft: 0 4px 12px rgba(236, 92, 155, 0.08);
```

Rules:

- Do not use strong card shadows.
- Product cards should not look like floating dashboard cards.
- Use shadows only for subtle depth on promotional images or overlays.

---

## 17. Forms and Inputs

Forms appear in the footer and occasion/category elements.

Recommended input style:

```css
.input {
  width: 100%;
  height: 32px;
  border: 1px solid #F1E1E8;
  border-radius: 3px;
  background: #FFFFFF;
  padding: 6px 10px;
  color: #565656;
  font-size: 11px;
}

.input::placeholder {
  color: #B8AAB1;
}

.input:focus {
  outline: none;
  border-color: #EC5C9B;
  box-shadow: 0 0 0 2px rgba(236, 92, 155, 0.12);
}
```

Rules:

- Inputs should be small and rectangular.
- Border should be thin.
- Focus state should use pink.
- Avoid large material-style inputs.

---

## 18. Iconography

### 18.1 Icon Style

Use simple line icons with rounded strokes.

Recommended icon traits:

- Stroke width: `1.5px–2px`
- Rounded line caps
- Minimal details
- Pink or white on pink circle
- Small size, usually `14–20px`

### 18.2 Icon Usage

- Service section uses icons inside circular pink backgrounds.
- Header uses small cart/search/account icons if needed.
- Badges may use tiny flower/heart/cart icon.
- Footer may use map/contact icons.

Rules:

- Do not use filled heavy icons except very small decorative symbols.
- Do not mix multiple icon styles.
- Keep all icons cute and delicate.

---

## 19. Images and Photography

### 19.1 Product Photography

Product images are the strongest visual content. They are real florist product photos, mostly bouquet photos.

Image rules:

- Use bright natural lighting.
- Use portrait or near-square images.
- Keep flowers centered.
- Avoid dark, dramatic, luxury photography.
- Use realistic shop/handheld bouquet photos.
- Maintain consistent cropping across product grid.
- Avoid over-editing.

### 19.2 Promotional Images

Promotional images may include:

- Florist staff/model
- Flower bouquet banner
- Simple pink graphics
- Brand logo overlay

Rules:

- Keep background soft pink or white.
- Use clean composition.
- Avoid clutter.
- Keep human/model image friendly and approachable.

---

## 20. Component Specifications

### 20.1 Product Card Component

```css
.product-card {
  display: flex;
  flex-direction: column;
}

.product-card__media {
  position: relative;
  aspect-ratio: 1 / 1.18;
  overflow: hidden;
  background: #FDF1F7;
}

.product-card__content {
  padding-top: 10px;
}

.product-card__title {
  font-size: 13px;
  font-weight: 700;
  color: #2D2D2D;
  line-height: 1.35;
}

.product-card__meta {
  margin-top: 3px;
  font-size: 11px;
  color: #686868;
  line-height: 1.4;
}

.product-card__price {
  margin-top: 10px;
  font-size: 12px;
  font-weight: 700;
  color: #2D2D2D;
}

.product-card__action {
  margin-top: 10px;
}
```

### 20.2 Feature Item Component

```css
.feature-item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  align-items: start;
}

.feature-item__icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #F6C3DA;
}

.feature-item__title {
  font-size: 13px;
  font-weight: 700;
  color: #2D2D2D;
}

.feature-item__description {
  margin-top: 4px;
  font-size: 11px;
  line-height: 1.5;
  color: #686868;
}
```

### 20.3 Promo Text Block

```css
.promo-title {
  font-size: 22px;
  font-weight: 700;
  color: #2D2D2D;
  line-height: 1.3;
  margin-bottom: 12px;
}

.promo-copy {
  font-size: 12px;
  line-height: 1.7;
  color: #565656;
  margin-bottom: 18px;
}
```

---

## 21. Responsive Behavior

### 21.1 Desktop

- Header is horizontal.
- Hero logo is large and centered.
- Product grid uses 4 columns.
- Service section uses two main columns.
- Footer uses multiple columns.

### 21.2 Tablet

- Product grid becomes 3 or 2 columns.
- Service section may remain two columns if width allows.
- Promotional sections reduce horizontal gap.
- Hero logo scales down.

### 21.3 Mobile

Recommended mobile changes:

```css
@media (max-width: 768px) {
  .container {
    padding-inline: 16px;
  }

  .hero {
    min-height: 240px;
    padding-block: 44px;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .service-grid,
  .promo-grid,
  .steps-grid,
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .service-items {
    grid-template-columns: 1fr;
  }
}
```

Mobile rules:

- Keep product cards readable.
- Use 2 columns for products when possible.
- Use 1 column for narrow devices.
- Stack promotional image and text vertically.
- Do not reduce product text below 10px.
- Keep buttons easy to tap, minimum height `32px`, ideally `36px` on mobile.

---

## 22. Accessibility Rules

Even though the design is soft and pastel, maintain usability.

Rules:

- Body text should not use very pale pink on white.
- Use dark gray for readable paragraphs.
- Buttons must have sufficient contrast on hover.
- Add visible focus states to links, buttons, and inputs.
- Product images need meaningful `alt` text.
- Do not rely only on color to indicate active states.
- Touch targets should be at least `32px`, preferably `40px` on mobile.

Recommended focus style:

```css
:focus-visible {
  outline: 2px solid rgba(236, 92, 155, 0.55);
  outline-offset: 2px;
}
```

---

## 23. Animation and Interaction

Interactions should be subtle and soft.

Recommended transitions:

```css
transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease, transform 160ms ease;
```

Allowed interactions:

- Button color inversion on hover.
- Product image slight scale on hover.
- Navigation underline color change.
- Carousel fade/slide.
- Badge or icon soft opacity change.

Example product hover:

```css
.product-card:hover .product-image {
  transform: scale(1.025);
}

.product-image {
  transition: transform 220ms ease;
}
```

Rules:

- Avoid aggressive motion.
- Avoid bouncing animations.
- Avoid complex parallax.
- Keep carousel movement calm.

---

## 24. Page Composition Blueprint

A page following this design system should use this order:

1. Top pink info bar
2. Slim navigation bar
3. Decorative heart/scallop divider
4. Hero brand banner with centered logo
5. White product section with centered title and line dividers
6. Product grid, 4 columns desktop
7. Full-width pale pink feature/service section
8. White promotional image/text section
9. White occasions section with compact category boxes
10. Pale pink order steps section
11. Pale pink footer with logo, links, contact, and map

---

## 25. CSS Design Tokens

Use these tokens as the global source of truth.

```css
:root {
  /* Brand */
  --color-primary-pink: #EC5C9B;
  --color-primary-pink-hover: #D94E8D;
  --color-soft-pink: #F9DDEA;
  --color-pale-pink: #FDF1F7;
  --color-blush: #F6C3DA;

  /* Neutral */
  --color-white: #FFFFFF;
  --color-off-white: #FFFBFD;
  --color-text-dark: #2D2D2D;
  --color-text-body: #565656;
  --color-text-muted: #8A8A8A;
  --color-border-light: #F3C6DA;
  --color-border-subtle: #F1E1E8;

  /* Typography */
  --font-sans: "Nunito", "Poppins", "Inter", Arial, sans-serif;

  /* Radius */
  --radius-xs: 2px;
  --radius-sm: 3px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --radius-full: 999px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 80px;

  /* Borders and shadows */
  --border-pink: 1px solid #F3C6DA;
  --border-subtle: 1px solid #F1E1E8;
  --shadow-soft: 0 4px 12px rgba(236, 92, 155, 0.08);
}
```

---

## 26. Implementation Guidelines for AI Agents

When recreating this website style, follow these rules strictly:

1. Use a white and pastel pink color system.
2. Make pink the primary visual identity color.
3. Use compact typography and small UI elements.
4. Use a centered container with large whitespace.
5. Use a 4-column desktop product grid.
6. Use portrait/near-square product images with consistent cropping.
7. Keep product cards simple and mostly borderless.
8. Use outlined pink buttons with small radius.
9. Use thin pink dividers for section titles.
10. Use soft pink full-width sections for service and footer areas.
11. Add cute decorative motifs such as hearts, scallops, dots, and soft stripes.
12. Avoid heavy shadows, dark sections, strong gradients, and large rounded dashboard cards.
13. Keep the mood romantic, feminine, friendly, and gift-focused.
14. Ensure the design feels like a florist boutique, not a generic marketplace.
15. Preserve airy spacing and delicate details.

---

## 27. Do and Do Not

### Do

- Use pastel pink backgrounds.
- Use a large centered logo in the hero.
- Use soft decorative heart/scallop motifs.
- Use real flower photography.
- Use thin pink outlined buttons.
- Use compact product cards.
- Use light line dividers.
- Use small rounded badges.
- Use gentle, readable sans-serif typography.

### Do Not

- Do not use black or dark theme sections.
- Do not use heavy shadows.
- Do not use large bold dashboard-style cards.
- Do not use neon colors.
- Do not use thick borders.
- Do not use aggressive animations.
- Do not make the product grid too dense.
- Do not use overly large typography.
- Do not replace the boutique feeling with a generic e-commerce template.

---

## 28. Sample Page Skeleton

```html
<header class="site-header">
  <div class="topbar">
    <div class="container topbar-inner">
      <div class="brand-mini">Kanina Nara</div>
      <div class="topbar-message">Free delivery / same-day flower information</div>
      <div class="topbar-cart">Cart</div>
    </div>
  </div>

  <nav class="navbar">
    <div class="container nav-inner">
      <a class="nav-link active">Home</a>
      <a class="nav-link">Products</a>
      <a class="nav-link">Class</a>
      <a class="nav-link">Blogs</a>
      <a class="nav-link">About Us</a>
    </div>
  </nav>
</header>

<section class="hero hero-pattern">
  <div class="heart-divider"></div>
  <img class="hero-logo" src="logo.svg" alt="Kanina Nara Florist" />
</section>

<section class="section products-section">
  <div class="container">
    <div class="section-title-wrap">
      <h2 class="section-title">Best Sellers</h2>
    </div>
    <div class="product-grid">
      <!-- Product cards -->
    </div>
  </div>
</section>

<section class="service-section">
  <div class="container service-grid">
    <!-- Service intro and feature items -->
  </div>
</section>

<footer class="footer">
  <div class="container footer-grid">
    <!-- Footer columns -->
  </div>
</footer>
```

---

## 29. Final Design Summary

Kanina Nara Florist should be recreated as a soft pink, white, feminine florist e-commerce interface with delicate decorative details. The design depends on the balance between clean product presentation and cute romantic branding. The most important visual rules are pastel pink dominance, thin outlines, compact typography, centered section titles with pink dividers, simple product cards, real flower photography, and pale pink full-width content sections.
