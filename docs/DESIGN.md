# DESIGN — Audit (2026-11-28) and the "Quiet" design system

This file has two parts. **Part 1** is the audit of every screen as it stood before the
2026-11-28 redesign: what read as generic / AI-generated and what read as unfinished.
**Part 2** is the system that replaced it. Part 2 is the reference for new UI work.

---

## Part 1 — Audit

### Systemic problems (seen on almost every screen)

| # | Finding | Why it hurt |
|---|---------|-------------|
| S1 | **Italic word in the accent color inside headlines** ("the *noise.*", "your *privacy.*") on the landing page and in the reserve funnel. | The most recognisable AI-landing-page tell there is. It's a template move, not a brand. |
| S2 | **Serif display font (Fraunces) on everything:** wordmark, page titles, card titles, stats, legal headings. | A soft serif plus warm paper is the default "tasteful AI" look. Serif app chrome (a "Home" title in Fraunces) makes a social app feel like a blog theme. |
| S3 | **Paper-grain noise overlay** (`body::before` SVG turbulence) plus a beige `#faf6ef` background with a terracotta accent. | Ornament with no job to do. It made every surface slightly muddy and dated. |
| S4 | **A pill "eyebrow" with a coloured dot** ("● No algorithm · No ads · No tracking") above the hero, again on the reserve intro, and a "● Reserved" badge on /welcome. | Generic SaaS-template badge. |
| S5 | **Motion everywhere, and springy:** `fade-up` on every route change (`PageTransition`), `stagger`, overshooting `ease-spring` and `active:scale-90` on every button, icon and nav item. | Navigation felt slow and toy-like. Premium apps answer instantly and save motion for state changes. |
| S6 | **Hand-drawn icon set** (`components/ui/icon.tsx`) with uneven stroke weights, odd filled states, and a home glyph that didn't match the others. | Icons were the most visible "homemade" signal in the chrome. |
| S7 | **Inconsistent shapes:** buttons at 8px radius, "Edit profile" as a pill, selects as pills, settings cards with `rounded-lg` (Tailwind default) next to token radii, and raw `<dialog>`s with different paddings. | Nothing felt like one system. |
| S8 | **Hand-rolled menus, modals and toasts:** outside-click handling copied per component, no focus trap or keyboard navigation in menus, toasts with no enter/exit and no stacking. | Felt like a prototype, and the a11y gaps were real. |
| S9 | **`cn()` didn't merge Tailwind classes**, so `className` overrides lost silently whenever the base class came later in the generated CSS. | Pages patched around it with ad-hoc styling. |
| S10 | **Copy tells:** "Built with intention.", "See what makes it different →", "I want that →", "Three promises, and no fine print.", arrows typed into labels. | Generic marketing voice. |

### Public site

- **Landing (`/`)**: S1, S2, S4 and S5 all at once, with a centred hero, two CTAs and a three-column feature grid. The page never showed the product; the visitor had to imagine it. The footer was "Mazi — Built with intention."
- **Reserve funnel (`/reserve`)**: S1 twice, S4, and an accent-coloured CTA on every step. The progress bar didn't say how many steps were left. Survey chips used accent-tinted fills. The time stats were set in an accent serif. The "Back" buttons were typed arrows.
- **Legal (`/legal/*`)**: serif headings at 48px (S2), bullets as accent dots, and a header with a serif wordmark.
- **Cookie notice**: fine in behaviour, but a heavy card with an accent link.
- **Auth (`/login`, `/signup`, `/forgot-password`, `/reset-password`)**: each page repeated its own header markup, with a serif 36px wordmark and a serif "Welcome back". There was no shared shell and no visual container, and the social buttons were plain outline buttons with no provider marks.

### App

- **Shell**: on mobile, two sticky bars were stacked (the global `MobileHeader` plus each page's `PageHeader`, about 110px of chrome). Settings and the theme toggle were loose icons at the bottom of the sidebar. There was no account menu, no compose button on desktop beyond a nav row, and no tooltips in the collapsed rail. The active nav item used an accent-tinted fill.
- **PageHeader**: serif title.
- **Home feed / post card**: the icons (S6), the hand-rolled options menu (S8), the like count tinted `danger` red, and the meta row wrapping awkwardly ("in Community · 2h").
- **Composer**: the community picker was a native pill `<select>`, the character count was always visible, and the drop target had no visual affordance.
- **Post detail / comments**: an extra divider at the top, an unlabeled hover-only menu that keyboard users couldn't reach, and reply forms that crowded the row.
- **Notifications**: the unread state was a 30% tint plus a red dot, competing with the type badge.
- **Search**: a pill input that didn't match other inputs, and results with no hover or focus rhythm.
- **Profile**: a mixed-shape "Edit profile" pill, stats with uneven weights, and community chips as pills.
- **Followers / following**: OK structurally, with spinners where skeletons belong.
- **Communities**: a native `<select>` filter, every community represented by the same generic icon tile, and a "Discover" label in muted small text.
- **Community detail**: the creator tools sat in a `bg-muted/20 rounded-lg` box with an uppercase "CREATOR" label, and the delete confirmation was a raw `<dialog>` styled differently from every other modal.
- **Settings**: **six switches that did nothing** (the "Notifications" and "Privacy" preference toggles only wrote unused localStorage keys; one even read "When supported…"). There was no Appearance control on mobile, and the section cards used Tailwind defaults.
- **Welcome (reserved)**: S4 and a serif heading.
- **Admin dashboard**: serif stat numbers, an accent-filled "reclaimed hours" banner, and an uppercase micro-label on every stat.
- **404 / error**: a bold sans "mazi" that matched neither the old wordmark nor anything else.

---

## Part 2 — The "Quiet" system

**Principle:** Mazi is a private place to stay close to friends and family. The UI should feel
like a well-made tool, with warm surfaces, precise type and restrained colour. It should feel
instant. The brand shows up in the logo, the palette and the voice, not in ornament.

**Value proposition (public copy):** social media was meant to bring us closer together, not
further apart. Lead with: catch up with your friends and family in five minutes, then get back to
living your life (a feed that ends, nothing random to scroll past); your friends and family, not
strangers; your data never shared or sold; no ads; and small communities. Don't lead with "chronological": it's how the feed works,
not why people join.

### Type
- **Inter** (variable, with the optical-size axis) for all UI and copy. Headlines rely on Inter's display optical size, weight 600 and negative tracking. No italic emphasis.
- **Fraunces** (600) is used **only** for the "mazi." wordmark and the "m." mark (`.brand` / `.brand-dot`, `components/ui/logo.tsx`). Never for headings.
- Scale: page title 17/600 · section title 15/600 · body 15/400 · meta 13 · micro 12. Marketing display: `clamp(2.75rem, 6vw, 4.5rem)`, 600, `-0.04em`.
- Numbers that change (counts, stats) use `tabular-nums`.

### Colour
- The original Mazi palette: warm paper (`#faf6ef`) and rich ink (`#1f1b16`); dark mode is warm ink (`#14110d`) with paper text. There is no grain overlay.
- **One accent** (`--accent`, vermillion) used *only* for the logo dot, the like state, the unread badge and the unread indicator. Primary actions use the foreground colour (ink buttons), not the accent.
- `--danger` is separate and used only for destructive actions and errors.

### Shape & depth
- Radii: inputs, menu items and small cards 10px · cards and panels 14px · dialogs 18px · **buttons are pills**.
- Elevation = a 1px border plus a soft, low shadow. Menus and dialogs use `--shadow-lg`.

### Motion
- No route transitions and no staggered reveals.
- 150ms ease-out for colour and opacity. Press feedback is `scale(0.98)` on buttons only.
- Motion (the `motion` library) is reserved for state changes: the tab indicator (shared layout), the like pop, dialog and menu enter/exit, and toasts. `prefers-reduced-motion` is honoured globally (`MotionConfig reducedMotion="user"` plus the CSS guard).

### Components (all in `components/ui/`)
| Component | Built on |
|-----------|----------|
| `Button`, `IconButton`, `buttonClassName` | local, tokens |
| `Modal` | Radix Dialog plus motion |
| `DropdownMenu` (`Menu*`) | Radix DropdownMenu |
| `Tooltip` | Radix Tooltip |
| `Switch` | Radix Switch |
| `Select` | Radix Select |
| `SegmentedControl` | local, motion shared layout |
| `Tabs` | local, motion shared-layout indicator |
| Toasts (`useToast`) | Sonner (same `toast(message, variant)` API as before) |
| Icons (`icon.tsx`) | Lucide, re-exported under Mazi's names so call sites stay stable |
| `Logo` / `Wordmark` | the original "mazi." wordmark in Fraunces with the vermillion dot |
| `cn()` | `tailwind-merge` |

### Rules of thumb
1. Never colour a word in a headline for emphasis. Use weight or plain copy.
2. If a control doesn't do anything yet, don't ship it.
3. One sticky bar per screen on mobile.
4. Use menus, dialogs and selects from `components/ui/`. Don't hand-roll outside-click logic.
5. Style only through the tokens in `app/globals.css`.
