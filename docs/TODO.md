# TODO — Backlog

Future work, deferred items, and known gaps. **Check here before proposing new work** — it may already be tracked or deliberately deferred. When you finish something, check it off and log it in [`DEVLOG.md`](DEVLOG.md). When you discover or defer something, add it here with enough context to act on later.

Priority buckets: **Now** (do next) · **Next** (soon) · **Later** (someday) · **Housekeeping**. Format: `- [ ] Title — context / acceptance notes`.

> 2026-10-24: Mazi moved from Supabase to Convex + Better Auth + Resend (DEVLOG, DECISIONS D11–D14). Supabase-era items that no longer apply (SQL migrations, RLS policies, SMTP, storage buckets, index cleanup) were removed; their history is in DEVLOG.

---

## Now

- [ ] **Replace the founder note's draft copy before launch.** `app/page.tsx` → `FounderNote`. The text is a placeholder written by an agent, including the line about "my sister's news", which isn't a real story. Write it in the founder's own words (the name is set: Joe Stauber). It also points people to `hello@mazi.social`, so make sure that inbox exists and is read (the legal `contactEmail` in `lib/legal/config.ts` is still a TODO too).

- [ ] **Backfill reservation stats on every deployment that has reservations.** After the 2026-10-25 stats change deploys, run `npx convex run admin:rebuildReservationStats` (add `--prod` for production). Until then the dashboard shows only signups made after the deploy, and `reservations:mine` under-counts confirmed referrals for older rows.
- [ ] **Decide invite-only community visibility (review H-5).** Community metadata, member lists, search results, and profile community chips are visible to every full user, even for invite-only communities (documented in SECURITY.md, but not a recorded decision). Either gate them on membership or record the choice in DECISIONS.md and make the "invite only" label say it's about joining, not discovery.

- [ ] **Create your own Convex project and deployment.** Development so far ran on a local *anonymous* Convex backend. Run `npx convex dev`, log in, create the project — it rewrites `CONVEX_DEPLOYMENT` / `NEXT_PUBLIC_CONVEX_URL` in `.env.local`. Then set the deployment env vars from `docs/SETUP.md` (`SITE_URL`, `BETTER_AUTH_SECRET`). Do the same for production (`npx convex deploy`) with production values.
- [ ] **Configure Resend.** Verify a sending domain in Resend; set `RESEND_API_KEY` and `RESEND_FROM` on each Convex deployment. Until then, confirmation/reset links only appear in the Convex logs (fine for dev, unusable for real users).
- [ ] **Google / Apple sign-in (when ready).** Create the OAuth apps, set `GOOGLE_CLIENT_ID/SECRET` and/or `APPLE_CLIENT_ID/SECRET` (+ `APPLE_APP_BUNDLE_IDENTIFIER`) on the deployment. Redirect URIs: `<SITE_URL>/api/auth/callback/{google,apple}`. The buttons appear automatically. Untested end-to-end so far (no credentials).
- [ ] **Seed the first admin.** `npx convex run admin:grant '{"username":"<your handle>"}'` (add `--prod` for production) after you have an account. Privilege grant — do it deliberately.
- [ ] **Smoke-test what the migration couldn't exercise:** image upload on a post + avatar (incl. an invite-only community image loading for a member and 404ing for a non-member), passkey add + sign-in on a real device, password reset email, data export download, invite by username + invite link + decline, community moderator delete, the communities feed filter. Verified locally on 2026-10-24: reserve signup → email confirm → `/welcome`, reserved user locked out of `/home`, open mode + promotion, post, like, comment, create community, admin dashboard, account deletion erasing every table.
- [ ] **(Recommended) Add a captcha to signup/reserve.** Better Auth's IP rate limit (10 sign-ups/IP/hour) is the only anti-abuse control. Better Auth has a captcha plugin (Cloudflare Turnstile / reCAPTCHA / hCaptcha).
- [ ] **Replace placeholder pricing.** `PRICING` in `lib/reserve/config.ts`.
- [ ] **SEO: finish the off-site steps.** (1) In Vercel → Domains, make `mazi.social` → `www.mazi.social` a permanent redirect (it's a 307 today). (2) Verify `www.mazi.social` in Google Search Console, submit `https://www.mazi.social/sitemap.xml`, request indexing of `/`. (3) Once official social accounts exist, add them to `sameAs` in `app/page.tsx`. Canonical origin lives in `lib/site.ts` — change it there if the domain choice changes.
- [ ] **Launch-time: flip mode + grant access + reconcile rewards.** `npx convex run --prod admin:setSignupMode '{"mode":"open","promoteReserved":true}'` (repeat until all reserved accounts are promoted), set `NEXT_PUBLIC_LAUNCH_MODE=open` + redeploy, then turn confirmed referrals into the promised free weeks once billing exists. Checklist in `ONBOARDING.md`.

## Next

- [ ] **Decide who can see personal posts.** `canViewPost` (`convex/lib/access.ts`) lets every full user see any personal (non-community) post, which doesn't match the "your friends and family, not strangers" pitch. Options: keep it, and say so honestly in the composer ("Anyone with a Mazi account can see this"), or make personal posts followers-only (an access rule change plus the profile page). This decides the wording of the composer audience line (character-pass idea 6).
- [ ] **Character pass, remaining ideas (previewed 2026-11-29, not picked yet).** (4) "Posted today" faces row at the top of Home. (6) A composer line saying who will see the post, plus a lock on invite-only community posts. Frontend only; member count is already in the community DTO. (7) "You follow each other since …" and shared communities on profiles, a small `profiles:byUsername` addition. (8) Ink drawings for empty states (house, letter), extending `components/ui/drawings.tsx`.

- [ ] **Batch large deletions.** Account and community deletion run in one Convex transaction (`convex/lib/accounts.ts`, `cascade.ts`). Fine now; a very large account/community could exceed transaction limits. Move to a scheduled, batched deletion (or the `@convex-dev/workflow` component) before that's plausible.
- [ ] **Community moderator management (make the `moderator` role usable).** `moderator` exists in the schema and access rules (post/comment delete, `canModerate` UI) but **nothing can assign it** — intentional (D9). To ship: a creator-only `communities:setMemberRole` mutation (member ↔ moderator, never creator), promote/demote/remove controls in `components/community/community-tabs.tsx`, optionally notify the promoted user. Revisit whether mods can remove other mods.
- [ ] **Invite link expiry picker.** Links now expire after 7 days and moderators can turn all links off (2026-11-28). Optional: let creators choose the expiry and see/revoke individual links.
- [ ] **Code-review follow-ups (2026-11-28).** Most were fixed in commit `13ff14b` (2026-11-29): reserved accounts in mentions/search, composer/avatar image types, reply-notification visibility, async errors leaving spinners, auth forms on `onSubmit`, iOS 16px fields + `viewportFit`. Still open:
  - Profile Media tab now pages by loading more of the profile's posts until it finds photos. It still has no dedicated media query, so a profile with few photos among many posts loads a lot. Give it its own paginated query.
  - Light-theme focus ring is about 2.2:1 against the page; aim for 3:1.
  - Invite-only communities still appear in discover/search/bySlug (existence, name, member count). Decide whether that's wanted.
- [ ] **Block / mute users.** Needs a `blocks` table, filtering in feeds/search/notifications (in the Convex queries), and UI. Privacy-relevant — design carefully.
- [ ] **Content reporting flow (DSA notice-and-action).** Report UI on posts/comments, a `reports` table, a reviewer queue in the admin panel (actions write to `adminActions`; suspension already exists).
- [ ] **Admin panel: next slices.** Admin delete of individual posts/comments (audited); a Launch page for `setSignupMode` + promote batch with a remaining-count (and read the mode from `appConfig` instead of `NEXT_PUBLIC_LAUNCH_MODE`); revoke-admin from the UI (granting stays CLI-only); aggregate health stats from counters rather than table scans; storage / orphaned-upload view.
- [ ] **Step-up auth for dangerous admin actions.** Require a fresh passkey/password check before permanent suspension, email reveal, community removal and the launch email (deferred from the admin batch).
- [ ] **Set `RESEND_API_KEY` before relying on moderation emails.** Suspension, restore, appeal, profile-reset, takedown and launch emails all go through `sendNotice`; without the key they're only logged.
- [ ] **Moderation: legal copy.** Mention suspension (timed or open-ended), the emailed statement of reasons, appeals, admin notes (deleted with the account), and audit-log retention (rows survive account erasure, keyed by a username snapshot) in `/legal/privacy` + terms. `legal.contactEmail` is shown on `/suspended` for account-deletion requests and in moderation email footers.
- [ ] **Private post images survive logout in the browser cache.** `/api/images/[postId]` sends `Cache-Control: private, max-age=3600`, so on a shared device the next person to sign in can still load a members-only image from cache for up to an hour (the server correctly 404s a fresh request). Consider `no-store`, or a short max-age plus `Vary: Cookie`; weigh against re-fetching images on every view.
- [ ] **Avatars don't render against a local Convex backend.** Next's image optimizer refuses private-IP sources (400 "url parameter is not allowed", same on 16.2 and 16.4), and `next.config.ts` hard-codes port 3210, while a second local backend picks 3215+. Dev-only (prod uses `*.convex.cloud`); fix with `unoptimized` for local URLs or derive the pattern from `NEXT_PUBLIC_CONVEX_URL` (also covers review L-14).
- [ ] **Following feed cap.** `feed:following` merges at most 2000 followed authors' streams. Fine for small communities; revisit (fan-out-on-write timeline table) if follow counts grow large.

## Later

- [ ] **Expo / React Native app** calling the same Convex functions (Convex React client + Better Auth Expo client).
- [ ] **Profile privacy settings.** The device-local placeholder "Privacy" toggles were removed from Settings on 2026-11-28 (they did nothing). Add real, server-side controls when designed.
- [ ] **Direct messages** (optional, post-MVP).
- [ ] **Email notifications** (optional; Resend is already wired).
- [ ] **Community rules / guidelines display** on the community page.
- [ ] **SEO polish.** A short About/FAQ section on the landing page (more indexable text; the page also jumps h1 → h3); `noindex` + own titles on `/login`, `/signup`, `/forgot-password`, `/reset-password`; Fraunces in `app/opengraph-image.tsx` (it uses the renderer's default font); consider caching the landing page (root layout's `getToken()` makes every page `no-store`).
- [ ] **Substring search.** Search uses Convex full-text (word + last-term prefix) and a handle-prefix index; `%term%` matching from the Supabase version isn't replicated.

## Housekeeping

- [ ] **Real notification preferences.** On 2026-11-28 the Settings "Notifications" switches were removed because they only wrote unused localStorage keys. If wanted, add per-type preferences on the profile and respect them in `convex/lib/notify.ts`; build the UI with `components/ui/switch.tsx`.
- [ ] **Ignore `.claude/` in ESLint.** `npx eslint .` also lints other agent worktrees under `.claude/worktrees/` (about 51k problems, none of them in this checkout). Add `".claude/**"` to `globalIgnores` in `eslint.config.mjs`. Until then, run `npx eslint . --ignore-pattern ".claude/**"`.
- [ ] **Smoke-test the redesign signed in.** The 2026-11-28 redesign was checked on the public pages against the real backend, and on signed-in screens with mock data in a temporary route. Click through the real `/home`, post detail and comments, communities (manage menu, invite dialog), settings (theme, passkeys) and `/admin/reservations` with a real account, in light and dark, on a phone.
- [ ] **Fill legal placeholders** in `lib/legal/config.ts` (entity, contact, jurisdiction) and get `/legal/*` reviewed by counsel. The subprocessor list now names Convex, Resend, and Vercel (hosting + Web Analytics) — add any OAuth providers when enabled.
- [ ] **Image compression before upload** (avatars + post images).
- [x] **Upgrade path for Better Auth.** Done 2026-11-28: `@convex-dev/better-auth` 0.13.1 + `better-auth` 1.7.29 (and the matching core/passkey/utils/better-call/fetch set). Adapter 0.13.x allows better-auth `>=1.7.25 <1.8`, so hold 1.8 until the adapter supports it, then bump the whole set together and regenerate `generatedSchema.ts` with the matching `auth@` CLI.
- [ ] **`window.location.href` lint warnings.** `eslint-config-next` 16.4.6 added `no-location-assign-relative-destination` (7 warnings, e.g. `components/settings/settings-menu.tsx`, `components/auth/suspended-notice.tsx`). Most are deliberate full reloads after sign-in/out to reset client auth state. Check each and either switch to `router.push`/`redirect` or add a commented disable.

---

## Recently done

Full history in [`DEVLOG.md`](DEVLOG.md). Latest: **Public copy de-duplicated** (2026-11-29): each selling point appears once across the landing page and reserve funnel. Before that: **Landing glass + motion** (2026-11-28): frosted glass layers, word-by-word hero load-in, CSS scroll reveals and a frosting header on the public landing page. Before that: **npm audit clean-up** (2026-11-28): `next` 16.4.6, Better Auth 1.7.29 on `@convex-dev/better-auth` 0.13.1, `npm audit --omit=dev` clean. Before that: **SEO basics** (2026-10-25) — robots.txt + sitemap (they were redirecting to /login), canonical URLs, Open Graph/Twitter tags + preview image, Organization/WebSite JSON-LD. Before that: **High review findings H-2/H-3/H-4/H-6** (2026-10-25) — per-account write rate limits, orphaned-upload sweep, precomputed admin stats, docs cleanup. Before that: **dependency CVE bump** (2026-10-25) — `next` 16.4.3, `zod` 4.6.7, transitive fixes; `npm audit` clean. Before that: **Supabase → Convex + Better Auth + Resend migration** (2026-10-24) — new backend in `convex/`, reactive UI, passkeys, OAuth scaffolding, private post-image delivery (closes the public-bucket gap), server-side notifications.
