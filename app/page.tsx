import type { Metadata } from "next";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { ArrowRight, Lock } from "lucide-react";
import { isReservationMode } from "@/lib/reserve/config";
import { Wordmark } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { buttonClassName } from "@/components/ui/button";
import { CommentIcon, HeartIcon } from "@/components/ui/icon";
import { BackpackDrawing, TeacupDrawing } from "@/components/ui/drawings";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

// Handwriting for the margin notes on the product preview only (`.hand-note`).
// Loaded here so no other page downloads it.
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["600"],
});

// DRAFT founder note: placeholder copy, replace with the founder's own words
// before launch (tracked in docs/TODO.md).
const FOUNDER = { name: "Joe Stauber", role: "Founder, Mazi" };
const CONTACT_EMAIL = "hello@mazi.social";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
};

// Tells search engines "Mazi" here is this site (brand name + logo), so it
// isn't confused with everything else called Mazi. Static, no user content.
// Add the official social profiles to `sameAs` once they exist.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      description: SITE_DESCRIPTION,
      sameAs: [],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "Mazi Social",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function LandingPage() {
  const reserving = isReservationMode();
  const primaryHref = reserving ? "/reserve" : "/signup";
  const primaryLabel = reserving ? "Reserve your username" : "Create your account";

  return (
    <div className={`landing ${caveat.variable} flex min-h-dvh flex-col bg-background`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="land-header sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Mazi home">
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-1">
            <Link href="/login" className={buttonClassName({ variant: "ghost", size: "sm" })}>
              Log in
            </Link>
            <Link href={primaryHref} className={buttonClassName({ size: "sm", className: "btn-lift btn-sheen" })}>
              {reserving ? "Reserve" : "Sign up"}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28">
          <div className="max-w-xl">
            <p className="land-in text-[15px] font-medium text-muted-foreground" style={stagger(0)}>
              {reserving ? "Early access is open. Save your username now." : "Now open."}
            </p>
            <h1 className="display-serif mt-4 text-balance text-[clamp(2.85rem,6.6vw,4.75rem)] text-foreground">
              <Words text="Closer to the people who matter." start={1} />
            </h1>
            <p
              className="land-in mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
              style={stagger(7)}
            >
              A private social app for just your friends and family.
            </p>
            <div className="land-in mt-9 flex flex-col gap-2.5 sm:flex-row" style={stagger(8)}>
              <PrimaryCta href={primaryHref} label={primaryLabel} />
              <Link
                href="#why"
                className={buttonClassName({
                  size: "lg",
                  variant: "outline",
                  className: "btn-lift glass border-[var(--glass-border)] bg-[var(--glass-bg)] hover:bg-surface",
                })}
              >
                Why Mazi
              </Link>
            </div>
            {reserving && (
              <p className="land-in mt-4 text-[13px] text-subtle" style={stagger(9)}>
                Free during early access. Takes about a minute.
              </p>
            )}
          </div>

          <FeedPreview />
        </section>

        {/* Time back */}
        <section className="border-t border-border">
          {/* Split: heading in the wider column, the paragraph bottom-aligned
              with its last line behind a hairline, like a caption. Stacks on
              smaller screens. One sentence per line, each balanced on its own. */}
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-20 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16 lg:py-28">
            <h2 className="reveal display-serif text-[clamp(2.3rem,4.6vw,3.75rem)] text-foreground">
              <span className="block text-balance">Catch up in 5 minutes.</span>
              <span className="block text-balance">Then go live your life.</span>
            </h2>
            <p className="reveal max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:mb-[0.4em] lg:border-l lg:border-border-strong lg:pl-8">
              Most apps are built to keep you scrolling. Mazi&rsquo;s feed runs
              out: once you&rsquo;ve seen what&rsquo;s new, you&rsquo;re done,
              and you can put your phone down.
            </p>
          </div>
        </section>

        {/* Two rooms: how small Mazi is */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <h2 className="reveal display-serif mx-auto max-w-2xl text-balance text-center text-[2rem] text-foreground sm:text-[2.6rem]">
              Room for the people you&rsquo;d have over.
            </h2>
            <div className="reveal mx-auto mt-12 grid max-w-3xl gap-12 sm:grid-cols-2 sm:gap-10">
              <figure className="flex flex-col items-center gap-5">
                <CrowdedRoom />
                <figcaption className="display-serif text-[1.6rem] text-muted-foreground sm:text-[1.85rem]">Other apps</figcaption>
              </figure>
              <figure className="flex flex-col items-center gap-5">
                <YourRoom />
                <figcaption className="display-serif text-[1.6rem] text-foreground sm:text-[1.85rem]">Mazi</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="scroll-mt-20 border-t border-border bg-surface-2">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
            <div className="reveal max-w-sm">
              <h2 className="display-serif text-balance text-[2rem] text-foreground sm:text-[2.6rem]">
                Social media was meant to bring us closer.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Somewhere along the way it stopped being about the people you
                care about. Mazi goes back to the point.
              </p>
            </div>
            <HouseRules />
          </div>
        </section>

        {/* Founder note */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <FounderNote />
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-border">
          <div className="relative isolate mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div aria-hidden className="land-glow inset-x-0 inset-y-6 opacity-80" />
            <div className="reveal glass flex flex-col items-start justify-between gap-8 rounded-[calc(var(--radius-xl)+0.5rem)] p-8 sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="display-serif text-balance text-[2rem] text-foreground sm:text-[2.3rem]">
                Bring your people back together.
              </h2>
              <p className="mt-2 text-muted-foreground">
                {reserving
                  ? "Reserve your username, then invite the people you want here."
                  : "Create your account, then invite the people you want here."}
              </p>
            </div>
            <PrimaryCta href={primaryHref} label={primaryLabel} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

/** Inline stagger index for the load-in animations (`--i` in globals.css). */
function stagger(i: number) {
  return { "--i": i } as React.CSSProperties;
}

/** Splits a headline into words that rise in one after another. */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="land-word" style={stagger(start + i)}>
        {word}
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
}

function PrimaryCta({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={buttonClassName({ size: "lg", className: "group btn-lift btn-sheen" })}
    >
      {label}
      <ArrowRight
        size={17}
        aria-hidden
        className="-mr-1 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/** Small seeded PRNG so the crowd is identical on every render (no hydration drift). */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** ~150 dots scattered inside a circle, in a 0–100 box. Computed once at module load. */
const CROWD_DOTS = (() => {
  const rnd = seeded(7);
  const dots: { x: number; y: number }[] = [];
  while (dots.length < 150) {
    const x = rnd() * 100;
    const y = rnd() * 100;
    if (Math.hypot(x - 50, y - 50) <= 44) dots.push({ x, y });
  }
  return dots;
})();

const CROWD_TAGS = [
  { label: "Sponsored", x: 34, y: 22 },
  { label: "Viral", x: 66, y: 18 },
  { label: "Suggested for you", x: 58, y: 47 },
  { label: "Trending", x: 30, y: 66 },
  { label: "Ad", x: 68, y: 76 },
];

const ROOM_PEOPLE = ["mom", "dad", "sam", "priya", "nana", "theo", "june", "ben"];

const roomClass =
  "relative aspect-square w-full max-w-[300px] rounded-full border border-border bg-surface-2";

/** A round room packed with strangers, ads and suggestions. */
function CrowdedRoom() {
  return (
    <div role="img" aria-label="A room packed with strangers, ads and suggested posts" className={roomClass}>
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full">
        {CROWD_DOTS.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={1.25} className="fill-border-strong" />
        ))}
      </svg>
      {CROWD_TAGS.map((t) => (
        <span
          key={t.label}
          aria-hidden
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-border-strong bg-surface px-2 py-0.5 text-[11px] font-semibold text-muted-foreground shadow-xs"
        >
          {t.label}
        </span>
      ))}
    </div>
  );
}

/** The same room on Mazi: a few people you know, around you. */
function YourRoom() {
  return (
    <div role="img" aria-label="A few people you know, sitting around you" className={roomClass}>
      <span
        aria-hidden
        className="display-serif absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl text-foreground"
      >
        you
      </span>
      {ROOM_PEOPLE.map((name, i) => {
        const a = (i / ROOM_PEOPLE.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(a) * 32;
        const y = 50 + Math.sin(a) * 32;
        return (
          <span
            key={name}
            aria-hidden
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute flex -translate-x-1/2 -translate-y-[20px] flex-col items-center gap-1"
          >
            <Avatar alt={name} size="md" ring />
            <span className="text-[11px] text-muted-foreground">{name}</span>
          </span>
        );
      })}
    </div>
  );
}

const HOUSE_RULES: { lead: string; rest: string }[] = [
  { lead: "Only people you follow", rest: "show up in your feed. No strangers, no suggestions." },
  { lead: "No ads.", rest: "Members pay for Mazi, so nobody's paying to reach you." },
  { lead: "We never sell or share your data,", rest: "or build a profile of you." },
  { lead: "Your communities are yours.", rest: "Keep them invite-only, or open them up." },
  { lead: "Leave whenever you like,", rest: "and take everything with you." },
];

/** The promises, written as a signed note taped up at home. */
function HouseRules() {
  return (
    <div className="reveal flex justify-center pt-3 lg:justify-end">
      <div className="relative w-full max-w-md -rotate-[0.8deg] rounded-[6px] border border-border bg-surface px-7 pb-6 pt-8 shadow-[var(--shadow-lg)] sm:px-9">
        <span aria-hidden className="absolute -top-3 left-7 h-6 w-20 -rotate-[5deg] rounded-[2px] bg-[var(--tape)]" />
        <span aria-hidden className="absolute -top-3 right-7 h-6 w-20 rotate-[4deg] rounded-[2px] bg-[var(--tape)]" />
        <h3 className="display-serif text-[1.75rem] text-foreground">House rules</h3>
        <ol className="mt-4 space-y-3">
          {HOUSE_RULES.map((r, i) => (
            <li key={r.lead} className="grid grid-cols-[1.5rem_1fr] gap-2 text-[15px] leading-relaxed text-muted-foreground">
              <span className="display-serif text-[15px] leading-relaxed text-subtle">{i + 1}.</span>
              <span>
                <strong className="font-semibold text-foreground">{r.lead}</strong> {r.rest}
              </span>
            </li>
          ))}
        </ol>
        <p className="hand-note mt-5 -rotate-2 text-right text-[1.7rem] text-foreground">The Mazi team</p>
      </div>
    </div>
  );
}

/** A short, signed note from the person behind Mazi. Copy is a draft. */
function FounderNote() {
  return (
    <article className="reveal mx-auto max-w-2xl rounded-[var(--radius-xl)] border border-border bg-surface px-7 py-9 shadow-[var(--shadow-md)] sm:px-11 sm:py-11">
      <h2 className="display-serif text-[1.9rem] text-foreground sm:text-[2.2rem]">
        Why I&rsquo;m building Mazi
      </h2>
      <div className="mt-5 space-y-4 text-[16.5px] leading-[1.7] text-foreground">
        <p>
          I started Mazi because the apps I used to share my life on stopped showing me anyone&rsquo;s
          life. My sister&rsquo;s news came after a dozen ads and a stranger&rsquo;s hot take.
        </p>
        <p>
          Mazi is the opposite: a quiet place for the people you&rsquo;d actually call. No ads, no
          tricks to keep you scrolling, and nothing about you for sale. Members pay a small fee
          instead, so the only people we answer to are you.
        </p>
        <p>
          If you have a question, write to me at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground"
          >
            {CONTACT_EMAIL}
          </a>
          . I read everything.
        </p>
      </div>
      <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {FOUNDER.name && (
          <span className="hand-note -rotate-2 text-[2.1rem] text-foreground">{FOUNDER.name}</span>
        )}
        <span className="text-sm text-muted-foreground">{FOUNDER.role}</span>
      </p>
    </article>
  );
}

const SAMPLE_POSTS = [
  {
    user: "maya",
    day: "Today",
    time: "8:14 am",
    text: "First day of kindergarten. She insisted on the dinosaur backpack and would not be talked out of it.",
    likes: 14,
    comments: 6,
    photo: true,
  },
  {
    user: "dad",
    day: "Yesterday",
    time: "6:30 pm",
    community: "Rossi Family",
    text: "Sunday dinner at ours this week. Bring the kids. I'm making too much lasagna again.",
    likes: 9,
    comments: 11,
    photo: false,
  },
];

/** Static illustration of the product: a short feed of people you know that
 * ends, as a glass panel over soft warm light, with two floating notes and
 * handwritten margin notes. Decorative only. */
function FeedPreview() {
  return (
    <div aria-hidden className="relative isolate mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end">
      <div className="land-glow land-drift-down -inset-x-20 -inset-y-16" />

      {/* Margin note, above the panel, pointing at the posts. */}
      <div
        className="land-pop hand-note mb-1 flex items-end justify-end gap-1 pr-2 text-right text-[1.45rem] text-foreground"
        style={{ "--d": "1700ms" } as React.CSSProperties}
      >
        <span className="-rotate-3">
          people you actually know.
          <br />
          no ads in between.
        </span>
        <svg viewBox="0 0 34 44" className="mb-[-0.6rem] h-11 w-8 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 4c12 6 16 20 12 34" />
          <path d="M12 32l6 7 5-8" />
        </svg>
      </div>

      <div className="relative">
        <div
          className="land-pop glass overflow-hidden rounded-[calc(var(--radius-xl)+0.25rem)]"
          style={{ "--d": "250ms" } as React.CSSProperties}
        >
          <div className="flex h-12 items-center justify-between border-b border-[var(--glass-border)] px-5">
            {/* Mirrors the app's Home greeting. */}
            <span className="display-serif text-[17px] text-foreground">Good morning, alex</span>
            <span className="text-xs text-muted-foreground">2 new</span>
          </div>
          {/* Same shape as the app's feed: day headings, then clock times. */}
          <ul>
            {SAMPLE_POSTS.map((p, i) => (
              <li key={p.user} className="land-in" style={stagger(6 + i * 2)}>
                {(i === 0 || SAMPLE_POSTS[i - 1].day !== p.day) && (
                  <p className="moment flex items-baseline gap-2.5 px-5 pt-4 text-[14px] text-foreground">
                    {p.day}
                    <span className="h-px flex-1 self-center bg-[var(--glass-border)]" />
                  </p>
                )}
                <div className="flex gap-3 px-5 py-3.5">
                <Avatar alt={p.user} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline gap-1.5 text-sm">
                    <span className="font-semibold text-foreground">{p.user}</span>
                    {p.community && (
                      <span className="truncate text-muted-foreground">in {p.community}</span>
                    )}
                    <span className="ml-auto shrink-0 text-xs tabular-nums text-subtle">{p.time}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{p.text}</p>
                  {p.photo && (
                    <div className="mt-3 flex h-32 items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-2">
                      <BackpackDrawing className="h-28 w-auto" />
                    </div>
                  )}
                  <div className="mt-2.5 flex gap-5 text-xs tabular-nums text-muted-foreground">
                    {i === 0 ? (
                      <span className="flex items-center gap-1.5">
                        <HeartIcon size={15} className="land-like-heart" />
                        <span className="land-count">
                          <span>
                            <span>{p.likes}</span>
                            <span>{p.likes + 1}</span>
                          </span>
                        </span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <HeartIcon size={15} /> {p.likes}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <CommentIcon size={15} /> {p.comments}
                    </span>
                  </div>
                </div>
                </div>
              </li>
            ))}
          </ul>
          {/* The feed ends. */}
          <div className="flex flex-col items-center border-t border-[var(--glass-border)] bg-foreground/[0.02] px-5 pb-5 pt-3 text-center">
            <TeacupDrawing className="h-[50px] w-[70px]" />
            <p className="display-serif mt-1 text-[17px] text-foreground">That&rsquo;s everyone.</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Go enjoy your day.</p>
          </div>
        </div>

        {/* Floating notes — glass over the card, drifting slightly on scroll. */}
        <div className="land-drift-up absolute -left-6 top-[calc(30%-1.25rem)] hidden sm:block lg:-left-14">
          <div
            className="land-pop glass glass-strong flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[13px]"
            style={{ "--d": "1100ms" } as React.CSSProperties}
          >
            <Avatar alt="dad" size="xs" />
            <span className="font-medium text-foreground">dad</span>
            <span className="text-muted-foreground">replied to you</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        </div>
        <div className="land-drift-down absolute -bottom-5 right-4 hidden sm:block lg:-right-8">
          <div
            className="land-pop glass glass-strong flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] text-muted-foreground"
            style={{ "--d": "1400ms" } as React.CSSProperties}
          >
            <Lock size={14} aria-hidden className="text-foreground" />
            <span className="font-medium text-foreground">Rossi Family</span> · invite-only
          </div>
        </div>
      </div>

      {/* Margin note, below the panel, pointing up at the ending. */}
      <div
        className="land-pop hand-note mt-2 flex items-start gap-1 pl-3 text-[1.45rem] text-foreground"
        style={{ "--d": "2000ms" } as React.CSSProperties}
      >
        <svg viewBox="0 0 34 44" className="mt-[-0.4rem] h-11 w-8 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 40c-12-6-16-20-12-34" />
          <path d="M5 12l5-8 6 7" />
        </svg>
        <span className="mt-5 -rotate-2">and then it just ends</span>
      </div>
    </div>
  );
}
