# DEVLOG — Change log

The running memory of the project. **Every meaningful change gets an entry**, newest first. This is how the next agent (or you, later) knows what happened and why without re-reading the whole diff history.

**How to add an entry:** prepend a new block at the top of the "Entries" section using the template below. Keep it tight — a few lines. Date format `YYYY-MM-DD`. Mark migrations that still need to be applied. When you commit, reference the commit if useful.

```md
## YYYY-MM-DD — Short title
**By:** <agent name / human>
**Summary:** One or two sentences on what changed.
**Changed:** key files
**Why:** The reason / trigger.
**Follow-ups:** anything left open (also add to docs/TODO.md), or "none".
```

---

## Entries

## 2026-11-30 — Last code-review leftovers: comment boxes on iPhone
**By:** Claude (agent)
**Summary:** The comment and reply boxes (`components/comment/comment-list.tsx`) set their own 15px/14px text, so iOS Safari still zoomed in on focus after `fieldClassName` moved to 16px in `13ff14b`. They now use `text-base` on phones and keep 15px/14px from `sm` up. All other fields use `fieldClassName`. Also removed the stale "focus ring 2.2:1" TODO line: `--ring` has been `rgb(31 27 22 / 0.6)` (about 4:1) on main since the review fixes.
**Changed:** `components/comment/comment-list.tsx`, `docs/TODO.md`.
**Why:** Finishing the 2026-11-28 review follow-ups.
**Follow-ups:** Only the invite-only discover/search visibility decision and the dedicated Media query remain from the review.

## 2026-11-29 — Landing glow: no oval edges in Chrome
**By:** Claude (agent)
**Summary:** In Chrome, the warm glow behind the landing preview (and the closing CTA) showed two obvious ovals. Each radial gradient faded linearly to transparent at 70% and relied on `filter: blur(8px)` to hide the edge. Chrome rasterises a filtered, scroll-animated layer at low resolution, so the rim stayed visible. `.land-glow` now uses eased multi-stop gradients with no filter. The alpha stops sit on new RGB channel tokens (`--glow-1-rgb` / `--glow-2-rgb`, e.g. `rgb(var(--glow-1-rgb) / 0.44)`), not `color-mix()`. Tailwind emits a stripped fallback for `color-mix()` (solid colour to the edge, i.e. a hard oval) for older browsers, and plain RGB with alpha needs no fallback. The glow is also slightly stronger than the first fix (mid stops 0.95 / 0.84 / 0.66 / 0.44 / 0.22 / 0.08). The two ellipses are larger and overlap (centres 40%/38% and 62%/64%), and each stays inside its box so nothing is clipped.
**Changed:** `app/globals.css`.
**Why:** User report with a Chrome screenshot.
**Verified:** `next build` passes. The glow renders as one soft light with no edge in the built-in Chromium pane, in dark mode at 1280×800. The built-in pane never showed the bug, and Claude in Chrome wasn't connected, so the fix still needs checking in desktop Chrome (localhost or the Vercel preview on PR #17).
**Follow-ups:** none.

## 2026-11-29 — Landing page: split time-back section, "5 minutes", larger room captions
**By:** Claude (agent)
**Summary:** The user picked layout B from the time-back layout options. On large screens the heading ("Catch up in 5 minutes. / Then go live your life.", now with the numeral) sits in the wider left column. The paragraph sits on the right, bottom-aligned with the heading's last line, behind a hairline. It stacks on smaller screens. The "Other apps" / "Mazi" captions under the two rooms are now Fraunces at about 1.6–1.85rem, up from 15px Inter.
**Changed:** `app/page.tsx`.
**Why:** User feedback.
**Verified:** `tsc`, `eslint`, `next build` pass. At 1189×665 in dark mode, each heading sentence stays on one line, the paragraph's bottom lines up with the heading, and the captions render larger. At 375px there are no single-word last lines and no horizontal overflow.
**Follow-ups:** the hero subtitle and the rooms heading are waiting on copy picks (options given in chat).

## 2026-11-29 — Landing page: time-back layout, no lone last words
**By:** Claude (agent)
**Summary:**
- The "Catch up in five minutes. Then go live your life." section was a two-column grid. The heading wrapped so that "life." sat alone on the last line, and the paragraph floated in the right column. Now the heading spans the full width with each sentence on its own line (each balanced separately), and the paragraph sits directly under it on the same left edge.
- New rule for the whole landing page in `globals.css`: `.landing :is(p, li, dd) { text-wrap: pretty }` and `.landing :is(h1, h2, h3) { text-wrap: balance }`. Together they keep a single word off the last line (this fixed "point." in the Why paragraph).
**Changed:** `app/page.tsx`, `app/globals.css`.
**Why:** User feedback with annotated screenshots.
**Verified:** `tsc`, `eslint`, `next build` pass. Checked at 1211×684 in dark mode and at 375px. A script that finds single-word last lines in every landing paragraph and heading found none, and there's no horizontal overflow. `text-wrap: pretty` works in Chrome, Edge and Safari 26+. Firefox ignores it and wraps normally.
**Follow-ups:** none.

## 2026-11-29 — Landing page: handwritten signatures, founder name, feed preview with days and times
**By:** Claude (agent)
**Summary:**
- The House rules note is signed "The Mazi team" and the founder note "Joe Stauber", both in the handwriting font (`.hand-note`). DESIGN.md now allows `.hand-note` for these two signatures as well as the preview annotations.
- `FOUNDER.name` is set to "Joe Stauber". The note's body is still the draft copy.
- The product preview now matches the app's feed: a "Today" heading over maya's post at 8:14 am and a "Yesterday" heading over dad's post at 6:30 pm. The headings use `.moment` and the times are clock times, instead of "2m" / "25m".
**Changed:** `app/page.tsx`, `docs/DESIGN.md`.
**Why:** User request. They also asked for confirmation that the in-app feed uses day headings and clock times. It does: `InfiniteFeed` groups by day, and `PostCard` gets `timeStyle="clock"` (2026-11-29 character pass).
**Verified:** `tsc`, `eslint`, `next build` pass. Checked `/` in the browser at 1280×800 in light mode: the preview headings and times, the House rules signature, the founder signature.
**Follow-ups:** the founder note copy (TODO, existing).

## 2026-11-29 — Landing page: "two rooms" section, new line above the headline, greeting in the preview
**By:** Claude (agent)
**Summary:** The user picked from the options page.
- **6B, "Room for the people you'd have over.":** a new section after time-back with two same-size round rooms. "Other apps" is packed with ~150 dots and tags (Sponsored, Viral, Suggested for you, Trending, Ad). "Mazi" has eight named faces around "you". It's a server component. The dot positions come from a seeded PRNG at module load, so every render is identical. Each room is `role="img"` with a description.
- **8a:** the glass pill and dot above the headline are gone. It's now plain text: "Early access is open. Save your username now." In open mode it reads "Now open."
- **8d:** the preview header reads "Good morning, alex" (Fraunces, matching the app's greeting) and "2 new". The picker showed "maya", but she's the first poster, so the viewer is "alex" instead.
- 8b (closing CTA body) and 8c (footer) stay as they were, by the user's choice.
**Changed:** `app/page.tsx`, `docs/DESIGN.md`.
**Why:** User picks from the "Mazi Landing Picks" options page.
**Verified:** `tsc`, `eslint`, `next build` pass. Checked `/` against `next start` in light mode at desktop width and at 375px. Both rooms render and stack on phones, with no horizontal overflow.
**Follow-ups:** none new.

## 2026-11-29 — Landing page: serif headings, margin notes, house rules, founder note
**By:** Claude (agent)
**Summary:** The user wanted the public landing page to have more of the old site's character. They picked ideas 1, 2, 3, 5 and 7 from a preview; 6 and 8 are waiting on a choice between variations.
- **Serif headings (1):** the hero headline and every section heading use the new `.display-serif` (Fraunces, `SOFT` 100, no italic).
- **Margin notes (2):** two handwritten notes with drawn arrows around the product preview ("people you actually know. no ads in between." and "and then it just ends"). The font is Caveat, via `next/font` in `app/page.tsx` only, so no other page loads it. The "Opening soon" line above the headline stays as it was, because the user didn't want handwriting there.
- **Preview (3):** the sample feed is down to two posts. The first has a drawn dinosaur backpack as its "photo" (`BackpackDrawing`), and the feed ends with the teacup and "That's everyone. Go enjoy your day." instead of a status bar.
- **House rules (5):** the four-tile "Why" grid is replaced by a taped, signed "House rules" note with five promises: people you follow, no ads, data, communities, leaving with your data. Each is something the app does today. Personal-post visibility is left out on purpose (see TODO).
- **Founder note (7):** a new section before the closing CTA with the DRAFT copy from the preview. The signature shows only "Founder, Mazi" until `FOUNDER.name` is set in `app/page.tsx`.
**Changed:** `app/page.tsx`, `app/globals.css` (`.display-serif`, `.hand-note`, `--tape`), `components/ui/drawings.tsx` (+ `BackpackDrawing`), `docs/DESIGN.md` (landing exception + "say each point once").
**Why:** User request. The landing page felt generic compared to the old site.
**Verified:** `tsc`, `eslint` (0 errors, the 6 existing warnings) and `next build` pass. Checked `/` against `next start` in dark and light at desktop width and at 375px. Headings render in Fraunces and the notes in Caveat, with no horizontal overflow. The only console errors are the existing local-only Vercel Analytics script 404s.
**Follow-ups:** founder copy and name, picks for 6 and 8, and the `hello@mazi.social` inbox (TODO).

## 2026-11-29 — Code-review follow-ups (commit 13ff14b)
**By:** Claude (agent), committing work found uncommitted in the tree
**Summary:** Fixed most of the 2026-11-28 review follow-ups. `profiles:mentionCandidates` and `search:all` skip reserved accounts while scanning, not after `take()`. Reply notifications check that the recipient can still see the post. The composer and avatar upload accept only JPEG/PNG/WebP/GIF (`IMAGE_MIME_TYPES` / `IMAGE_ACCEPT`). The profile Media tab loads more on scroll. Auth forms use `onSubmit`. Passkey, social sign-in, mark-all-read and log out surface errors. Fields are 16px on phones, and the viewport has `viewportFit: "cover"`.
**Changed:** `convex/{comments,profiles,search}.ts`, `app/(auth)/*`, `components/{auth/social-buttons,nav/desktop-nav,notification/mark-all-read-button,profile/profile-tabs,settings/passkey-settings,settings/profile-settings-form,ui/input,post/post-composer}.tsx`, `lib/validators/post.ts`, `app/layout.tsx`.
**Verified:** `tsc`, `eslint`, `next build` pass on the combined tree. The behaviours weren't exercised individually in a signed-in session.
**Migration:** none (no schema change). The `convex/` changes reach production on the next deploy.
**Follow-ups:** Media tab dedicated query, focus-ring contrast (TODO).

## 2026-11-29 — Character pass: greeting, day headings, warmer copy, "That's everyone"
**By:** Claude (agent)
**Summary:** The Quiet redesign read as cold and generic, so ideas 1, 2, 3 and 5 from a previewed set were built to give some warmth back. Fraunces returns only for "human moments" (new `.moment` class, `SOFT` 100).
- **Greeting (1):** Home has no "Home" title any more. On mobile the bar keeps only the mark and the bell. The page opens with a greeting that follows the clock ("Good morning / afternoon / evening, {username}", "Still up, {username}?" after midnight). Under it, a line says who posted today, worked out from the loaded feed, with no new tracking. `PageHeader`'s `title` is now optional.
- **Days, then times (2):** every `InfiniteFeed` groups posts under day headings ("Today", "Yesterday", "Friday · Nov 27", then "November 15"), and posts there show a clock time ("6:12 pm", "12 min ago"). `PostCard` has a new `timeStyle` prop; the post page keeps relative times.
- **That's everyone (5):** Home's end of feed is a card with an ink teacup drawing: "That's everyone. You've seen all N posts since Friday." plus a sign-off that follows the clock. Community and profile feeds keep the plain line, now reading "That's everything".
- **Copy (3):** the composer placeholder is "What's new with you, {username}?". The post toast says "Posted to your profile" or "Shared with {community}". Home empty: "It's quiet in here". Notifications empty: "Nothing new". Back-to-back likes on the same post fold into one row ("mom, dad and priya liked your post"); opening it marks every folded notification read.
- Clock-based wording comes from the new `useClock()` (`useSyncExternalStore`, `null` on the server), so the server's timezone never reaches the UI and hydration doesn't mismatch.
**Changed:** `app/layout.tsx` (Fraunces is now variable, with opsz + SOFT), `app/globals.css` (`.moment`), `app/(protected)/home/page.tsx`, `app/(protected)/notifications/page.tsx`, `app/(protected)/communities/[slug]/page.tsx`, `components/feed/infinite-feed.tsx`, `components/post/post-card.tsx`, `components/post/post-composer.tsx`, `components/notification/notification-item.tsx`, `components/nav/page-header.tsx`, `lib/utils/date.ts`. New: `components/feed/greeting.tsx`, `components/ui/drawings.tsx`, `lib/hooks/use-clock.ts`. Docs: DESIGN (Type + rules 6–8), DECISIONS (D17 amended), ARCHITECTURE, CLAUDE.md.
**Why:** The user wanted Mazi to feel friendlier and more intimate. Previews were shared first and the user picked these four.
**Verified:** `tsc`, `eslint` (0 errors, the 6 existing warnings) and `next build` pass. Checked against `next start` with mock data in a temporary route (now deleted), because there's no signed-in test account. Checked the greeting (it was past midnight, so "Still up"), day headings across midnight, clock times, the end card, and grouped notifications, in dark at desktop width and light at 375px. No horizontal overflow and no hydration errors. Not checked against a real signed-in feed.
**Migration:** none (no Convex changes).
**Follow-ups:** in TODO: the remaining preview ideas (4, 6, 7, 8) and the personal-post visibility question that idea 6 raised.

## 2026-11-29 — Public copy: say each point once
**By:** Claude (agent)
**Summary:** The landing page and reserve funnel repeated the same pitch three or four times. "No strangers / no ads / data never sold" appeared in the hero, the time-back list, the "Why" grid and the funnel's pricing card. The funnel also reused the landing page's headlines word for word. Now each point has one home:
- **Landing:**
  - The hero subtitle is one line ("A private social app for just your friends and family.").
  - The time-back section is now just its headline and one paragraph; the three-card list that restated it is gone.
  - The "Why" intro no longer lists ads and strangers before the grid does. The grid's copy is tightened, and "No ads" now gives the reason: Mazi is paid for by its members.
  - The closing CTA no longer says "spend less time scrolling".
  - The second floating note in the preview now shows an invite-only community instead of a second "caught up" message.
- **Reserve funnel:**
  - Step 0 is a new intro ("Save your place on Mazi.") instead of a copy of the landing hero.
  - Step 1 drops the landing page's "Social media was meant to bring us closer" title.
  - Step 4's title is now the days-a-year figure, and its bullets no longer repeat ads and strangers.
  - Step 5's price card drops the blurb, the feature list and the "Free during testing" badge, all of which repeated earlier steps.
  - Removed the unused `PRICING.testingBanner` and the now-unused `plan.blurb` / `plan.features`.
**Changed:** `app/page.tsx`, `components/reserve/reserve-flow.tsx`, `components/reserve/pricing-cards.tsx`, `lib/reserve/config.ts`, `docs/DESIGN.md` (new "Say each point once" rule).
**Why:** User feedback: too much repeated information on the public site.
**Verified:** `tsc`, `eslint` and `next build` pass. Checked the landing page and funnel steps 0–5 in the browser.
**Follow-ups:** none.

## 2026-11-28 — Landing page: glass surfaces and subtle motion
**By:** Claude (agent)
**Summary:** Gave the public landing page some Apple-style glass and restrained motion, all in CSS (no new deps, page stays a server component):
- **Glass:** new `--glass-*` and `--glow-*` tokens (light + dark) and `.glass` / `.land-glow` classes. The feed preview is now a frosted panel over warm glows, with two floating glass notes ("dad replied to you", "Caught up in 4 min"); the hero badge, the "Why Mazi" button and the closing CTA panel are glass too.
- **Load-in:** the headline rises in word by word, then the copy, buttons, and the preview posts, staggered. The first preview post "gets liked" (heart fills, 14 → 15).
- **Scroll:** sections reveal on a CSS view timeline; the sticky header is transparent at the top and frosts in as you scroll; the floating notes and glow drift slightly (scroll-driven parallax). Smooth scrolling to `#why`.
- **Buttons/cards:** primary CTAs lift 1px and get a light sweep on hover with an arrow nudge; the time-back cards lift; the "Why" cells highlight their icon.
All motion is opt-in under `prefers-reduced-motion: no-preference`; scroll effects sit behind `@supports` and are progressive enhancement. DESIGN.md gains a "Landing exception" under Motion, since the app's own rule is still "no staggered reveals".
**Changed:** `app/page.tsx`, `app/globals.css`, `docs/DESIGN.md`.
**Why:** User asked for subtle, premium-feeling animations and some Apple glass on the landing page.
**Verified:** `tsc`, `eslint`, `next build` pass. Checked in the browser in light and dark, desktop (1280) and mobile (375): load-in, like demo, header frosting, scroll reveals, closing CTA; no horizontal overflow, no console errors. Not checked in Safari or Firefox.
**Follow-ups:** none.

## 2026-11-28 — Merge main (admin panel, SEO, rate limits) into the redesign
**By:** Claude (agent)
**Summary:** Merged `main` into `design/premium-refresh` for PR #15. Kept the redesign's styling and copy, and kept main's behaviour: the admin nav and role provider, paginated reservations, the suspension redirect in the shell, and the SEO metadata and JSON-LD. The design decisions were renumbered **D17** (Quiet system) and **D18** (positioning) because main took D16 for rate limits. Also brought main's SEO copy in line with D18: `lib/site.ts` title and description, `/reserve` metadata, and `app/opengraph-image.tsx`, which had the italic accent "noise." headline and the "no tracking" claim. Removed TODO follow-ups that main had already fixed (upload sweep, precomputed admin stats, image cache item).
**Changed:** `app/(admin)/layout.tsx`, `app/(admin)/admin/reservations/page.tsx`, `components/admin/reservation-dashboard.tsx`, `components/nav/app-shell.tsx`, `app/layout.tsx`, `app/page.tsx`, `app/reserve/page.tsx`, `app/opengraph-image.tsx`, `lib/site.ts`, `package.json` + lockfile, docs.
**Why:** PR #15 conflicted with main.
**Follow-ups:** Main's new admin screens (users, appeals, audit log, communities, handles, announcements) compile against the new UI kit but weren't restyled or viewed. `npm audit` flagged `next` < 16.4.5 and `better-auth` ≤ 1.7.6; both were fixed in PR #16 (next 16.4.6, Better Auth 1.7.29), merged in before this PR.

## 2026-11-28 — Fixes from the project code review
**By:** Claude (agent)
**Summary:** A read-only review of the whole project by four subagents found no access-check bypasses. Fixed the six most important findings:
- **Composer** (`post-composer.tsx`): `onSubmit` instead of `action`, because React 19 reset the form after a *failed* post, dropping the attached file while the preview stayed. Also a ref guard so Ctrl/Cmd+Enter can't double-post.
- **Comments** (`comment-list.tsx`): the same ref guard for top-level comments and replies.
- **Invite links** (`convex/communities.ts`, `invite-panel.tsx`): new links expire after 7 days (`createInviteLink` now returns `{ token, expiresAt }`), and a new moderator-only `revokeInviteLinks` turns off every live link, older never-expiring ones included. The dialog shows the expiry date and has "Turn off all invite links".
- **Login keeps where you were going**: `proxy.ts` now adds `?next=<path>` when it bounces a signed-out visitor, and login/signup (including social and email-verification callbacks) go there afterwards. `lib/hooks/use-next-path.ts` only accepts same-origin paths. Invite links opened while logged out now work after login.
- **Notification spam** (`convex/lib/notify.ts`): like and follow notifications are sent once per actor and target, using the new `notifications.by_actor_user_type_post` index.
- **Invite-only privacy**: the new `canSeeMembers` in `access.ts` means `communities:members` returns nothing to non-members of invite-only communities, and `profiles:byUsername` hides a person's invite-only communities from viewers who aren't members (owners still see their own).
**Changed:** `components/post/post-composer.tsx`, `components/comment/comment-list.tsx`, `components/community/invite-panel.tsx`, `convex/communities.ts`, `convex/profiles.ts`, `convex/lib/access.ts`, `convex/lib/notify.ts`, `convex/schema.ts` (new index only, so no migration), `proxy.ts`, `app/(auth)/login/page.tsx`, `app/(auth)/signup/page.tsx`, `lib/hooks/use-next-path.ts` (new).
**Why:** The user asked for a whole-project code review, then for the top findings to be fixed.
**Follow-ups:** The rest of the review is in `docs/TODO.md` under "Code-review follow-ups". Links created before today never expire on their own; "Turn off all invite links" covers them.

## 2026-11-28 — Original palette + logo restored; public copy repositioned
**By:** Claude (agent)
**Summary:** After previewing the redesign below, the user asked to keep the original warm paper / ink / vermillion palette and the "mazi." wordmark, but to keep Inter. Restored the tokens (light + dark, no grain), the Fraunces wordmark (now the only Fraunces use, via `components/ui/logo.tsx`) and the original `icon.svg` / `apple-icon.png` / `favicon.ico`. Rewrote the public copy around "social media was meant to bring us closer": friends and family, data never shared or sold, no ads, small communities. The "chronological" pitch was dropped (D18). Added the time-back message: the hero now reads "catch up with your friends and family in five minutes, then get back to living your life", and a new landing section ("Catch up in five minutes. Then go live your life.") covers the feed that ends, nothing random to scroll past, and your time back. The funnel's time step and the metadata match. Copy updated in the landing page, metadata, `/reserve` metadata and funnel steps, signup, the `PRICING` plan copy, and the in-app home/communities empty states.
**Changed:** `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/reserve/page.tsx`, `app/(auth)/signup/page.tsx`, `app/(protected)/home/page.tsx`, `app/(protected)/communities/page.tsx`, `app/error.tsx`, `app/not-found.tsx`, `components/ui/logo.tsx`, `components/auth/auth-shell.tsx`, `components/nav/desktop-nav.tsx`, `components/reserve/reserve-flow.tsx`, `lib/reserve/config.ts`, docs (`DESIGN.md`, `DECISIONS.md` D17 amended + D18, `ARCHITECTURE.md`, `CLAUDE.md`, `TODO.md`).
**Why:** User feedback on the preview.
**Follow-ups:** none new.

## 2026-11-28 — Design audit + "Quiet" redesign of every screen
**By:** Claude (agent)
**Summary:** Audited every public and in-app screen for generic or AI-looking design (`docs/DESIGN.md` Part 1). The worst offenders were the italic accent word in headlines, serif chrome, paper grain, the eyebrow pills, springy motion everywhere, hand-drawn icons, and hand-rolled menus and modals. Replaced Editorial Ink with the "Quiet" system (Part 2; D17 supersedes D3): Inter, neutral tokens, ink pill buttons, and an accent kept for the logo, likes and unread state. Rebuilt the primitives on Radix, Motion, Sonner, Lucide and tailwind-merge, then restyled every screen:
- **Landing**: a product preview, the principles, and a closing CTA.
- **Legal**: a sidebar for switching documents.
- **Auth**: a shared `AuthShell`, with provider marks on the social buttons.
- **Reserve funnel**: a step counter, a Radix slider, and step transitions.
- **Shell**: a sidebar with an account menu (profile, settings, appearance, log out) and a New post button, and a single mobile header with the bell.
- **Feed and posts**: post card, composer (Radix community picker, ⌘/Ctrl+Enter to post), comments, notifications, search, and profile.
- **Communities**: monogram avatars, a Manage menu, and an Invite dialog.
- **Settings, admin, 404 and error pages.**

New logo mark, favicon and Apple icon (reverted to the originals in the entry above).
**Fixes found on the way:**
- The base CSS rules (`* { border-color }`, the heading letter-spacing, `:focus-visible`) were unlayered, so they silently beat every Tailwind border-colour and tracking utility. They now live in `@layer base`.
- `cn()` now merges Tailwind conflicts.
- Avatar and monogram hues now use an FNV hash, so similar names no longer share a colour.
- Settings dropped six switches that did nothing (the notification and privacy prefs only wrote unused localStorage keys) and gained a working Appearance control.
- `Button` now defaults to `type="button"`.
**Changed:**
- Styles and layout: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/legal/*`, `app/(auth)/*`, `app/(reserved)/*`, `app/(admin)/*`, most `app/(protected)/*`, and `app/not-found.tsx`, `error.tsx`, `icon.svg`, `apple-icon.png`, `favicon.ico`.
- UI primitives: all of `components/ui/*`, including the new `dropdown-menu`, `select`, `switch`, `checkbox`, `tooltip`, `segmented-control` and `logo`.
- Every component group under `components/`.
- New: `components/providers/ui-providers.tsx`, `components/marketing/site-footer.tsx`, `components/legal/legal-nav.tsx`, `components/auth/auth-shell.tsx`, `components/community/community-avatar.tsx`, `components/reserve/copy-field.tsx`, `lib/utils/hue.ts`.
- Rewritten: `lib/utils/cn.ts`.
- Deleted: `components/nav/mobile-header.tsx`, `page-transition.tsx`, `components/settings/preference-toggle.tsx`.
- Docs: `docs/DESIGN.md` (new), `DECISIONS.md` (D17), `ARCHITECTURE.md`, `CLAUDE.md`, `package.json` (5 dependencies added).
**Why:** User request: the app should feel like a premium, production-ready product, not a generic vibe-coded project.
**Verified:**
- `tsc`, `eslint` (excluding `.claude/`) and `next build` pass.
- Public pages, checked in the browser against the dev backend in light, dark and mobile, including the live username-availability check: landing, the reserve funnel steps 0–6, login, and legal.
- Signed-in screens (home, menus and dialogs, notifications, communities, profile, settings, the account menu): checked only with mock data in a temporary route, now deleted, because no test account was created.
- No schema or Convex changes, and no migration.
**Follow-ups:** in `TODO.md`: a signed-in smoke test of the redesign, real notification preferences, an ESLint ignore for `.claude/`, and an OG image.
## 2026-11-28 — npm audit clean-up: Next.js 16.4.6, Better Auth 1.7 (adapter 0.13)
**By:** Claude (agent)
**Summary:** `npm audit --omit=dev` reported 5 issues: critical `better-auth` ≤1.7.6 (GHSA-965c-763c-88jm, OAuth state usable as a magic link; GHSA-r4xp-prcw-77qf, OAuth proxy; GHSA-q84f-53jg-9ppm, device login), high `@convex-dev/better-auth` ≤0.12.7 (inherits it), moderate `next` 16.0.0–16.4.4 (`use cache` leaks, image-optimizer SVG bypass, Edge cookie exposure, more), and low drizzle/kysely adapter rate-limit races. `@convex-dev/better-auth` 0.13.1 supports better-auth ≥1.7.25, so I upgraded instead of just documenting the issues: `next` + `eslint-config-next` 16.4.3 → 16.4.6 (exact pins kept); `better-auth`, `@better-auth/core`, `@better-auth/passkey` 1.6.33 → ~1.7.29; `@convex-dev/better-auth` ^0.12.5 → ^0.13.1; `@better-auth/utils` ^0.5.1, `better-call` ~1.4.6, `@better-fetch/fetch` 1.3.3 to match. `npm audit --omit=dev` now reports 0. A non-forced `npm audit fix` also cleared a dev-only moderate (minimatch under typescript-eslint), so the full `npm audit` reports 0 too.
**Code changes (from the adapter's 0.12 → 0.13 upgrade guide):** `convex/betterAuth/adapter.ts` exports the new `consumeOne` + `incrementOne` adapter functions; `generatedSchema.ts` regenerated with `npx auth@1.7.29 generate` (adds index `account.accountId_providerId_userId`, optional `jwks.alg`/`jwks.crv`, index `rateLimit.lastRequest`). Nothing in `convex/auth.ts`, `lib/auth-client.ts` or `lib/auth-server.ts` needed changing. We don't call the renamed `auth.api.getToken`/`getJwks`, and we use no `generateId`, `oidcProvider`, `cookieCache`, cross-domain or genericOAuth.
**Changed:** `package.json`, `package-lock.json`, `convex/betterAuth/{adapter,generatedSchema,auth}.ts`, `convex/betterAuth/_generated/component.ts`, docs (SECURITY, DATABASE regen command, TODO).
**Migration:** none. The schema changes add only indexes and optional fields. Pushed to the **dev** deployment with `npx convex dev --once`. Prod gets it on the next normal deploy.
**Verify:** `tsc` clean; `eslint . --ignore-pattern ".claude/**"` 0 errors / 7 warnings (new `no-location-assign-relative-destination` rule in eslint-config-next 16.4.6, tracked in TODO); `next build` clean on the first run (the old "SecurityFatalError" upgrade notice is gone). Against `npm run dev` + the dev deployment through the `/api/auth` proxy: sign-up → 200 and the `onCreate` trigger created a `reserved` profile; sign-in before verification → 403 `EMAIL_NOT_VERIFIED`; wrong password → 401; password-reset request → 200; duplicate username → 400 from the `before` hook; `/api/auth/convex/jwks` serves the key. I couldn't test full sign-in after verification: the dev deployment has `RESEND_API_KEY` set, but Resend rejects the send because the `mazi.social` domain isn't verified (403, already tracked under "Configure Resend"), so the link never arrives. The test left an unverified throwaway user on dev (`audit13577`, `delivered+audit13577@resend.dev`). Passkeys weren't exercised.
**Follow-ups:** lint warnings (TODO, Housekeeping); verify the Resend domain (TODO, existing); next Better Auth bump waits for adapter support of 1.8.

## 2026-10-25 — SEO basics: robots, sitemap, canonicals, link previews, JSON-LD
**By:** Claude (agent)
**Summary:** `/robots.txt` and `/sitemap.xml` didn't exist, and the proxy was redirecting both to `/login`, so crawlers got a login page. Added `app/robots.ts` + `app/sitemap.ts` (public pages only: `/`, `/reserve` or `/signup` by launch mode, `/legal/*`) and let them, plus `/opengraph-image`, through `proxy.ts`. Root metadata now has `metadataBase`, a fuller title/description, Open Graph + Twitter tags; each public page sets its own canonical (`/reserve?ref=…` folds into `/reserve`). New `app/opengraph-image.tsx` (1200×630 brand card). Landing page emits Organization + WebSite JSON-LD so "Mazi" resolves to this site.
**Changed:** `lib/site.ts` (new — canonical origin `https://www.mazi.social`, title, description), `app/{robots,sitemap,opengraph-image}.ts(x)` (new), `app/layout.tsx`, `app/page.tsx`, `app/reserve/page.tsx`, `app/legal/*/page.tsx`, `proxy.ts`, `lib/legal/config.ts` (fallback origin → www).
**Why:** Mazi ranks #2 for "mazi social"; the site was unreadable to crawlers and gave Google no canonical or brand signals.
**Verify:** `tsc`, `eslint` (0 errors), `next build` clean. Against `next start`: robots/sitemap/OG image return 200 without a session (`/home` still redirects); `/`, `/reserve?ref=abc`, `/legal/terms` emit the right canonical, og:*, twitter:* and image tags; JSON-LD present on `/`; OG image checked visually.
**Follow-ups:** Vercel apex redirect 307 → permanent, Search Console + sitemap submit, `sameAs` (TODO, Now); landing FAQ, auth-page noindex, OG font, landing caching (TODO, Later).

## 2026-10-25 — Merge the admin panel batch into main (after the High-findings fixes)
**By:** Claude (agent)
**Summary:** The admin panel batch (commit `4483711`, entry below) was pushed to the `claude/admin-panel-ideas-f8df36` branch after its PR (#10) had already merged, so it never reached `main`. Merged it on top of the High review findings (#12). Conflicts resolved by keeping #12's precomputed, paginated reservation stats/list behind the batch's owner-only checks (`requireOwner`, `OwnerOnly`); `crons.ts` keeps both jobs (upload sweep + suspension expiry); docs keep both sides.
**Fixed in the merge:** `admin:resetProfile` cleared bio/avatar without telling the reservation stats, so the dashboard's "customized" count would drift; it now calls `syncReservationCustomized`.
**Checked:** the batch's only user-callable mutation (`account:submitAppeal`) is already bounded (suspended only, one per suspension, validated text), so it gets no rate limit.
**Verify:** `tsc`, `eslint` (0 errors), `next build` clean; codegen matched the merged `api.d.ts`. On a local anonymous backend: owner reads reservation stats/list; moderator gets "Owners only" for both; dave sets bio (customized 1→2), admin resets it (2→1) and the audit log shows the reset with its reason; `expireSuspensions` and `sweepOrphanedUploads` run; `/admin/reservations` renders under `OwnerOnly` with the full new nav, stats, and paginated table; `/admin/users/[id]` renders.
**Follow-ups:** none new — the backfill (`admin:rebuildReservationStats`) and the batch's own follow-ups (Resend key, moderation legal copy, step-up auth) are in TODO.

## 2026-10-25 — High review findings: docs (H-6), admin stats (H-4), uploads (H-3), rate limits (H-2)
**By:** Claude (agent)
**Summary:** Fixed four of the six High findings from the 2026-10-24 code review (H-1 was the dependency bump; H-5 is left for a product decision, now in TODO).
- **H-6:** README rewritten as an accurate front page; stale `PROJECT_OUTLINE.txt` deleted (everything in it is covered by `docs/`); privacy policy no longer claims "row-level security"; `.env.example` added (and allowed through `.gitignore`).
- **H-4:** the reservation dashboard no longer joins every row to its profile + auth user (it hit Convex's 4,096 index-range limit at ~2,000 reservations). New `reservationStats` singleton + `emailConfirmed`/`customized`/`referralCount` on each reservation, kept in step by signup, the new `user.onUpdate` trigger (email verified), `profiles:update`/`setAvatar`, and erasure (`lib/reservationStats.ts`). `admin:reservationList` is paginated (100 per page, load on scroll); `reservations:mine` counts from the flag instead of per-row auth lookups. `admin:rebuildReservationStats` backfills/repairs.
- **H-3:** `files:sweepOrphanedUploads` (hourly cron) deletes uploads still unattached after a day, walking `_storage` from a cursor in the new `jobState` table; upload URLs are rate-limited per account.
- **H-2:** `@convex-dev/rate-limiter` component with per-account token buckets on post/comment/edit/like/follow/invite/create-community/upload/profile writes (`lib/rateLimit.ts`, limits in SECURITY.md). Recorded as D16.
**Changed:** `convex/{schema,admin,auth,files,posts,comments,communities,follows,profiles,reservations,convex.config,crons}.ts`, `convex/lib/{reservationStats,rateLimit,accounts}.ts`, `app/(admin)/admin/reservations/page.tsx`, `components/admin/reservation-dashboard.tsx`, `lib/reserve/config.ts`, `app/legal/privacy/page.tsx`, `README.md`, `.env.example`, `.gitignore`, `package.json` (+ `@convex-dev/rate-limiter`), docs (CLAUDE, SECURITY, DATABASE, ONBOARDING, SETUP, ARCHITECTURE, DECISIONS D16, TODO).
**Migration:** schema changes are additive (new optional fields, two new tables, one index) — no schema migration. **Data backfill needed:** run `npx convex run admin:rebuildReservationStats` (and `--prod`) once after deploy, or the dashboard only counts new signups.
**Verify:** `tsc`, `eslint` (0 errors), `next build` clean. On a local anonymous backend: backfill populated stats from the existing row; a referred reservation signup updated total/referred/minutes/daily and the referrer's count; email verification bumped `confirmed`; setting/clearing a bio moved `customized` up/down; erasure via Better Auth `delete-user` reversed every counter and the referrer's count; a full rebuild matched the incremental numbers exactly; dashboard rendered live (new referred signup appeared with the top-referrers list); list paginates by cursor; non-admin denied. Rate limit: 10 posts in a row succeeded, the 11th was refused with "You're doing that too often. Try again in 2 minutes." and wrote nothing. Sweep: with the age threshold temporarily set to 0 it deleted only the unattached upload (avatar + both post images kept) and the cursor prevented re-checking; normal threshold restored.
**Follow-ups:** backfill on each deployment (TODO, Now); H-5 decision (TODO, Now).

## 2026-10-25 — Dependency CVE bump (next 16.4.3, zod 4.6.7)
**By:** Claude (agent)
**Summary:** Fixed H-1 from the 2026-10-24 code review. `npm audit` reported 7 vulnerabilities (1 critical: Next.js App Router proxy bypass / SSRF / image-optimizer RCE; high: zod, sharp, postcss, nanoid, source-map-js). Bumped `next` 16.2.10 → 16.4.3 (exact pin kept), `eslint-config-next` 16.1.6 → 16.4.3 to match, `zod` ^4.3.6 → ^4.6.7, and ran `npm audit fix` for the transitive set. `npm audit` now reports 0 (prod and dev).
**Changed:** `package.json`, `package-lock.json`.
**Why:** Critical/high advisories reachable in a default Next deployment; blocks any public deploy.
**Verify:** `tsc` clean; `eslint` 0 errors; `next build` clean; `next start` serves `/`, `/login`, `/reserve`, `/legal/privacy`, and `proxy.ts` still redirects signed-out `/home` + `/api/images/*` to `/login`. Exercised on a local anonymous Convex backend + `next dev` (16.4.3): reserve funnel signup → logged confirm link → `/welcome`; reserved user bounced off `/home`; `setSignupMode` open+promote and `admin:grant`; post with image + @mention (notification written), like/unlike, comment; avatar upload; invite-only community + image post (member 200, non-member 404 on `/api/images`, "Post not found" page); admin Users/Reservations/Audit render, non-admin gets 404; log out / log in (the `window.location` reloads); forgot-password → logged link → reset → log in with new password; account deletion erased profile, notifications, and auth user. **Not exercised:** passkeys, OAuth, data-export download, suspension. The newer `eslint-config-next` adds `no-location-assign-relative-destination`, which warns on 6 deliberate `window.location.href` full reloads after sign-in/out/delete (needed so server layouts see the new cookie) — left as-is.
**Follow-ups:** found while testing, both pre-existing (added to TODO): post images are browser-cached after logout; avatars don't render against a local backend.

## 2026-10-25 — Admin panel batch: user pages, timed suspensions, appeals, roles, communities, handles, launch email
**By:** Claude (agent)
**Summary:** Built 13 admin improvements on top of the first slice.
- **Users:** per-user page `/admin/users/[id]` with history, notes, appeals, created communities, profile reset, and an owner-only, audited email reveal. The list gets an All / New (24h) / Suspended filter and flags very active new accounts.
- **Suspensions:** 24h / 7d / 30d / until restored, lifted by a cron. Suspending signs the user out everywhere, and suspend / restore / appeal / reset / takedown decisions are emailed (plain text, no tracking).
- **Appeals:** one per suspension, filed from `/suspended`, resolved in an admin queue.
- **Admin roles:** `owner` vs `moderator`; owner-only tools are emails, reservations, handles, community removal/transfer, the launch email and CSV export.
- **Communities tab:** metadata only, plus takedown and ownership transfer.
- **Blocked handles:** a built-in list plus admin exact/substring rules, enforced at signup, in the availability check and on rename.
- **Audit log:** action and per-user filters, user links, CSV export.
- **Launch email:** one-time, to everyone who reserved, with a test send first.
- **Polish:** the compact filter control replaces the full-width tabs.
**Backend:** `convex/lib/moderation.ts` (audit, emailOf, revokeSessions, suspendProfile, liftSuspension, notifyByEmail), `convex/lib/handles.ts`, `getAdminRole` / `requireOwner` in `access.ts`, new modules `adminAppeals`, `adminCommunities`, `adminHandles`, `adminAnnouncements`, `crons.ts`. `sendNotice` in `email.ts`. `admin:amIAdmin` → `admin:myRole`; `admin:grant` takes an optional `role`.
**Schema:** `profiles.suspendedUntil?` + index; `adminUsers.role?`; new tables `adminNotes`, `appeals`, `blockedHandles`, `announcements`; `adminActions` gains actions and `by_action` / `by_target_action`. All additive — **no migration**. Existing admins are treated as `owner`.
**Not done:** assigning community moderators from the admin panel — it would override the standing "moderator role is dormant" decision (CLAUDE.md), so it's left for a separate call. Step-up re-auth wasn't requested; tracked in TODO.
**Verify:** `tsc`, `eslint`, `next build` clean. Exercised on a local anonymous Convex backend with owner, moderator, target and reserved test accounts:
- role limits (moderator denied email reveal / reservations / handles / takedown / announcements; nav hides owner tabs)
- appeal → accept (restores + email) and the one-appeal guard; the UI appeal on `/suspended` updated live and acceptance redirected to `/home`
- timed suspension from the UI, plus expiry via the cron function (backdated with a throwaway function, since deleted)
- session revoke (target's sessions 2 → 0, others intact)
- profile reset (bio + random handle)
- blocked handles at signup / availability / rename
- community transfer (member-only) and takedown
- launch email (test send, batch to the verified reserved user, second send refused)
- audit filters + export
Emails were checked in the logs (no Resend key locally).
**Follow-ups:** set `RESEND_API_KEY`; legal copy for moderation; step-up auth; see TODO.

## 2026-10-24 — Admin panel foundation: nav, audit log, Users page with suspend
**By:** Claude (agent)
**Summary:** The admin area now has a tab nav (Users · Reservations · Audit log; `/admin` → `/admin/users`), an append-only audit log, and a Users page (live list, All/Suspended filter, handle-prefix search, suspend with a user-facing reason, restore). Suspension is enforced in `requireViewer`, so every app function fails closed for a suspended account; it keeps data export and lands on a new `/suspended` page showing the reason.
**Backend:** `isAdmin`/`requireAdmin`/`isSuspended`/`requireAccountOwner` moved/added in `convex/lib/access.ts`. New `admin:users`, `searchUsers`, `suspendUser`, `unsuspendUser`, `auditLog`; `grant` and `setSignupMode` now write audit rows too. `account:mySuspension` (new); `exportMyData` allows suspended accounts. Erasure keeps audit rows but unsets their profile links. Schema: `profiles.suspendedAt?`/`suspendedReason?` + `by_suspendedAt`, new `adminActions` table — all optional/new, **no migration needed**.
**Frontend:** `components/admin/{admin-nav,user-admin,audit-log}.tsx`, `app/(admin)/admin/{page,users,audit}`, `app/suspended/page.tsx` + `components/auth/suspended-notice.tsx`; protected/reserved layouts redirect suspended users; `AppShell` redirects live; new `app/(protected)/error.tsx` keeps the shell mounted so that live redirect works when queries start throwing.
**Changed:** `convex/{admin,account,schema}.ts`, `convex/lib/{access,accounts,returns}.ts`, `lib/validators/admin.ts`, the files above, docs (SECURITY, DATABASE).
**Why:** User request — first slice of building out the admin panel.
**Verify:** `tsc`, `eslint`, `next build` clean. Exercised on a local anonymous Convex backend: CLI `setSignupMode`/`grant` audited; admin suspends via the UI (live list update, Suspended filter, `@ADM` search, audit entry with reason); suspended user signs in → `/suspended` with reason, `/settings` redirects, data export works in the browser; `posts:create` / `feed:following` / `admin:users` denied for them; self-suspend refused; restore → back to `/home`; suspension while on `/home` redirects live.
**Follow-ups:** set `legal.contactEmail` (the suspension page shows it for appeals); mention suspension + audit-record retention in the privacy policy / terms; reports queue, content takedown, launch-control page (TODO).

## 2026-10-24 — Vercel Web Analytics (cookieless, redacted)
**By:** Claude (agent)
**Summary:** The Vercel dashboard showed no traffic because `@vercel/analytics` was never installed. Added it, wrapped in `PrivateAnalytics`, whose `beforeSend` drops query strings/hashes (reset/invite tokens, search terms, referral codes) and collapses `/profile/*`, `/communities/*` (except `join`) and `/post/*` to route placeholders. Recorded as D15 (amends D4's analytics clause); disclosed in the privacy policy, cookie notice, and subprocessor list.
**Changed:** `package.json`, `components/providers/analytics.tsx` (new), `app/layout.tsx`, `lib/legal/config.ts`, `app/legal/privacy/page.tsx`, `app/legal/cookies/page.tsx`, `docs/DECISIONS.md`.
**Why:** User request; needed traffic numbers for the deployed site.
**Follow-ups:** after deploy, confirm Web Analytics is enabled for the Vercel project and pageviews appear. Add any new id-bearing route to the redaction list.

## 2026-10-24 — Supabase → Convex + Better Auth + Resend (fresh start)
**By:** Claude (agent)
**Summary:** Replaced Supabase (Postgres + Auth + Storage + RLS) with Convex (data, functions, storage, live queries), Better Auth (email + password with required verification, passkeys, Google/Apple scaffolded), and Resend (auth email). The UI is now reactive. The new backend started empty — no data migrated (the Supabase project was paused; user chose a fresh start).
**Backend (`convex/`):** schema for all former tables (`schema.ts`) with chronological indexes and denormalized counters; one module per area; every Supabase RLS rule re-implemented in `lib/access.ts` and called by every public function (post visibility F5, membership-gated community posts 00006/B, comment visibility F10 + same-post parent 00006/G, owner edits with re-checks 00006/F, targeted invites only from `pending` 00006/E, multi-use links F13, reserved-tier gate 00010/00012, creator-only community admin). Notifications are written server-side only (closes the F11/00006/00009 spoofing class). Better Auth local-install component (`betterAuth/`, generated schema incl. `passkey` + `signupMeta`); `user.onCreate` trigger replaces `handle_new_user` (tier from `appConfig.signupMode`, sanitized survey/referral, username de-dup); `user.onDelete` erases everything (replaces `delete_user`). Password policy enforced in a Better Auth hook; DB-backed auth rate limits. Uploads are validated against stored metadata (`files.claimImage`); **post images are served via `/api/images/[postId]`**, which re-checks visibility as the viewer — closes the "public `post-images` bucket" gap. Return validators on public functions.
**Frontend:** pages that read data are client components on `useQuery` / `usePaginatedList` (convex-helpers pagination over merged index streams for feeds); mutations via `useMutation` with small optimistic overrides. New: `/forgot-password`, `/reset-password`, passkey sign-in + settings, OAuth buttons (shown only when configured), password-confirmed account deletion. `proxy.ts` now checks the Better Auth cookie; server layouts gate by tier via `fetchAuthQuery`. Removed `lib/queries`, `lib/actions`, `lib/supabase`, `app/auth/callback`, `supabase/migrations`, Supabase + nanoid deps.
**Changed:** `convex/**` (new), `lib/auth-client.ts`, `lib/auth-server.ts`, `lib/hooks/use-paginated-list.ts`, `lib/utils/{errors,upload}.ts`, `lib/types/database.ts`, `lib/validators/{comment,post}.ts`, `components/providers/*`, `components/nav/app-shell.tsx`, `components/auth/social-buttons.tsx`, `components/settings/passkey-settings.tsx`, `components/profile/follow-list-page.tsx`, every data-reading page/component, `app/api/{auth,images}/**`, `proxy.ts`, `next.config.ts`, `eslint.config.mjs`, `lib/legal/config.ts` (subprocessors), docs.
**Why:** User request — move to Convex, Better Auth, Resend; go reactive.
**Verify:** `npx tsc --noEmit`, `npx eslint .` (0 errors), `npx next build` all clean. Exercised on a local anonymous Convex backend in the browser: reserve funnel signup → trigger wrote reserved profile + reservation → confirmation link (logged; no Resend key) → signed in at `/welcome`; reserved user redirected off `/home`; `admin:setSignupMode` open + promote; post, like, comment (live counts), create community, admin dashboard, account deletion → all app tables empty. **Not exercised:** image upload, passkeys, OAuth, password-reset email, data export, invites, moderation (see TODO).
**Follow-ups:** create a real Convex project + set env, configure Resend, seed admin, OAuth credentials, captcha, batched deletion, orphaned-upload cleanup (all in TODO).

## 2026-07-23 — Codex review triage: access-tier hardening (00012) + reserve/dashboard fixes
**By:** Claude (agent)
**Summary:** Fixed all 17 findings from an external (Codex) security review of the reservation/access-tier system. Two were critical — reserved users could self-promote and privilege was derived from client metadata.
**DB (`supabase/migrations/00012_reservation_security_hardening.sql`, applied + verified via MCP):**
- **#1 (critical) self-promotion:** a reserved JWT could `PATCH profiles {access_level:'full'}`. Fixed with column-level grants — `revoke insert,update on profiles` + grant only `(username,bio,avatar_url)`. Now even a full user can't write `access_level`. Verified: reserved and full self-promote both **DENIED**; bio edit still allowed.
- **#2 (critical) metadata-driven privilege:** the trigger set the tier from client `raw_user_meta_data.reservation`, so a direct `/auth/v1/signup` without the flag got a `full` account. Added an RLS-locked `app_config.signup_mode`; the trigger derives the tier from it. Verified: a signup with NO reservation metadata during reservation mode → `reserved`.
- **#3 reserved read access:** added **restrictive** SELECT policies gating `has_full_access()` (own-row escape for profiles) on profiles/posts/comments/likes/follows/communities/community_members. Verified: reserved user sees only their own profile (1) + own reservation, 0 communities; full user sees all (unbroken). Restrictive policies avoid reproducing the complex existing quals.
- **#10 remaining writes** + **#5 post-image upload** gated the same way (restrictive update/delete + notification/invite create + `post-images` storage insert).
- **#4 rate limiter redesign:** replaced the caller-parameterized RPC (could set its own max/window/bucket, negative windows, arbitrary keys) with `rate_limit_hit(action, key)` — server-fixed limits, md5-hashed key (no raw IP), global expiry cleanup, fail-open.
- **#6/#12 trigger sanitization:** reasons filtered to a canonical set (no nulls, deduped — verified `["privacy",null,"privacy","bogus"]`→`["privacy"]`), minutes clamped (verified `999999`→`1440`); stats aggregate also defends with `reason is not null` and zero-fills the 5 minute buckets (#16).
- **#8 username case:** added `unique (lower(username))` (availability was already case-insensitive).
- **#9 forged reservations:** dropped the client INSERT policy (trigger is sole writer); trigger drops self-referrals; user-facing `get_referral_count` counts confirmed-only.
- **#17 invite races:** `accept_invite`/`decline_invite` now `SELECT … FOR UPDATE` + conditional `WHERE status='pending'`.
- Re-ran the security advisor: no new issues (RLS-locked tables show benign INFO; only `username_available` + `rate_limit_hit` remain anon by design).
**App (findings 7,11–16):** `/auth/callback` PKCE route (`exchangeCodeForSession`) so confirmation links land a real session on `/welcome` (#7; `emailRedirectTo` now points there, `/auth` public in middleware); reserve action returns the ACTUAL persisted username and only asserts persistence (referral link) when a session is issued, else generic "check your inbox" (#8/#13); try/catch/finally + an "error" username state so the funnel never sticks (#15); shared `passwordSchema` (signup now matches, #14); reserve validator uses a reason enum + slider range (#12); admin list distinguishes error from empty and the table labels truncation honestly + zero-value stats render correctly (#11/#16). New `useOrigin` hook removes setState-in-effect from the referral links.
**Changed:** `supabase/migrations/00012_*.sql` (new), `lib/actions/reserve.ts`, `lib/validators/{auth,reserve}.ts`, `lib/reserve/config.ts`, `lib/queries/admin.ts`, `lib/hooks/use-origin.ts` (new), `app/auth/callback/route.ts` (new), `lib/supabase/middleware.ts`, `app/(auth)/signup/page.tsx`, `components/reserve/{reserve-flow,reserve-panel,invite-panel,referral-share}.tsx`, `components/admin/reservation-dashboard.tsx`, `app/(admin)/admin/reservations/page.tsx`, docs.
**Verify:** `tsc`/`eslint`/`next build` clean; live-DB RLS simulation (set role authenticated + JWT) confirms every tier invariant; trigger sanitization + rate-limiter signature + `app_config` lock confirmed via SQL. **Config still on you:** enable email confirmation + custom SMTP + leaked-password protection; add `NEXT_PUBLIC_APP_URL`; seed the admin; at launch set `app_config.signup_mode='open'` **and** `NEXT_PUBLIC_LAUNCH_MODE=open`.

## 2026-07-23 — Reservations go live: applied 00010, rate limiting, admin dashboard (00011)
**By:** Claude (agent)
**Summary:** Made the reserve funnel actually functional against the live DB, added rate limiting, and built an admin reservations dashboard.
**Live DB (project `hnkvgwizhlbdkugmwtef`, applied + verified via Supabase MCP):**
- **`00010` applied.** Verified: `access_level` added (all existing profiles still `full`); `reservations`/`rate_limits` tables + all functions present; all **6** app-write INSERT policies carry `has_full_access()`. Caught a trap first — the live `accept_invite` was the 00006/E version (`status <> 'pending'`), not 00005's (`not in ('pending','accepted')`), so I fixed the migration to reproduce the live body before applying (avoided reverting the "no rejoin after removal" fix). End-to-end proven by firing the signup trigger with reservation metadata: it creates a `reserved` profile + reservation row; a referred second row counts (referral FK works); and a **direct `insert into posts` as the reserved user is denied by RLS**. All test rows cleaned up.
- **Grant hardening:** Postgres grants EXECUTE to PUBLIC by default, so `has_full_access`/`get_referral_count`/`handle_new_user` were anon-callable. Revoked PUBLIC/anon (kept `authenticated`; `handle_new_user` is trigger-only → revoked all). `username_available` + `rate_limit_hit` stay anon by design. Re-ran the security advisor — no new issues beyond intentional/pre-existing ones.
- **`00011` applied.** Admin dashboard data layer: `admin_users` allowlist (RLS-locked), `is_admin()`, and `admin_reservation_stats()` / `admin_reservation_list()` — SECURITY DEFINER, each raises unless `is_admin()`. Emails (PII in `auth.users`) surface **only** through the admin-guarded list RPC. Guard verified to fail closed.
**Rate limiting:** DB-backed (`rate_limit_hit`, cross-instance, fail-open) folded into `00010`. `reserve()` throttles account creation per IP (5/hr); `checkUsername()` lightly throttles (90/5min). IP from `x-forwarded-for`.
**Reserve UX fixes (found via live test):** the project enforces a password policy (lower+upper+digit) that our schema didn't mirror — aligned `reserveSchema` + the form hint/gate to 8+ chars with upper/lower/digit so users aren't surprised on submit. Added `emailRedirectTo=/welcome` so confirmation links land in the reserved area.
**Dashboard UI:** new `(admin)` route group with an `is_admin` gate + wide chrome; `/admin/reservations` renders `components/admin/reservation-dashboard.tsx` (CSS-only charts, no deps): totals/growth/confirmed/referred/avg-time stat cards, a collective "time reclaimed/yr" headline, 30-day signups bar chart, reason breakdown, time-on-social buckets, referral leaderboard, and the full table with a **copy-all-emails** button for outreach. Queries in `lib/queries/admin.ts`.
**Changed:** `supabase/migrations/00010_*.sql` (accept_invite fix + rate limiter + grant hardening), `supabase/migrations/00011_admin_reservation_dashboard.sql` (new), `lib/actions/reserve.ts`, `lib/validators/reserve.ts`, `components/reserve/reserve-panel.tsx`, `lib/queries/admin.ts`, `components/admin/reservation-dashboard.tsx`, `app/(admin)/…`, docs.
**Follow-ups (TODO):** **seed the first admin** (blocked from doing it myself — a privilege grant needs your explicit OK; one-liner in ONBOARDING.md); decide Supabase email-confirmation on/off + configure custom SMTP before a public push; set `NEXT_PUBLIC_APP_URL` to the prod domain; align the (closed) `signupSchema` password rule too before launch.

## 2026-07-23 — Pre-launch onboarding funnel + username reservation ("early access")
**By:** Claude (agent)
**Summary:** Built the public pre-launch experience: an animated `/reserve` funnel (value-prop panels → "what bothers you about social media" survey → time-slider with an animated "time you could reclaim" counter → placeholder pricing → **reserve your username**) that creates a real but **reserved**-tier account, plus a referral loop ("a free week per friend invited"). Reserved accounts can customize a profile but are locked out of the app **at the RLS layer**. All inside the main app, gated by a launch flag. New doc [`ONBOARDING.md`](ONBOARDING.md).
**DB / RLS (`supabase/migrations/00010_reservations_and_access_tiers.sql`, new — PENDING MANUAL APPLY):** adds `profiles.access_level` (`reserved`|`full`, default `full`); a `reservations` table (survey + referral graph, owner-only RLS, no email); `has_full_access()` and re-creates every "using the app" INSERT policy (posts/comments/likes/follows/create-or-join community) + `accept_invite` to require it — so a reserved JWT can't write via direct PostgREST; `username_available()` (anon) + `get_referral_count()` RPCs; and extends `handle_new_user()` to record reservation metadata (`access_level='reserved'` + reservation row) atomically at signup, independent of email-confirmation/session timing.
**App:** funnel at `app/reserve/` + `components/reserve/*`; reserved area `app/(reserved)/welcome` (+ `/profile`, reusing `ProfileSettingsForm`); `lib/actions/reserve.ts`, `lib/queries/reserve.ts`, `lib/validators/reserve.ts`, `lib/reserve/config.ts` (survey/slider/`RECLAIM_FACTOR`/pricing/`launchMode()`), `lib/hooks/use-count-up.ts`. Gating: middleware makes `/reserve` public + redirects `/signup`→`/reserve` in reservation mode (login stays open); landing CTAs → "Reserve"; `(protected)` layout redirects `reserved`→`/welcome`. Added an `accent` variant to `components/ui/button.tsx`. `Profile` type gained `access_level` (+ new `Reservation` type).
**Why:** Measure real interest and drive urgency before opening the app, without exposing the full product; keep the whole app safely locked behind a launch flag.
**Config:** `NEXT_PUBLIC_LAUNCH_MODE` = `reservation` (default) | `open`. It's a `NEXT_PUBLIC_` var → rebuild after changing.
**Verify:** `npx tsc --noEmit`, `npx eslint .`, `npx next build` all clean. Drove the funnel end-to-end in the browser (intro → survey chips → slider+animated counter → pricing → reserve form): panels/animations work, live username check runs and **fails safe to "already reserved" pre-migration** (RPC absent), `/signup`→`/reserve` redirect and landing CTAs verified, no console errors. **Not exercised:** actual reserve→account→`/welcome` and the RLS lockout — those need `00010` applied on the live DB (manual) + an email-confirmation decision (see below).
**Follow-ups (also in TODO.md):** apply `00010` to the live DB; decide Supabase email-confirmation on/off for the reservation phase; rate-limit/captcha the public reserve endpoint; swap placeholder pricing for real tiers; build the launch-time "grant reserved→full + reconcile free weeks" step.

## 2026-07-15 — Second-opinion review triage (next CVE bump, infinite-list reset, notif binding, a11y)
**By:** Claude (agent)
**Summary:** Reviewed an external (GPT) findings list against the actual code; patched the accurate ones, rejected two with reasons.
**Patched:**
- **`next` 16.1.6 → 16.2.10** (`package.json`). `npm audit` flagged multiple **high** App Router advisories on 16.1.6 — Middleware/Proxy bypass, SSRF via WebSocket upgrades, Server Actions CSRF bypass, cache poisoning, XSS. The bump clears all of them; `npm audit fix` (non-breaking) also cleared a transitive `ws` high. Remaining audit noise = 2 moderate `postcss` advisories **bundled inside next** (only "fix" is a next@9.3.3 downgrade — not taken; build-time-only).
- **Infinite-list state reset** (`lib/hooks/use-infinite-list.ts`). `useState(initialItems)` never re-synced, so a community-filter switch (or profile→profile nav, or `router.refresh()`) kept the old list mounted and load-more appended the new filter's page onto stale rows. Now resets items/cursor when the RSC hands a new `initialItems` reference (stable across client-only re-renders, so load-more is unaffected).
- **Mention-notification post binding** (`supabase/migrations/00009_*.sql`, **applied + verified on the live DB 2026-07-22**). 00006/D bound `type='comment'` to its post, but the `mention`-of-a-comment sub-branch didn't, so a real @mention notification could be relinked to an unrelated `post_id`. 00009 re-creates the policy adding `c.post_id = notifications.post_id` there; `notifyMentions` already sets post_id to the comment's post, so legit inserts pass.
- **Follow revalidation** (`lib/actions/follow.ts`). `revalidatePath("/profile")` matched no route (profiles are `/profile/[username]`), so counts/lists stayed stale. Now revalidates the dynamic profile route + followers/following lists.
- **Composer rejected-file** (`components/post/post-composer.tsx`). Choosing an invalid replacement image revoked the current preview but left the rejected file in the input (submitted, then server-rejected). Now clears the input + preview on rejection.
- **Mention autocomplete Escape/select** (`components/ui/mention-textarea.tsx`). Escape/select didn't cancel the in-flight debounce, so a late response could reopen the dropdown. Now clears the timer and bumps the request id.
- **Tabs keyboard a11y** (`components/ui/tabs.tsx`). Added roving `tabindex` + Arrow/Home/End focus movement and `aria-selected` on the link variant (was a `role="tablist"` with no keyboard model).
- **SETUP.md** listed migrations only through 00005; now lists 00006–00009.
**Rejected (with reason):**
- *"reply-to-reply comments disappear after pagination"* — **not a real bug.** The reply UI parents every reply to `root.id` (`CommentThread.sendReply → onReply(root.id)`), so app data is strictly one level deep and `.in("parent_id", rootIds)` captures all of it. Depth-2 is only reachable via hand-crafted API calls.
- *"post-images bucket is public"* — **accurate but a deliberate deferred item** (TODO). Making it private without rewriting delivery to signed URLs would break every image; it needs its own change, not a one-line patch.
**Changed:** `package.json`, `package-lock.json`, `lib/hooks/use-infinite-list.ts`, `lib/actions/follow.ts`, `components/post/post-composer.tsx`, `components/ui/mention-textarea.tsx`, `components/ui/tabs.tsx`, `supabase/migrations/00009_mention_notification_post_binding.sql` (new, **applied 2026-07-22**), `docs/{SECURITY,DATABASE,SETUP,TODO}.md`.
**Verify:** `npx tsc --noEmit`, `npx eslint .`, `npx next build` all pass on next 16.2.10; `git diff --check` clean. `00009` applied + verified on the live DB (`hnkvgwizhlbdkugmwtef`) via the Supabase MCP connection — the notifications INSERT policy carries the `c.post_id = notifications.post_id` binding in both the `comment` and `mention` branches (recorded in `supabase_migrations`). Runtime not exercised against a live session; spot-check: switch the community feed filter and confirm the list replaces (doesn't append); follow/unfollow updates profile counts; pick a non-image after a valid image in the composer and confirm it's cleared.
**Follow-ups:** private `post-images` bucket still open.

## 2026-07-15 — Pre-merge review fixes (username CHECK, invite-RPC grant, doc drift)
**By:** Claude (agent)
**Summary:** Closed the three residual findings from the pre-merge review of the uncommitted security/pagination/perf work. All non-blocking, all low-severity, but each is a real DB-layer or accuracy gap.
- **`profiles.username` had no DB constraint.** The `^[a-zA-Z0-9_]{3,30}$` rule lived only in Zod (`lib/validators/profile.ts`) + the signup trigger's sanitizer — both bypassable by a direct `PATCH /rest/v1/profiles` on the caller's own row (RLS allows own-row UPDATE). The notification `mention` RLS branch (00005/00006) interpolates `pr.username` into a `~` regex and *asserts* handles are `[a-zA-Z0-9_]` only, with nothing backing it. New migration `00008` adds the `CHECK` (as `NOT VALID` so a manual apply can't fail on any legacy row; still fully enforced on all future INSERT/UPDATE — the actual attack vector). Also fixed the one code path that could emit an out-of-format handle: `ensureProfileForAuthUser`'s collision fallback `u_${nanoid(10)}` (nanoid's default alphabet includes `-`) now strips `-`.
- **`accept_invite(uuid)` grant not re-asserted.** 00005/00006 redefined it via `CREATE OR REPLACE` (which preserves 00004's `revoke public,anon` / `grant authenticated`), so it's correct in practice, but the files aren't self-contained — a fresh create would default EXECUTE to PUBLIC. `00008` re-asserts the grant idempotently (matching what `decline_invite` already does in 00006).
- **Doc drift.** `SECURITY.md` still called the 00006 audit fixes "(needs manual apply)" though `DATABASE.md`/`TODO.md` record 00005–00007 applied+verified 2026-07-15. Corrected, and documented the new `username` `CHECK` in `SECURITY.md` (policy map + input-validation section) and `DATABASE.md` (migration table, `profiles` section, live-DB state).
**Changed:** `supabase/migrations/00008_username_check_and_grants.sql` (new, **pending manual apply**), `lib/queries/profiles.ts` (nanoid fallback), `docs/SECURITY.md`, `docs/DATABASE.md`, `docs/TODO.md`.
**Why:** Back the notification-regex security assumption at the DB, make the invite-RPC ACL self-contained, and keep the docs honest about applied state.
**Verify:** `npx tsc --noEmit`, `npx eslint .`, `npx next build` all pass; `git diff --check` clean. Migration `00008` **applied + verified on the live DB (`hnkvgwizhlbdkugmwtef`) via the Supabase MCP connection 2026-07-15**: constraint `profiles_username_format` present (`NOT VALID`), a rollback-tested off-format `UPDATE` is rejected with `check_violation`, and `accept_invite(uuid)` EXECUTE is `authenticated`-only (not `public`/`anon`). Pre-apply the live `profiles` table had 6 rows, 0 off-format — so `NOT VALID` can be upgraded any time with `ALTER TABLE public.profiles VALIDATE CONSTRAINT profiles_username_format;` (kept `NOT VALID` here to match the committed migration file).
**Follow-ups:** none new. Still open elsewhere: private `post-images` bucket; drop redundant single-column indexes after prod review. Uncommitted at time of writing.

## 2026-07-15 — Performance pass (memoized user reads, parallelized reads, leaner payloads)
**By:** Claude (agent)
**Summary:** Shipped the remaining confirmed performance items with minimal behavior change and no new deps.
- **Request-memoized user reads.** New `getAuthUser` and a rewritten `getCurrentUser` are wrapped in React `cache()` (per-request only — no cross-request cache of session/RLS data). The protected layout now reads `getAuthUser()` once and runs `Promise.all([getCurrentUser(), getUnreadCount(user.id)])`, so the layout **and** the page it wraps share a single `getUser()` + single `profiles` read (was one of each in the layout *and* again in the page = 2×), and the unread count overlaps the profile read instead of following it.
- **Parallelized independent reads.** Profile / followers / following pages load viewer + viewed profile together; the post-detail page loads the post and its first comment page together; `createComment` reads post-author + parent-author in parallel and fires its comment-notification inserts alongside the mention fan-out. Authorization-dependent steps stay sequential; notifications stay best-effort.
- **Leaner embedded selects.** Replaced `author:profiles!author_id(*)` / member `profile(*)` / notification actor `select("*")` with `(id, username, avatar_url)`, and follower/following lists with `(id, username, avatar_url, bio)` — the exact rendered fields, dropping `bio`+`created_at` (and more) from every feed/comment/member/notification row. Added `ProfileRef` / `ProfileListItem` types; `PostWithAuthor.author`, `CommentWithAuthor.author`, `CommunityMemberWithProfile.profile`, `NotificationWithActor.actor`, and `UserPage` now use them.
- **Mention search fan-out fixed.** `MentionTextarea` stored each debounce cleanup but discarded it, so fast typing fired one `profiles` query per keystroke. Now the timer lives in a ref, is cleared before each schedule and on unmount/close (request-ID guard kept); the lookup also selects only `(id, username, avatar_url)`.
- **Server-rendered settings data.** The settings menu email and the edit-profile initial profile are now server-rendered (`getAuthUser` / `getCurrentUser`) and passed in as props; removed the browser `auth.getUser()` + `profiles` round trips (`SettingsMenu` no longer uses the browser client; edit-profile form split into a server page + new `profile-settings-form.tsx` client leaf).
- **Long-feed rendering.** `PostCard` is `React.memo` (a "load more" append no longer re-renders every mounted card) and each card's `<article>` uses `content-visibility:auto` + `contain-intrinsic-size:auto 320px` so off-screen cards skip render/layout. Chose this over evicting loaded pages (which breaks scroll-up) and over a static/interactive server-client split of the card (inline edit + image double-tap-like entangle the "static" body — a broader redesign, deliberately deferred).
**Changed:** `lib/queries/profiles.ts` (cache, `getAuthUser`, narrowed follower/following), `lib/queries/{feed,posts,communities,notifications}.ts` (narrowed selects), `lib/types/database.ts` (`ProfileRef`/`ProfileListItem`), `lib/actions/comment.ts` (parallel notif reads/writes), `app/(protected)/layout.tsx`, `app/(protected)/{profile/[username],profile/[username]/followers,profile/[username]/following,post/[id]}/page.tsx`, `app/(protected)/settings/page.tsx`, `app/(protected)/settings/profile/page.tsx`, `components/settings/settings-menu.tsx`, `components/settings/profile-settings-form.tsx` (new), `components/ui/mention-textarea.tsx`, `components/post/post-card.tsx`, `components/profile/user-list.tsx`, `docs/TODO.md`. No schema/migration change.
**Why:** Close the open "Reduce redundant reads / personalized payload / parallelize / mention fan-out" TODO items without weakening RLS/authorization or best-effort notifications.
**Verify:** `npx tsc --noEmit`, `npx eslint .` (0 problems), and `npx next build` all pass. Runtime not exercised against a live session (no local auth) — lean on typecheck/build + user spot-checks. Spot-check suggestions: mention autocomplete fires one request per pause (Network tab); a growing feed doesn't re-render old cards (React Profiler); settings + edit-profile show data on first paint; comment on a post that @mentions the post author still yields exactly one notification (no double-up).
**Follow-ups:** none new. Still open elsewhere in TODO: private `post-images` bucket; drop redundant single-column indexes after prod review. Uncommitted at time of writing.

## 2026-07-15 — Mazi wordmark favicon
**By:** OpenCode (agent)
**Summary:** Added a scalable favicon based on the supplied Mazi mark: rounded warm-paper tile, black serif m, and vermillion period. Generated matching ICO and Apple touch-icon fallbacks from that source.
**Changed:** `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`; removed the unselected `public/favicon-options.svg` preview; `docs/DEVLOG.md`; `docs/TODO.md`.
**Why:** Establish a browser icon consistent with the selected Mazi wordmark and Editorial Ink identity.
**Follow-ups:** none.

## 2026-07-14 — Keyset pagination for every growing collection (migration 00007)
**By:** Claude (agent)
**Summary:** Replaced unbounded list reads and timestamp-only feed cursors with opaque `(created_at, id)` keyset pagination across the app; feeds stay strictly reverse-chronological and all reads stay behind RLS. New `lib/utils/cursor.ts` encodes an opaque base64url `created_at|id` token and emits the lexicographic PostgREST `.or()` predicate (`created_at.lt.T,and(created_at.eq.T,id.lt.ID)` for desc, `.gt` for asc), paired with `.order(created_at).order(id)` and a `LIMIT n+1` "is there more?" probe — so rows sharing a boundary timestamp are never skipped or duplicated. New shared client hook `lib/hooks/use-infinite-list.ts` (callback-ref sentinel → survives tab mount/unmount, re-arms per page). **Paginated:** following feed + communities feed (`lib/queries/feed.ts`), profile posts + post comments (`lib/queries/posts.ts` — comments page by *root*, each root's direct replies loaded with it so threads stay intact), community posts + members (`lib/queries/communities.ts`), followers/following (`lib/queries/profiles.ts`). **Completed the `/communities` feed:** it now renders `InfiniteFeed` with a working load-more (was first-15-only). **Redundant-read cuts:** `getCommunities` counts via an embedded `community_members(count)` aggregate instead of transferring every member row; the communities page passes the member ids it already read into `getCommunitiesFeed` (no second `community_members` query on that request); follow-state lists use a bounded `getFollowedSubset(ids)` instead of loading the caller's entire follow set. Load-more server actions live in the new `lib/actions/pagination.ts` (+ the two feed ones in `lib/actions/feed.ts`). Migration `00007_pagination_indexes.sql` adds the composite indexes for these shapes. Did **not** add any cross-request cache for cookie-bound RLS reads.
**Pagination API changes (for consumers):** `getFollowingFeed` / `getCommunitiesFeed` / `getPostsByUser` / `getCommunityPosts` / `getPostComments` / `getCommunityMembers` / `getFollowers` / `getFollowingProfiles` now return `Page<T> = { items, nextCursor }` and take an optional trailing `cursor`. `getCommunitiesFeed(userId, filterId?, cursor?, memberIds?)` gained `memberIds` to skip its membership re-read. Added `getPostCountByUser` (profile header/tab total) and `getFollowedSubset`; removed `getFollowingIdSet`. `getCommunitiesFeed`'s load-more action arg order is now `(communityId, cursor)` for `.bind`. New `Page<T>` / `UserPage` types in `lib/types/database.ts`. Client components (`InfiniteFeed`, `ProfileTabs`, `CommunityTabs`, `UserList`, `CommentList`) now take `initial*` + `initialCursor` + a `loadMore` action prop.
**Indexes added (00007, pending manual apply):** `posts(author_id, created_at desc)`, `posts(community_id, created_at desc)`, `comments(post_id, created_at)`, `comments(author_id)`, `community_members(community_id, created_at)`, `follows(following_id, created_at desc)`, `follows(follower_id, created_at desc)`, `notifications(user_id, created_at desc)`. Index-only ADDs; the composites supersede several `00001` single-column indexes (dropping the redundant ones is deferred to a prod `pg_stat_user_indexes` review — see TODO).
**Changed:** `lib/utils/cursor.ts` (new), `lib/hooks/use-infinite-list.ts` (new), `lib/actions/pagination.ts` (new), `supabase/migrations/00007_pagination_indexes.sql` (**applied to the live DB 2026-07-15**, see below), `lib/queries/{feed,posts,communities,profiles}.ts`, `lib/actions/feed.ts`, `lib/types/database.ts`, `components/feed/infinite-feed.tsx`, `components/profile/{profile-tabs,user-list}.tsx`, `components/community/community-tabs.tsx`, `components/comment/comment-list.tsx`, `app/(protected)/{home,communities,communities/[slug],post/[id],profile/[username],profile/[username]/followers,profile/[username]/following}/page.tsx`, `docs/DATABASE.md`, `docs/TODO.md`.
**Applied (2026-07-15, live Mazi project `hnkvgwizhlbdkugmwtef`, via Supabase MCP):** On inspection the live DB had only `00001`–`00004`; `00005`/`00006` were still unapplied. Applied, in order and at the user's request: **`00007`** (8 pagination indexes — all verified in `pg_indexes`), then the two pending security migrations **`00005`** (F10–F13) and **`00006`** (A–G). Post-apply verification confirmed all now active: `decline_invite` + `accept_invite` present, `comments_parent_integrity` trigger present, comment/like visibility insert policies, owner UPDATE policies on posts & comments, the tightened notification insert policy, the dropped `"Invitee can update invite status"` policy, and the avatar Storage UPDATE `WITH CHECK`. `supabase_migrations` was previously empty (schema had been applied by hand); these three now appear there. Security advisor after apply: only pre-existing/by-design warnings — public `avatars`/`post-images` bucket listing (already a TODO), the intended invite/delete SECURITY DEFINER RPCs (granted to `authenticated` on purpose), trigger functions `handle_new_user`/`enforce_comment_parent_integrity` callable via RPC (benign — Postgres rejects direct calls to trigger functions), and Auth leaked-password protection disabled (auth config, not schema).
**Why:** Stop server + client memory growing with the data (feeds, profiles, community members, comment threads, follow lists) and close the timestamp-cursor gap where two posts sharing a `created_at` at a page boundary could be skipped.
**Verify:** `npx tsc --noEmit`, `npx eslint .` (exit 0), and `npx next build` all pass. Cursor logic exercised in isolation (`lib/utils/cursor.ts`): base64url round-trips a real `…+00:00` timestamp, url-safe token, null/garbage cursors → first page, correct desc/asc `.or()` strings, `LIMIT n+1` → next-cursor set / exact-page → null. Runtime list scrolling not exercised against a live session (no local auth); lean on build/typecheck + user spot-checks. Known minor limitation: the profile Media tab derives from loaded posts (grows as the Posts tab scrolls).
**Follow-ups:** `00005`, `00006`, `00007` are all applied to the live DB (above). Because the RLS changes can't be smoke-tested locally (no auth), spot-check on the live app: post to a community you're a member of vs one you aren't; comment/like on a public-community post; decline an invite (now via `decline_invite`); edit your own post/comment; a reply must stay on the same post. Still open (TODO): `getCurrentUser` request-scoped `cache()` + parallel unread-count; drop the now-redundant single-column indexes after prod review; make `post-images` a private bucket. Code uncommitted at time of writing.

## 2026-07-14 — Application correctness fixes (export, optimistic state, markup, lint)
**By:** Claude (agent)
**Summary:** Fixed the confirmed non-migration correctness defects. (1) **GDPR export** — `exportMyData` now fails safely (surfaces the first query error via `mapSupabaseUserMessage` instead of turning failures into empty arrays) and includes the previously omitted `notifications`, `invites_sent`, `invites_received`, and `communities_created`. (2) **Optimistic comments** — `createComment` returns the persisted `{ id, created_at }`; `CommentList` swaps the `temp-*` item for it in both `submitTopLevel` and `addReply`, so a new comment is immediately editable/deletable/replyable without reload. (3) **Like errors** — `toggleLike` now surfaces the DELETE error; `PostCard.applyLike` rolls back on a resolved `{ error }` (not only on a thrown rejection). (4) **Composer** — `PostComposer` requires non-empty text before submit, matching `createPostSchema` (no more image-only submit that fails after upload). (5) **Markup/a11y** — home CTAs became `Link`s styled by a new exported `buttonClassName` (no `<a><button>` nesting); the post body no longer wraps `RichText` in a `Link` (timestamp is the post link, so mention links aren't nested anchors); the post image is a `<button aria-label>` (keyboard Enter/Space likes via `e.detail === 0`; pointer keeps double-tap). Added `aria-label`s to the invite-username input, community name/description, composer community select, and preference switches, and associated the community privacy `<select>` with its label. (6) **Lint gate restored** — `join/page.tsx` derives the no-token error (only async setState left in its effect); `cookie-notice.tsx` / `preference-toggle.tsx` / `theme.tsx` read localStorage & `matchMedia` via `useSyncExternalStore` (theme derives `resolved`, effect only writes the DOM class, first-commit guarded so the pre-paint script isn't fought during hydration); `search-view.tsx` moved all setState into its debounce timers; unused `currentUser` prop removed from `CommentRow`.
**Changed:** `lib/actions/account.ts`, `lib/actions/comment.ts`, `lib/actions/post.ts`, `components/comment/comment-list.tsx`, `components/post/post-card.tsx`, `components/post/post-composer.tsx`, `components/community/invite-panel.tsx`, `components/community/create-community-form.tsx`, `components/settings/preference-toggle.tsx`, `components/legal/cookie-notice.tsx`, `components/search/search-view.tsx`, `components/ui/theme.tsx`, `components/ui/button.tsx` (new `buttonClassName` export), `app/(protected)/home/page.tsx`. No schema/migration change.
**Why:** Close the July 14 review's confirmed application-layer defects (data-portability completeness, optimistic-UI regressions, error handling, invalid/inaccessible markup) and get `npx eslint .` back to zero problems.
**Verify:** `npx eslint .` → clean. `npx tsc --noEmit` + `npx next build` passed for this changeset in isolation. (Heads-up: a separate in-progress pagination change — new `lib/actions/pagination.ts`, `lib/utils/cursor.ts`, `Page<T>` return types across `lib/queries/*` — was landing in the working tree concurrently and left shared feed/consumer pages mid-migration; those files are **not** part of this change.)
**Follow-ups:** none for these items. Runtime paths (comment post, like toggle, export download, theme toggle) not exercised against a live session — no local auth — so lean on typecheck/build/lint plus the user's spot-checks.

## 2026-07-14 — RLS / integrity audit fixes (migration 00006)
**By:** Claude (agent)
**Summary:** New migration `00006_rls_integrity_fixes.sql` closes the seven confirmed July 14 RLS/integrity defects: (A) `community_invites` metadata is now immutable to clients — dropped the broad invitee UPDATE policy and moved decline to a narrow `decline_invite` SECURITY DEFINER RPC, so a named invitee can no longer PATCH `community_id`/token/status and `accept_invite()` into a different private community; (B) `posts` INSERT now requires membership when `community_id` is set; (F) added the missing owner UPDATE policies for `posts` (WITH CHECK re-checks membership) and `comments` (WITH CHECK mirrors the F10 post-visibility predicate); (G) added trigger `comments_parent_integrity` requiring `parent_id` to share `post_id` and rejecting self-parenting; (D) tightened the notifications `comment` branch to bind `comment_id.post_id = post_id`; (E) `accept_invite` accepts targeted invites only from `pending` (no rejoin after removal); (C) avatar Storage UPDATE now carries a WITH CHECK repeating the path/extension/MIME raster checks (avatar upsert replaces via UPDATE, which previously skipped them). Code: `declineInvite` now calls the `decline_invite` RPC instead of a direct UPDATE.
**Changed:** `supabase/migrations/00006_rls_integrity_fixes.sql` (**needs manual apply, after 00005**), `lib/actions/community.ts` (declineInvite → RPC), `docs/SECURITY.md`, `docs/DATABASE.md`, `docs/TODO.md`. `lib/types/database.ts` unchanged (no table/column shape change; Supabase clients are untyped so the new RPC needs no generated type).
**Why:** Close the private-community access + integrity gaps documented in the July 14 review before further feature work; RLS is the real boundary since the browser calls PostgREST directly.
**Verify (direct authenticated PostgREST / RPC, not just UI):**
- A (invite tamper): as invitee, `PATCH /rest/v1/community_invites?id=eq.<id>` setting `community_id` → **0 rows / blocked** (no UPDATE policy). `rpc/decline_invite` on your own pending targeted invite → declined; on a token invite or someone else's → error.
- B (community post): `POST /rest/v1/posts` with a `community_id` you're **not** a member of → **blocked**; as a member → **succeeds**; `community_id = null` → succeeds.
- C (avatar XSS): upsert `PUT` to `avatars/<uid>/avatar.svg` (or `metadata.mimetype = image/svg+xml`) → **blocked**; `avatar.png` as image/png → succeeds.
- D (notif binding): `POST /rest/v1/notifications` type=`comment` with `comment_id` from post P1 but `post_id` = P2 → **blocked**; a genuine comment notification (comment on the same post) → succeeds.
- E (rejoin): accept a targeted invite, leave/get removed, call `rpc/accept_invite` again → **error** (status is `accepted`, not `pending`). Token-link second-person accept → still succeeds.
- F (edits): `PATCH /rest/v1/posts` / `comments` on your own row → **succeeds**; on another user's row → **0 rows**.
- G (parent integrity): `POST /rest/v1/comments` with `parent_id` on a different `post_id`, or `parent_id = id` → **error**; a same-post reply → succeeds.
**Follow-ups:** Apply `00005` then `00006` in the Supabase SQL editor and run the matrix above. Still open (separate TODO items): make `post-images` a private bucket; optional friendlier `createComment` parent pre-check; the pre-existing lint errors. Uncommitted at time of writing.

## 2026-07-14 — Performance and redundancy audit documented
**By:** OpenCode (agent)
**Summary:** Audited database query shape, server request flow, RSC payloads, client hydration, and redundant indexes. Confirmed unbounded collection reads, an incomplete community feed, duplicated user/membership reads, stale mention-search timers, avoidable serialized work, over-fetched profile fields, and index follow-ups; added implementation criteria without changing runtime behavior.
**Changed:** `docs/DEVLOG.md`, `docs/TODO.md`, `docs/DATABASE.md`
**Why:** User-requested optimization review, with emphasis on safe RLS-aware improvements rather than cross-user caching.
**Follow-ups:** Ship pagination and its composite indexes together; capture an authenticated production-like benchmark baseline after the data-shape fixes.

## 2026-07-14 — Full code review findings documented
**By:** OpenCode (agent)
**Summary:** Audited migrations/RLS, server actions and queries, routes, and components. Confirmed one critical and five high-severity access/privacy defects plus integrity, export, client-state, semantic, and lint issues; recorded remediation acceptance criteria without changing application behavior.
**Changed:** `docs/DEVLOG.md`, `docs/TODO.md`, `docs/SECURITY.md`, `docs/DATABASE.md`
**Why:** User-requested full project review; the browser can directly invoke Supabase APIs, so RLS gaps must be tracked before further feature work.
**Follow-ups:** Create and manually apply a new `00006` migration for the documented RLS fixes after `00005` is applied; run direct PostgREST regression checks and restore a clean lint gate.

## 2026-07-14 — Project docs system established
**By:** Claude (agent)
**Summary:** Added `CLAUDE.md` (agent entry point / working rules) plus the `docs/` set: `DEVLOG.md` (this log), `TODO.md` (backlog), `ARCHITECTURE.md`, `SECURITY.md`, `DATABASE.md`, `DECISIONS.md`, `SETUP.md`. All cross-linked; `CLAUDE.md` routes agents to the right one. Verified no secrets are tracked and all docs use placeholder config only. Flagged `README.md` / `PROJECT_OUTLINE.txt` as partially stale.
**Changed:** `CLAUDE.md`, `docs/*.md`
**Why:** Keep the project organized and give coding agents a consistent, self-documenting workflow.
**Follow-ups:** Reconcile / slim stale `README.md` + `PROJECT_OUTLINE.txt` against the new docs (tracked in TODO).

## 2026-07-14 — Whole-project code review + fixes (migration 00005)
**By:** Claude (agent)
**Summary:** Reviewed the whole project and fixed six findings. New migration `00005_review_fixes.sql`: (F10) gate comment/like INSERT RLS on post visibility; (F11) constrain notification INSERT to real relationships (closes actor/target spoofing residual from F6); (F12) make the signup username trigger collision-tolerant; (F13) make tokened invite links multi-use while targeted invites stay single-use. Code: deduped `getCommunityPosts` through `enrichPosts`, and moved like/comment counts into the DB via PostgREST embedded aggregates (`likes(count), comments(count)`) so `enrichPosts` only queries the caller's own likes.
**Changed:** `supabase/migrations/00005_review_fixes.sql` (**needs manual apply**), `lib/queries/feed.ts`, `lib/queries/posts.ts`, `lib/queries/communities.ts`
**Why:** Close the gaps found in review; reduce feed query cost.
**Follow-ups:** Apply `00005` in the Supabase SQL editor. After applying, smoke-test that (a) like/comment/follow still create notifications under the tighter F11 policy, and (b) a shared invite link works for a second person. Moderator promote path left for later (see TODO). Uncommitted at time of writing.

## 2026-06-03 — Upload + profile + storage RLS fixes
**By:** human (commit `dd9a807`)
**Summary:** Fixed upload format rejection, profile staleness after edits, and tightened storage RLS.
**Changed:** `supabase/migrations/00004_security_hardening.sql`, upload/profile paths.
**Why:** Bugs + storage hardening follow-up.
**Follow-ups:** none recorded.

## 2026-06-01 — Security hardening (migration 00004)
**By:** human (commit `c1cc335`)
**Summary:** Broad RLS hardening: membership-gated reads for community content, removed world-readable invite tokens (moved to `SECURITY DEFINER` RPCs `get_invite_by_token` / `accept_invite`), dropped redundant `profiles.email`, notification actor check, storage path + MIME enforcement, locked function `search_path`, DB-level content length limits.
**Changed:** `supabase/migrations/00004_security_hardening.sql`, invite server actions.
**Why:** Addressed an audit (findings F1–F9).
**Follow-ups:** F6 left a residual (notification `user_id` spoofable) — later closed by F11 in `00005`.

## 2026-06-01 — "Editorial Ink" UI overhaul + mentions/replies + legal (migrations 00002, 00003)
**By:** human (commit `8467841`)
**Summary:** Redesigned the UI to the "Editorial Ink" identity (warm paper, ink, vermillion accent, Fraunces + Hanken Grotesk). Added @mentions and nested comment replies (`00002`), account deletion + data export for GDPR/CCPA (`00003`), and legal pages (`/legal/*`) with signup consent + age gate.
**Changed:** `app/globals.css`, `app/layout.tsx`, many components, `supabase/migrations/00002_mentions_and_replies.sql`, `00003_account_deletion.sql`, `app/legal/*`, `lib/legal/config.ts`.
**Why:** Bolder brand direction + compliance for a global (EU+US) audience.
**Follow-ups:** Legal copy is template text — needs counsel review; entity/contact placeholders in `lib/legal/config.ts` to be filled.

## 2026-03-24 — Full app build (migration 00001)
**By:** human (commit `944bb50`)
**Summary:** Built the full MVP: auth, profiles, chronological feed, posts/comments/likes/follows, communities + invite flow, notifications, search — Next.js + Supabase with RLS from the start.
**Changed:** most of `app/`, `components/`, `lib/`, `supabase/migrations/00001_schema.sql`.
**Why:** Recode the prototype into a working platform.
**Follow-ups:** became the base for the redesign + hardening above.

## 2026-03-15 — Initial commit
**By:** human (commit `2b7b5c1`)
**Summary:** Create Next App scaffold.
