import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment } from "react";
import { Check, Minus, CircleDot, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GlowingSeparator } from "@/components/site/GlowingSeparator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Growen Revenue Signal Engine" },
      {
        name: "description",
        content:
          "Starter, Growth and Scale: 50%, 75% or 100% signal coverage of the Growen Revenue Signal Engine, with stated price, timeline and ROI.",
      },
      { property: "og:url", content: "https://www.thegrowen.com/pricing" },
      { property: "og:title", content: "Pricing — Growen Revenue Signal Engine" },
      { property: "og:description", content: "Three productized tiers with stated price, timeline and step-up ROI." },
      { name: "twitter:title", content: "Pricing — Growen Revenue Signal Engine" },
      { name: "twitter:description", content: "Three productized tiers with stated price, timeline and step-up ROI." },
    ],
    links: [
      { rel: "canonical", href: "https://www.thegrowen.com/pricing" },
    ],
  }),
  component: Pricing,
});

const TIERS = [
  {
    name: "Starter",
    coverage: "50% Signal Coverage",
    blurb: "Catch the signals. Route them. Stop losing them.",
    bestFor: "Teams that have the data but still rely heavily on manual follow-up.",
    priceLabel: "Starting at",
    price: "$5,000",
    sub: "Build the foundation.",
    popular: false,
    features: [
      "CRM foundation",
      "Signal capture",
      "Signal routing",
      "Rules-based scoring",
      "Automated follow-up",
      "Pipeline visibility",
    ],
  },
  {
    name: "Growth",
    coverage: "75% Signal Coverage",
    blurb: "Score the right accounts. Add context. Trigger the next action.",
    bestFor: "Teams ready to move from organised data to proactive revenue workflows.",
    priceLabel: "Starting at",
    price: "$10,000",
    sub: "Turn signals into a system.",
    popular: true,
    features: [
      "Everything in Starter, plus:",
      "Deeper scoring and account enrichment",
      "Domain clustering",
      "AI-assisted engagement",
      "Expansion signals",
      "Referral automation",
    ],
  },
  {
    name: "Scale",
    coverage: "100% Signal Coverage",
    blurb: "Connect the stack. Automate the action. Surface expansion before renewal.",
    bestFor: "Companies with complex systems, multiple teams and a revenue process that has outgrown current operations.",
    priceLabel: "Starting at",
    price: "$30,000",
    sub: "The whole engine. All five layers, one system.",
    popular: false,
    features: [
      "Everything in Growth, plus:",
      "Customer 360 and data infrastructure",
      "Advanced automation and research workflows",
      "Account health and expansion detection",
      "Buying-committee intelligence and forecasting",
      "Conversation intelligence",
    ],
  },
];

const RETAINERS: Record<
  string,
  { price: string; intro: string; hours: string; bestFor: string; items: string[] }
> = {
  Starter: {
    price: "$500–$800 / month",
    intro: "For keeping the foundation healthy.",
    hours: "10–12 hours / month",
    bestFor: "Stable systems that need ongoing maintenance and small improvements.",
    items: [
      "10–12 hours/month of system administration",
      "Monthly performance review",
      "Scoring-model review",
      "Up to 2 minor automation adjustments/month",
      "CRM hygiene check",
      "Email / Slack support",
      "2-business-day response SLA",
    ],
  },
  Growth: {
    price: "$1,200–$1,500 / month",
    intro: "For teams actively improving their revenue engine.",
    hours: "15–20 hours / month",
    bestFor: "Teams continuously optimizing signals, scoring and workflows.",
    items: [
      "15–20 hours/month of revenue-systems engineering",
      "Scoring + enrichment review",
      "Weekly enrichment refresh for active accounts",
      "Monthly sequence / messaging experiment",
      "Quarterly ICP / persona refinement",
      "Monthly reporting review",
      "Quarterly strategy session",
      "Priority support",
      "1-business-day response SLA",
    ],
  },
  Scale: {
    price: "$1,500–$2,500 / month",
    intro: "For companies treating revenue infrastructure as an ongoing engineering function.",
    hours: "30+ hours / month",
    bestFor: "Complex revenue systems that need continuous engineering and optimization.",
    items: [
      "30 hours/month of dedicated systems engineering",
      "Full revenue-system health monitoring",
      "Data pipeline and integration monitoring",
      "AI-agent quality monitoring",
      "Scoring drift monitoring",
      "Forecast recalibration",
      "Buying-committee data refresh",
      "Ongoing AI-agent tuning",
      "Dedicated Slack channel",
      "Same-business-day response",
      "Quarterly Executive Business Review",
    ],
  },
};

type Level = "full" | "partial" | "none";
const GROUPS: { group: string; rows: [string, Level, Level, Level][] }[] = [
  {
    group: "Foundation & data",
    rows: [
      ["CRM setup / cleanup as system of record", "full", "full", "full"],
      ["Automated signal capture & routing", "full", "full", "full"],
      ["Domain clustering / account grouping", "partial", "full", "full"],
      ["Firmographic enrichment", "none", "full", "full"],
      ["Data warehouse & Customer 360", "none", "none", "full"],
    ],
  },
  {
    group: "Scoring & intelligence",
    rows: [
      ["Rules-based PQL / lead scoring (v1)", "full", "full", "full"],
      ["Account health scoring", "none", "partial", "full"],
      ["Expansion signal detection", "none", "partial", "full"],
      ["Multi-method forecasting model", "none", "none", "full"],
      ["Buying committee mapping", "none", "none", "full"],
    ],
  },
  {
    group: "Engagement & automation",
    rows: [
      ["5-touch automated follow-up sequences", "full", "full", "full"],
      ["Real-time alert routing & webhook handoffs", "partial", "full", "full"],
      ["Referral program automation", "none", "partial", "full"],
      ["Lifecycle churn & re-engagement workflows", "none", "partial", "full"],
      ["Commercial ops automation (CPQ)", "none", "none", "full"],
    ],
  },
  {
    group: "AI & Intelligence",
    rows: [
      ["AI-assisted outreach drafting", "none", "partial", "full"],
      ["Signal summarization & account briefs", "none", "partial", "full"],
      ["Conversation intelligence", "none", "none", "full"],
      ["Predictive churn & win-probability models", "none", "none", "full"],
      ["AI SDR / autonomous outbound agent", "none", "none", "full"],
    ],
  },
];

function Mark({ level }: { level: Level }) {
  if (level === "full") return <Check className="mx-auto h-4 w-4 text-[#31734b]" />;
  if (level === "partial") return <CircleDot className="mx-auto h-4 w-4 text-[#98701a]" />;
  return <Minus className="mx-auto h-4 w-4 text-[#a43f3f]" />;
}

function polishedAmpersand(text: string) {
  return text.split("&").map((part, index) => (
    <Fragment key={`${part}-${index}`}>
      {index > 0 && <span className="mx-[0.18em] text-oxblood" style={{ font: "inherit" }}>&</span>}
      {part.trim()}
    </Fragment>
  ));
}

function Pricing() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <section className="section-dark px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-oxblood-soft">Engagement Tiers</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[0.98] text-ink-foreground sm:text-6xl">
            Choose how much of the system{" "}
            <span className="voice font-normal">we build for you</span>
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-ink-muted">
            Same architecture. Three depths. Start with the signals that matter. Expand when the
            system proves its value.
          </p>
        </div>
      </section>

      <section className="hidden" aria-hidden="true">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div><p className="eyebrow text-oxblood">Ongoing partnership</p><h2 className="mt-5 text-4xl leading-tight sm:text-5xl">A retainer keeps the engine <span className="voice font-normal text-oxblood">earning its place.</span></h2><p className="mt-6 max-w-md leading-relaxed text-muted-foreground">A defined block of engineering and revenue-strategy time keeps the signal engine tuned as your market, product and pipeline change.</p></div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">{[["Starter", "$500–800/mo", "10–12 hrs/month · monthly performance and scoring review · two minor automation adjustments · CRM hygiene · 2-business-day email/Slack support."], ["Growth", "$1,200–1,500/mo", "15–20 hrs/month · scoring and enrichment tuning · weekly active-account refresh · one sequence test/month · quarterly ICP refinement · 1-business-day priority support."], ["Scale", "$1,500–2,500/mo", "30+ hrs/month · all-layer health monitoring · AI-agent and forecast tuning · buying-committee refresh · quarterly EBR · same-day Slack support."]].map(([tier, price, detail]) => <div key={tier} className="bg-card p-7"><p className="eyebrow text-oxblood">{tier}</p><p className="mt-3 font-display text-xl font-extrabold">{price}</p><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{detail}</p></div>)}</div>
          </div><p className="mt-6 text-sm text-muted-foreground">Available add-ons: personas ($500–600 each), conversation intelligence ($1K–2K), AI SDR ($4K–6K), Customer 360 ($6K–10K), and specialised referral integrations ($1.2K–2K).</p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`interactive-lift relative flex h-full flex-col rounded-2xl border p-8 ${
                t.popular
                  ? "border-oxblood bg-ink text-ink-foreground shadow-2xl lg:-mt-6 lg:pb-12"
                  : "border-border bg-card"
              }`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-8 rounded-full bg-signal px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-ink">
                  Most popular
                </span>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-xl ${t.popular ? "text-ink-foreground" : ""}`}>{t.name}</h2>
                <span
                  className={`eyebrow whitespace-nowrap rounded-full px-3 py-1 text-[10px] sm:text-xs ${
                    t.popular ? "bg-ink-foreground/10 text-ink-foreground" : "bg-muted"
                  }`}
                >
                  {t.coverage}
                </span>
              </div>
              <p
                className={`mt-4 text-sm leading-relaxed ${
                  t.popular ? "text-ink-muted" : "text-muted-foreground"
                }`}
              >
                {t.name === "Growth" ? (
                  <>Score the right accounts. Add context.<br />Trigger the next action.</>
                ) : t.name === "Scale" ? (
                  <>Connect the stack. Automate the action.<br />Surface expansion before renewal.</>
                ) : t.blurb}
              </p>

              <p className={`mt-6 text-sm leading-relaxed ${t.popular ? "text-ink-muted" : "text-muted-foreground"}`}>
                <strong className={t.popular ? "text-ink-foreground" : "text-foreground"}>Best for</strong>
                <br />
                {t.bestFor}
              </p>

              <Accordion type="single" collapsible className={`mt-7 border-t ${t.popular ? "border-ink-border" : "border-border"}`}>
                <AccordionItem value={`includes-${t.name}`} className="border-b-0">
                  <AccordionTrigger className={`py-4 text-xs font-bold uppercase tracking-[0.14em] hover:no-underline ${t.popular ? "text-ink-muted" : "text-muted-foreground"}`}>
                    Includes
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 pb-2 text-sm">
                      {t.features.map((feature) => (
                        <li key={feature} className="flex gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                          <span className={t.popular ? "text-ink-foreground/90" : ""}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="mt-auto pt-8">
                <p
                  className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-3xl font-extrabold ${
                    t.popular ? "text-oxblood-soft" : "text-oxblood"
                  }`}
                >
                  <span className="text-base font-bold">{t.priceLabel}</span>
                  <span>{t.price}</span>
                </p>
                <p className={`mt-1 text-xs ${t.popular ? "text-ink-muted" : "text-muted-foreground"}`}>
                  {t.sub}
                </p>
              </div>

              <Link
                to="/contact"
                className={`mt-9 inline-flex items-center justify-center rounded-full px-6 py-3.5 font-display font-bold transition-colors ${
                  t.popular
                    ? "bg-primary text-primary-foreground hover:bg-oxblood-soft"
                    : "bg-primary text-primary-foreground hover:bg-oxblood-soft"
                }`}
              >
                Request an audit
              </Link>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl space-y-2 text-sm text-muted-foreground">
          <p>Final scope depends on systems, signal volume and implementation complexity.</p>
          <p>
            Signal coverage refers to how much of your revenue workflow Growen connects and automates.
          </p>
        </div>
      </section>

      <GlowingSeparator />

      <section className="bg-[#383533] px-6 py-12 text-ink-foreground sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="eyebrow text-xs tracking-widest text-oxblood-soft sm:text-sm">
              Not sure which tier you need?
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-ink-foreground sm:text-3xl lg:text-4xl">
              Start with a{" "}
              <span className="voice font-normal text-oxblood-soft">
                <span className="line-through opacity-75">$500</span> $100 Revenue Audit.
              </span>
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-oxblood-soft">
              Christmas Offer: $100 for the first 5 teams
            </p>
          </div>

          <div className="mt-8 border-y border-ink-border py-7 sm:mt-10 sm:py-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-xs tracking-wider text-oxblood-soft">Diagnostic audit</span>
                  <span className="h-1 w-1 rounded-full bg-ink-muted/40" />
                  <span className="text-xs uppercase tracking-wider text-ink-muted">Evaluate current systems</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-extrabold leading-snug text-ink-foreground sm:text-2xl">
                  We&apos;ll evaluate your current systems and tell you which tier makes sense.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  In 14 days, we&apos;ll review your current systems, identify the biggest gaps, and give you a prioritized blueprint for what to fix first.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted sm:text-sm">
                  <span className="flex items-center gap-1.5 text-ink-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    14 days
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1.5 text-ink-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    <span className="line-through opacity-70">$500</span> $100 (Christmas Offer: first 5 teams)
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1.5 text-ink-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    Review call included
                  </span>
                  <span>·</span>
                  <span className="font-semibold text-oxblood-soft">
                    100% credited toward any tier
                  </span>
                </div>
              </div>

              <div className="shrink-0 pt-1 lg:pt-0 text-center">
                <Link
                  to="/audit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-sm font-bold text-primary-foreground shadow-lg transition-all hover:translate-x-0.5 hover:bg-oxblood-soft"
                >
                  Get the 14 Day Audit <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-2 text-xs font-medium text-ink-muted">
                  Claim one of the 5 Christmas Audit slots
                </p>
              </div>
            </div>
          </div>

          {/* Closing reassurance banner */}
          <div className="mt-8 text-center sm:mt-10">
            <p className="font-display text-base font-bold text-ink-foreground sm:text-lg">
              &ldquo;Standard fee is <span className="line-through opacity-70">$500</span> — $100 under our Christmas Offer (first 5 teams), credited toward any tier you choose.{" "}
              <span className="voice font-normal text-oxblood-soft">
                The blueprint and scores are yours either way.
              </span>&rdquo;
            </p>
          </div>
        </div>
      </section>

      <GlowingSeparator />

      <section className="bg-cream-deep px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl">Capability comparison</h2>
          <p className="mt-3 text-muted-foreground">Every division in one clear comparison.</p>
          {/* Desktop & Tablet Comparison Table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-border bg-card md:block">
            <div className="w-full">
              <div className="grid grid-cols-[minmax(180px,1fr)_120px_120px_120px] items-center gap-3 border-b border-border bg-muted/40 px-5 py-5 lg:grid-cols-[minmax(250px,1fr)_140px_140px_140px] lg:gap-4 lg:px-7">
                <span className="eyebrow whitespace-nowrap text-muted-foreground">Capability</span>
                <span className="eyebrow whitespace-nowrap text-center">Starter 50%</span>
                <span className="eyebrow whitespace-nowrap text-center">Growth 75%</span>
                <span className="eyebrow whitespace-nowrap text-center">Scale 100%</span>
              </div>
              <Accordion type="single" collapsible defaultValue="Foundation & data">
                {GROUPS.map((g) => (
                  <AccordionItem key={g.group} value={g.group} className="border-border">
                    <AccordionTrigger className="whitespace-nowrap bg-cream-deep/45 px-5 py-5 font-display text-lg font-extrabold hover:no-underline lg:px-7">
                      <span className="whitespace-nowrap">{polishedAmpersand(g.group)}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-0">
                      {g.rows.map(([label, s, gr, sc]) => (
                        <div
                          key={label}
                          className="grid grid-cols-[minmax(180px,1fr)_120px_120px_120px] items-center gap-3 border-b border-border/60 px-5 py-4 text-sm last:border-b-0 lg:grid-cols-[minmax(250px,1fr)_140px_140px_140px] lg:gap-4 lg:px-7"
                        >
                          <span>{polishedAmpersand(label)}</span>
                          <Mark level={s} />
                          <Mark level={gr} />
                          <Mark level={sc} />
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Mobile Stacked Comparison Cards (all tiers visible without horizontal scroll) */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card md:hidden">
            <Accordion type="single" collapsible defaultValue="Foundation & data">
              {GROUPS.map((g) => (
                <AccordionItem key={g.group} value={g.group} className="border-border">
                  <AccordionTrigger className="bg-cream-deep/45 px-4 py-4 font-display text-base font-extrabold hover:no-underline">
                    <span>{polishedAmpersand(g.group)}</span>
                  </AccordionTrigger>
                  <AccordionContent className="divide-y divide-border/60 pb-0">
                    {g.rows.map(([label, s, gr, sc]) => (
                      <div key={label} className="px-4 py-4">
                        <p className="text-sm font-medium text-foreground">
                          {polishedAmpersand(label)}
                        </p>
                        <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-muted/40 px-2 py-2.5 text-center">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Starter 50%
                            </p>
                            <div className="mt-1">
                              <Mark level={s} />
                            </div>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Growth 75%
                            </p>
                            <div className="mt-1">
                              <Mark level={gr} />
                            </div>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Scale 100%
                            </p>
                            <div className="mt-1">
                              <Mark level={sc} />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#31734b]" /> Fully included
            </span>
            <span className="flex items-center gap-2">
              <CircleDot className="h-4 w-4 text-[#98701a]" /> Semi-automated (Human checkpoint)
            </span>
            <span className="flex items-center gap-2">
              <Minus className="h-4 w-4 text-[#a43f3f]" /> Not at this tier
            </span>
          </div>
        </div>
      </section>

      <section className="section-dark px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-oxblood-soft">Ongoing Systems Retainers</p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-tight text-ink-foreground sm:text-5xl">
            Keep your revenue <span className="voice font-normal">compounding.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink-muted">
            Code rots. APIs change. Conversion models drift. Your revenue workflows don&apos;t stop changing after launch. We continuously monitor, improve, and maintain the systems we&apos;ve built as your business evolves.
          </p>
          <Accordion type="multiple" className="mt-12 grid items-start gap-6 md:grid-cols-3">
            {Object.entries(RETAINERS).map(([name, retainer]) => (
              <AccordionItem
                key={name}
                value={name}
                className="interactive-lift self-start rounded-2xl border border-ink-border bg-ink p-7 text-ink-foreground sm:p-8"
              >
                <div>
                  <p className="eyebrow text-oxblood-soft">{name} retainer</p>
                  <p className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">{retainer.price}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{retainer.intro}</p>

                  <div className="mt-5 border-t border-ink-border/80 pt-4">
                    <p className="eyebrow text-[11px] tracking-wider text-ink-muted">
                      Monthly Engineering Hours
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-ink-foreground sm:text-lg">
                      {retainer.hours}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-ink-border/80 pt-4">
                    <p className="eyebrow text-[11px] tracking-wider text-ink-muted">
                      Best for
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {retainer.bestFor}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-ink-border pt-3">
                  <AccordionTrigger className="group/trigger flex w-full items-center justify-between py-2 text-left hover:no-underline [&>svg]:hidden">
                    <span className="font-display text-sm font-extrabold uppercase tracking-wider text-oxblood-soft transition-colors group-hover/trigger:text-ink-foreground sm:text-base">
                      <span className="group-data-[state=open]/trigger:hidden">View deliverables ↓</span>
                      <span className="hidden group-data-[state=open]/trigger:inline">Hide deliverables ↑</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-ink-muted">
                    <ul className="space-y-3 border-t border-ink-border/40 pt-4 text-sm leading-relaxed">
                      {retainer.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl">
            Questions, <span className="voice font-normal">answered.</span>
          </h2>
          <Accordion type="single" collapsible className="mt-10">
            {[
              [
                "Why is Starter more than a basic CRM setup?",
                "Starter installs the system of record plus the first scoring and routing layer — the plumbing that makes every later layer possible, not a tool configuration.",
              ],
              [
                "Can we just start with Starter and see?",
                "Yes. Every tier is a step in the same architecture, so Growth and Scale build on what Starter installed. No rework.",
              ],
              [
                "What if we don't know which tier we need?",
                "Start with the diagnostic audit. We map your signal coverage today and tell you which tier is honest for your stage — including if the answer is 'not yet'.",
              ],
              [
                "Are these prices final?",
                "They're stated starting points tied to scope. Final price, timeline and ROI target are fixed in writing before any build begins.",
              ],
            ].map(([q, a]) => (
              <AccordionItem key={q} value={q as string} className="border-border">
                <AccordionTrigger className="text-left font-display font-bold hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
}
