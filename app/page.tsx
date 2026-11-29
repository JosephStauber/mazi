import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, HeartHandshake, Megaphone, ShieldCheck, Sun, Timer, Users } from "lucide-react";
import { isReservationMode } from "@/lib/reserve/config";
import { Wordmark } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { buttonClassName } from "@/components/ui/button";
import { CheckIcon, CommentIcon, HeartIcon } from "@/components/ui/icon";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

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
    <div className="flex min-h-dvh flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Mazi home">
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-1">
            <Link href="/login" className={buttonClassName({ variant: "ghost", size: "sm" })}>
              Log in
            </Link>
            <Link href={primaryHref} className={buttonClassName({ size: "sm" })}>
              {reserving ? "Reserve" : "Sign up"}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-muted-foreground">
              {reserving ? "Opening soon · Early access" : "Now open"}
            </p>
            <h1 className="display-heading mt-4 text-balance text-[clamp(2.75rem,6.4vw,4.5rem)] text-foreground">
              Closer to the people who matter.
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              Catch up with your friends and family in five minutes, then get
              back to living your life. No strangers, no ads, and nothing about
              you shared or sold.
            </p>
            <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
              <Link href={primaryHref} className={buttonClassName({ size: "lg" })}>
                {primaryLabel}
              </Link>
              <Link href="#why" className={buttonClassName({ size: "lg", variant: "outline" })}>
                Why Mazi
              </Link>
            </div>
            {reserving && (
              <p className="mt-4 text-[13px] text-subtle">
                Free during early access. Takes about a minute.
              </p>
            )}
          </div>

          <FeedPreview />
        </section>

        {/* Time back */}
        <section className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20 lg:py-28">
            <div>
              <h2 className="display-heading text-balance text-[clamp(2.25rem,4.6vw,3.5rem)] text-foreground">
                Catch up in five minutes.
                <br />
                Then go live your life.
              </h2>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
                Most apps are built to keep you scrolling. Mazi is built so you can
                see what your people are up to and put your phone down. When
                you&rsquo;ve seen everything, the feed simply ends.
              </p>
            </div>
            <ul className="space-y-3">
              <TimePoint
                icon={<Timer size={18} aria-hidden />}
                title="A feed that ends"
                body="It only holds posts from your people, so it actually runs out. No bottomless scroll."
              />
              <TimePoint
                icon={<CircleCheck size={18} aria-hidden />}
                title="Nothing random to scroll past"
                body="No viral clips, suggested accounts or ads filling the gaps between the posts you care about."
              />
              <TimePoint
                icon={<Sun size={18} aria-hidden />}
                title="Your time, back"
                body="Spend less of your day on your phone and more of it with the people you just caught up with."
              />
            </ul>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="scroll-mt-20 border-t border-border bg-surface-2">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
            <div className="max-w-sm">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Social media was meant to bring us closer.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Somewhere along the way it filled up with ads, strangers and
                arguments, and the people we actually care about got lost in it.
                Mazi goes back to the point: staying close to your people.
              </p>
            </div>
            <dl className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-border bg-border sm:grid-cols-2">
              <Reason
                icon={<HeartHandshake size={18} aria-hidden />}
                title="Your people, not strangers"
                body="Your home feed is the friends and family you choose to follow. No influencers, no suggested accounts, no viral posts from people you've never met."
              />
              <Reason
                icon={<ShieldCheck size={18} aria-hidden />}
                title="Your data stays yours"
                body="We never share or sell your data, and we don't build a profile of you. Download everything or delete your account whenever you like."
              />
              <Reason
                icon={<Megaphone size={18} aria-hidden />}
                title="No ads, ever"
                body="Mazi isn't paid for by advertisers, so there's no reason to chase your attention or collect your information."
              />
              <Reason
                icon={<Users size={18} aria-hidden />}
                title="Small communities"
                body="Spaces for your family, your friend group, your team or your street. Keep them invite-only or open them up."
              />
            </dl>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground">
                Bring your people back together.
              </h2>
              <p className="mt-2 text-muted-foreground">
                {reserving
                  ? "Reserve your username, invite the people you want here, and spend less time scrolling."
                  : "Free to join. Invite your people and spend less time scrolling."}
              </p>
            </div>
            <Link href={primaryHref} className={buttonClassName({ size: "lg" })}>
              {primaryLabel}
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function TimePoint({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 shadow-xs">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
        {icon}
      </span>
      <div>
        <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </li>
  );
}

function Reason({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-surface p-6 sm:p-7">
      <dt className="flex items-center gap-2.5 text-[15px] font-semibold text-foreground">
        <span className="text-muted-foreground">{icon}</span>
        {title}
      </dt>
      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</dd>
    </div>
  );
}

const SAMPLE_POSTS = [
  {
    user: "maya",
    time: "2m",
    text: "First day of kindergarten. She insisted on the dinosaur backpack and would not be talked out of it.",
    likes: 14,
    comments: 6,
  },
  {
    user: "dad",
    time: "25m",
    community: "Rossi Family",
    text: "Sunday dinner at ours this week. Bring the kids. I'm making too much lasagna again.",
    likes: 9,
    comments: 11,
  },
  {
    user: "sam_lee",
    time: "1h",
    text: "Back from Lisbon. Photos coming once I get through all 900 of them.",
    likes: 7,
    comments: 2,
  },
];

/** Static illustration of the product: a feed of people you know. */
function FeedPreview() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end">
      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-lg">
        <div className="flex h-12 items-center justify-between border-b border-border px-5">
          <span className="text-[15px] font-semibold text-foreground">Home</span>
          <span className="text-xs text-muted-foreground">Friends &amp; family</span>
        </div>
        <ul className="divide-y divide-border">
          {SAMPLE_POSTS.map((p) => (
            <li key={p.user} className="flex gap-3 px-5 py-4">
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
                <div className="mt-2.5 flex gap-5 text-xs tabular-nums text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <HeartIcon size={15} /> {p.likes}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CommentIcon size={15} /> {p.comments}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-center gap-2 border-t border-border bg-surface-2 px-5 py-4 text-xs font-medium text-muted-foreground">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background">
            <CheckIcon size={10} strokeWidth={3} />
          </span>
          You&rsquo;re all caught up. Go enjoy your day.
        </div>
      </div>
    </div>
  );
}
