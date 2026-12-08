import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { FaqList } from "@/components/faq/FaqList";
import { SolutionCheck } from "@/components/solution/SolutionCheck";
import { sspwZwembad } from "@/lib/assets";
import { solutionBySlug, solutions, trajectSteps } from "@/lib/content";
import { breadcrumbs, faqPage, jsonLd, publisher, SITE_URL } from "@/lib/schema";

export const Route = createFileRoute("/oplossingen/$slug")({
  loader: ({ params }) => {
    const solution = solutionBySlug(params.slug);
    if (!solution) throw notFound();
    return { solution };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Oplossing niet gevonden | LoopWerk" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = loaderData.solution.seoTitle;
    const d = loaderData.solution.short;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { property: "og:image", content: `${SITE_URL}/og/og-${loaderData.solution.slug}.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: loaderData.solution.title,
          description: d,
          url: `${SITE_URL}/oplossingen/${loaderData.solution.slug}`,
          provider: publisher,
          areaServed: { "@type": "Country", name: "Nederland" },
          inLanguage: "nl-NL",
        }),
        jsonLd(
          breadcrumbs([
            ["Oplossingen", "/oplossingen"],
            [loaderData.solution.title, `/oplossingen/${loaderData.solution.slug}`],
          ]),
        ),
        ...(loaderData.solution.faq ? [jsonLd(faqPage(loaderData.solution.faq))] : []),
      ],
    };
  },
  notFoundComponent: SolutionNotFound,
  component: SolutionPage,
});

function SolutionNotFound() {
  return (
    <Section>
      <h1 className="text-4xl">Deze oplossing bestaat niet</h1>
      <Link to="/oplossingen" className="mt-6 inline-block text-forest underline underline-offset-4">
        Terug naar alle oplossingen
      </Link>
    </Section>
  );
}

function SolutionPage() {
  const { solution } = Route.useLoaderData();
  const others = solution.journeyStep
    ? solutions
        .filter((s) => s.journeyStep !== undefined && s.slug !== solution.slug)
        .sort((a, b) => (a.journeyStep ?? 0) - (b.journeyStep ?? 0))
    : solutions.filter((s) => s.slug !== solution.slug).slice(0, 3);

  // Alleen op systeemkoppelingen staat "eerste maand" links, zodat het groene vak korter blijft.
  const firstMonthLeft = solution.slug === "systeemkoppelingen";
  const signalsBox = (
    <Reveal className="rounded-2xl bg-ink-hero p-8 text-cream md:p-10">
      <Eyebrow tone="home-accent">Wat we vaak zien</Eyebrow>
      <p className="mt-3 text-sm leading-relaxed text-cream/70">
        Klik aan wat herkenbaar is. Hoe meer het is, hoe groter de kans dat hier iets te winnen
        valt.
      </p>
      <SolutionCheck signals={solution.signals} tone="dark" />
    </Reveal>
  );
  const firstMonthBox = (
    <Reveal delay={0.1} className="rounded-xl border border-line bg-shell p-8">
      <p className="hand text-2xl text-forest">Wat je er de eerste maand van ziet</p>
      <p className="mt-3 leading-relaxed text-ink/75">{solution.firstMonth}</p>
    </Reveal>
  );

  return (
    <>
      {solution.image ? (
        <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-ink-hero text-cream sm:min-h-[500px] md:min-h-[560px]">
          <img
            src={solution.image}
            alt={solution.imageAlt ?? ""}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink-hero/40" aria-hidden="true" />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-hero/90 via-ink-hero/45 to-transparent md:from-ink-hero/85 md:via-ink-hero/30 md:to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-hero via-ink-hero/25 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-28 md:pb-16 md:pt-32">
            <div className="max-w-3xl">
              <p
                className="fade-up eyebrow text-sage"
                style={{ animationDelay: "0s", fontSize: "0.875rem" }}
              >
                Oplossing
              </p>
              <h1 className="fade-up mt-6 text-4xl leading-[1.1] md:text-6xl" style={{ animationDelay: "0.08s" }}>
                {solution.title}
              </h1>
              <p
                className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-cream/75"
                style={{ animationDelay: "0.16s" }}
              >
                {solution.intro}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <Section tone="hero" className="!pb-14">
          <Reveal>
            <Eyebrow tone="sage">Oplossing</Eyebrow>
            <h1 className="mt-6 max-w-3xl text-4xl leading-[1.1] md:text-6xl">{solution.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{solution.intro}</p>
          </Reveal>
        </Section>
      )}

      <Section>
        <div className={`grid gap-14 md:grid-cols-2 ${firstMonthLeft ? "md:items-start" : ""}`}>
          {firstMonthLeft ? (
            <div className="flex flex-col gap-6">
              {signalsBox}
              {solution.firstMonth ? firstMonthBox : null}
            </div>
          ) : (
            signalsBox
          )}
          <Reveal delay={0.1}>
            <div className="rounded-xl border border-line bg-shell p-8">
              <p className="hand text-2xl text-forest">Zo pakken we het aan</p>
              <p className="mt-3 leading-relaxed text-ink/75">
                {solution.approach ??
                  "We starten bij wat er al ligt en vullen aan met wat bij jullie anders is. Daardoor staat er sneller iets werkends dan bij bouwen vanaf nul."}
              </p>
              <ol className="mt-6 space-y-3 border-t border-line pt-6">
                {trajectSteps.map((step) => (
                  <li key={step.n} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                    <span className="eyebrow mt-0.5 shrink-0 text-home-accent">{step.n}</span>
                    <span>
                      <span className="font-semibold text-ink">{step.t}.</span> {step.b}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            {!firstMonthLeft && solution.firstMonth ? (
              <div className="mt-6 rounded-xl border border-line bg-shell p-8">
                <p className="hand text-2xl text-forest">Wat je er de eerste maand van ziet</p>
                <p className="mt-3 leading-relaxed text-ink/75">{solution.firstMonth}</p>
              </div>
            ) : null}
            {solution.aiNote ? (
              <div className="mt-6 rounded-xl border border-home-accent/30 p-6">
                <Eyebrow tone="home-accent">AI, concreet</Eyebrow>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{solution.aiNote}</p>
              </div>
            ) : null}
          </Reveal>
        </div>
      </Section>

      <Section tone="shell">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <Eyebrow>Bestaande basis</Eyebrow>
            <p className="mt-4 text-sm text-ink/60">Dit weten we hoe we moeten bouwen.</p>
            <ul className="mt-6 space-y-4">
              {solution.base.map((b) => (
                <li key={b} className="border-t border-line pt-4 leading-relaxed text-ink/80">
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow tone="home-accent">Maatwerk</Eyebrow>
            <p className="mt-4 text-sm text-ink/60">Dit maken we passend voor jullie.</p>
            <ul className="mt-6 space-y-4">
              {solution.custom.map((c) => (
                <li key={c} className="border-t border-line pt-4 leading-relaxed text-ink/80">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {solution.faq ? (
        <Section>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <Eyebrow>Veelgestelde vragen</Eyebrow>
              <h2 className="mt-6 text-3xl md:text-4xl">
                Vragen over {solution.title.toLowerCase()}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              <FaqList items={solution.faq} />
              <Link
                to="/faq"
                className="mt-6 inline-block text-sm text-ink/60 underline underline-offset-4 hover:text-ink"
              >
                Meer vragen en antwoorden
              </Link>
            </Reveal>
          </div>
        </Section>
      ) : null}

      {solution.featured ? (
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <Reveal>
              <Eyebrow>In de praktijk</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-3xl md:text-4xl">
                De zwembadconfigurator die we voor SSPW bouwden
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">
                Drie stappen: formaat, uitvoering en gegevens. De bezoeker stelt zelf samen, ziet
                wat inbegrepen is en wat extra kost. SSPW ontvangt een conceptofferte plus een
                vastgelegde lead.
              </p>
              <Link
                to="/cases/sspw-zwembadconfigurator"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-home-accent px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Bekijk de volledige case: SSPW zwembadconfigurator
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="overflow-hidden rounded-xl border border-line">
                <img
                  src={sspwZwembad}
                  alt="Luchtfoto van een vrijstaande villa met rieten kap, terras en zwembad, project van Sun Sauna & Poolworld"
                  className="block aspect-video w-full object-cover"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>
        </Section>
      ) : null}

      <Section tone="ink">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <Reveal>
            <h2 className="text-3xl md:text-4xl">Zullen we kijken of dit bij jullie past?</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-cream/70">
              Eén gesprek van een half uur is meestal genoeg om te bepalen of hier iets te winnen
              valt.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Bespreek je proces
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-sage">
              {solution.journeyStep ? "Andere stappen in dit proces" : "Andere richtingen"}
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    to="/oplossingen/$slug"
                    params={{ slug: o.slug }}
                    className="text-cream/75 underline underline-offset-4 hover:text-cream"
                  >
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
