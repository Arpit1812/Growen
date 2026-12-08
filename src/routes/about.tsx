import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Layers, LineChart, Search, Wrench } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GlowingSeparator } from "@/components/site/GlowingSeparator";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Growen — Engineering-Led Revenue Infrastructure" },
      {
        name: "description",
        content:
          "Growen is an engineering-led growth partner helping businesses design, connect and improve the systems that support their customer and revenue operations.",
      },
      { property: "og:url", content: "https://www.thegrowen.com/about" },
      { property: "og:title", content: "About Growen — Engineering-Led Revenue Infrastructure" },
      {
        property: "og:description",
        content:
          "Growth doesn't happen by accident. Engineer it. Learn how Growen builds the systems behind revenue.",
      },
      { name: "twitter:title", content: "About Growen — Engineering-Led Revenue Infrastructure" },
      {
        name: "twitter:description",
        content:
          "Growth doesn't happen by accident. Engineer it. Learn how Growen builds the systems behind revenue.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.thegrowen.com/about" }],
  }),
  component: About,
});

const POINTS_OF_VIEW = [
  {
    number: "01",
    title: "More tools don't automatically create better systems.",
    body: "Businesses don't need technology for the sake of technology. They need systems that solve real problems and work together.",
  },
  {
    number: "02",
    title: "Growth is a company-wide responsibility.",
    body: "Marketing, Sales, Product, Customer Success and Operations are connected. The systems supporting them should be, too.",
  },
  {
    number: "03",
    title: "Understand before you build.",
    body: "A solution is only as good as its understanding of the problem. We start by examining the existing environment before recommending changes.",
  },
  {
    number: "04",
    title: "Engineering should create business value.",
    body: "Good engineering isn't just about making something work. It's about building something that makes a meaningful difference to how a business operates.",
  },
];

const HOW_WE_WORK = [
  {
    Icon: Search,
    phase: "01 — Audit",
    description:
      "We examine your existing systems, data flows and workflows to understand how your business operates, identify gaps and uncover opportunities worth pursuing.",
  },
  {
    Icon: Wrench,
    phase: "02 — Build",
    description:
      "We design and implement the integrations, automations and purpose-built systems needed to address the opportunities identified.",
  },
  {
    Icon: LineChart,
    phase: "03 — Optimize",
    description:
      "We evaluate how the systems perform, identify what can improve and help your infrastructure evolve alongside your business.",
  },
];

const SUPPORTED_TEAMS = [
  "Product",
  "Engineering",
  "Sales",
  "Marketing",
  "Customer Success",
  "Operations",
];

function About() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        {/* Hero */}
        <section className="section-dark px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow text-oxblood-soft">About Growen</p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] text-ink-foreground sm:text-6xl lg:text-7xl">
              Growth doesn&apos;t happen by accident.{" "}
              <span className="voice font-normal text-oxblood-soft">Engineer it.</span>
            </h1>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>
                A great product can create demand. A great team can deliver exceptional experiences. But sustainable growth depends on something else, too: the systems connecting everything.
              </p>
              <p>
                As businesses grow, their technology stacks grow with them. New tools are introduced. Data moves between platforms. Teams build their own processes. Customer information gets spread across systems, and important signals can get lost along the way.
              </p>
              <p>
                The result? Missed opportunities, disconnected workflows, unnecessary manual work and infrastructure that struggles to keep up with the business.
              </p>
              <p className="pt-2 font-display text-lg font-bold text-ink-foreground sm:text-xl">
                That&apos;s the problem Growen exists to solve.
              </p>
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* We build the systems behind revenue */}
        <section className="bg-cream px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <p className="eyebrow text-oxblood">What we do</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
              We build the systems behind{" "}
              <span className="voice font-normal text-oxblood">revenue.</span>
            </h2>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Growen is an engineering-led growth partner helping businesses design, connect and improve the systems that support their customer and revenue operations.
                </p>
                <p>
                  We work across the intersection of engineering, product, data and operations — helping businesses make their existing technology work together and building new systems where something is missing.
                </p>
                <p>
                  That could mean connecting product usage signals to a CRM, improving how customer information reaches revenue teams, automating critical workflows or engineering a purpose-built system to solve an operational problem.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-8">
                <Layers className="h-6 w-6 text-oxblood" aria-hidden="true" />
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  We don&apos;t believe every problem needs another tool. Sometimes the answer is a better integration. Sometimes it&apos;s a redesigned workflow. And sometimes, something needs to be built from the ground up.
                </p>
                <p className="mt-5 border-t border-border pt-4 font-display text-base font-bold text-foreground sm:text-lg">
                  The objective is always the same: make the business work better.
                </p>
              </div>
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* Our point of view */}
        <section className="bg-cream-deep px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow text-oxblood">Our point of view</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-5xl">
              How we think about systems.
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {POINTS_OF_VIEW.map((pov) => (
                <article
                  key={pov.number}
                  className="interactive-lift rounded-2xl border border-border bg-card p-8 shadow-sm"
                >
                  <span className="voice text-3xl font-normal text-oxblood">{pov.number}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {pov.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {pov.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* How we work */}
        <section className="section-dark px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow text-oxblood-soft">How we work</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-foreground sm:text-5xl">
              We don&apos;t begin with a predetermined solution.{" "}
              <span className="voice font-normal text-oxblood-soft">
                We begin with your business.
              </span>
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_WE_WORK.map(({ Icon, phase, description }) => (
                <article
                  key={phase}
                  className="rounded-2xl border border-ink-border bg-ink-foreground/[0.04] p-7 sm:p-8"
                >
                  <Icon className="h-5 w-5 text-oxblood-soft" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink-foreground">
                    {phase}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* Who we work with */}
        <section className="bg-cream px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <p className="eyebrow text-oxblood">Who we work with</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
              Built for scaling product &amp; revenue teams.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                We work with businesses that have a real product, real customers and a growing operational environment — from ambitious startups to established technology-led organisations.
              </p>
              <p>
                Our work can support teams across Product, Engineering, Sales, Marketing, Customer Success and Operations.
              </p>
              <p>
                Whether you&apos;re trying to make better use of product data, improve revenue workflows or connect a growing technology stack, the starting point is understanding what your business actually needs.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {SUPPORTED_TEAMS.map((team) => (
                <span
                  key={team}
                  className="rounded-full border border-border bg-card px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-foreground"
                >
                  {team}
                </span>
              ))}
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* What we're building toward */}
        <section className="bg-cream-deep px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow text-oxblood">What we&apos;re building toward</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
              Stronger foundations for{" "}
              <span className="voice font-normal text-oxblood">growth.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                We believe the next generation of high-performing businesses will be defined not just by the products they create, but by the systems that power them.
              </p>
              <p>
                Systems that connect information. Workflows that remove friction. Infrastructure that helps teams recognise opportunities and act on them.
              </p>
              <p>Growen exists to help businesses build that foundation.</p>
              <p className="pt-2 font-display text-lg font-extrabold text-foreground sm:text-2xl">
                Better systems. Better execution. Stronger foundations for growth.
              </p>
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* Let's build what comes next (Closing CTA) */}
        <section className="section-dark px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-ink-foreground sm:text-5xl">
              Let&apos;s build what comes next.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              If you see an opportunity to make your business work better, we&apos;d like to understand it.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-start">
              <Link
                to="/contact"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 font-display text-sm font-bold text-primary-foreground shadow-lg transition-all hover:bg-oxblood-soft sm:w-auto"
              >
                Book an Implementation Call <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex w-full flex-col items-center sm:w-auto">
                <Link
                  to="/audit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ink-border bg-ink-foreground/[0.04] px-7 font-display text-sm font-bold text-ink-foreground transition-all hover:border-oxblood-soft hover:bg-ink-foreground/10 sm:w-auto"
                >
                  Explore the 14-Day Revenue Infrastructure Audit <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-2 text-xs font-medium text-ink-muted">
                  Claim one of the 5 Christmas Audit slots
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
