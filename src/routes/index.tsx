import { createFileRoute, Link } from "@tanstack/react-router";

import { Section, Eyebrow } from "@/components/Section";
import { VideoFrame } from "@/components/VideoFrame";
import { Reveal } from "@/components/Reveal";
import { jsonLd, SITE_URL } from "@/lib/schema";
import { RecognitionFlow } from "@/components/infographics";
const demoVideo = "/cases/sspw-configurator-demo.mp4";
const demoPoster = "/cases/sspw-configurator-demo.jpg";
import { solutions, sectors } from "@/lib/content";
import { CaseReviewShort } from "@/components/CaseReview";
import { SSPW_CONFIGURATOR_URL, SSPW_REVIEW } from "@/lib/cases";

const title = "LoopWerk | digitale tools en automatisering voor Nederlandse bedrijven";
const description =
  "Wij bouwen praktische tools en automatiseringen die handmatig werk uit je proces halen. Bekende problemen, een bestaande basis en maatwerk waar het telt.";

const marqueeStats: { k: string; v: string }[] = [
  { k: "20 u", v: "handwerk weggehaald per maand" },
  { k: "3 stappen", v: "van klantvraag naar aanvraag" },
  { k: "1 tool", v: "al in gebruik vanaf dag één" },
  { k: "45 → 3 min", v: "per offerte bij SSPW" },
];

const marqueeQuotes: { text: string; author?: string }[] = [
  { text: "Handmatig werk is prima. Tot je het elke dag opnieuw doet." },
  { text: "Tijd besparen begint niet bij harder werken, maar bij slimmer inrichten." },
  { text: "Automatisering moet werk wegnemen, geen nieuw werk creëren." },
  { text: "Laat systemen het voorwerk doen. Mensen het echte werk." },
];

type TickerItem =
  | ({ kind: "stat" } & (typeof marqueeStats)[number])
  | ({ kind: "quote" } & (typeof marqueeQuotes)[number]);

const factTicker: TickerItem[] = marqueeQuotes.flatMap((q, i) => {
  const stat = marqueeStats[i % marqueeStats.length]!;
  return [
    { kind: "stat" as const, ...stat },
    { kind: "quote" as const, ...q },
  ];
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Sitenaam voor Google: WebSite-gegevens op de homepage.
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "LoopWerk",
        alternateName: ["Loopwerk Online", "loopwerkonline.nl"],
        url: `${SITE_URL}/`,
        inLanguage: "nl-NL",
      }),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-ink-hero text-cream sm:min-h-[680px] md:min-h-[820px]">
        <img
          src="/hero/hero-kantoor.jpg"
          alt="Lichte kantoorruimte met glazen gevel en uitzicht op groen"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_45%] md:object-[64%_55%]"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-hero/90 via-ink-hero/45 to-transparent md:from-ink-hero/85 md:via-ink-hero/30 md:to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-hero via-ink-hero/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="max-w-3xl">
            <p
              className="fade-up eyebrow text-sage"
              style={{ animationDelay: "0s", fontSize: "0.875rem" }}
            >
              Terugkerend werk. Geregeld.
            </p>
            <h1
              className="fade-up mt-6 text-5xl leading-[1.05] md:text-[4.4rem]"
              style={{ animationDelay: "0.08s" }}
            >
              Werk dat elke week terugkomt, hoeft geen{" "}
              <span className="hand text-home-accent text-[1.15em]">handwerk</span>{" "}te blijven
            </h1>
            <p
              className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-cream/80"
              style={{ animationDelay: "0.16s" }}
            >
              LoopWerk bouwt digitale tools en automatiseringen voor Nederlandse bedrijven. Vanuit een herkenbaar probleem ontwikkelen wij een oplossing die aansluit op jullie proces.
            </p>
            <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
              <Link
                to="/contact"
                className="rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Bespreek je proces
              </Link>
              <Link
                to="/scan"
                className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Doe de scan (4 min) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cijfers */}
      <Reveal className="relative overflow-hidden border-y border-cream/10 bg-ink-hero py-9">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-hero to-transparent md:w-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-hero to-transparent md:w-40"
          aria-hidden="true"
        />
        <div className="marquee flex w-max">
          {[...factTicker, ...factTicker].map((s, i) =>
            s.kind === "stat" ? (
              <div
                key={i}
                className="flex shrink-0 items-center gap-4 border-l border-cream/10 px-8 first:border-l-0 md:px-12"
              >
                <span className="text-3xl font-semibold text-home-accent md:text-4xl">
                  {s.k}
                </span>
                <span className="max-w-[11rem] text-sm leading-snug text-cream/85">{s.v}</span>
              </div>
            ) : (
              <div
                key={i}
                className="flex shrink-0 flex-col justify-center gap-2 border-l border-cream/10 px-8 md:px-12"
              >
                <p className="max-w-[22rem] text-base italic leading-snug text-cream/90">
                  “{s.text}”
                </p>
                {s.author ? (
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-home-accent">
                    {s.author}
                  </p>
                ) : null}
              </div>
            ),
          )}
        </div>
      </Reveal>

      {/* Herkenning */}
      <Section>
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-24">
          <Reveal className="flex flex-col justify-center rounded-3xl bg-ink-hero p-8 text-cream sm:p-10 md:aspect-square md:p-12">
            <Eyebrow tone="home-accent" size="lg">Herkenbaar?</Eyebrow>
            <h2 className="mt-6 text-3xl leading-tight text-cream md:text-4xl">
              Eén klantvraag, vier keer handwerk
            </h2>
            <p className="mt-4 leading-relaxed text-cream/75">
              Informatie opvragen bij de klant, opties en prijzen bij elkaar zoeken, gegevens
              verwerken in een ander systeem en later nog eens opvolgen. Elk stuk kost weinig tijd.
              Bij elkaar meer dan je denkt.
            </p>
            <p className="mt-4 leading-relaxed text-cream/75">
              Wij besparen onnodig werk door processen slimmer in te richten.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <RecognitionFlow className="w-full" />
          </Reveal>
        </div>
      </Section>

      {/* Oplossingen */}
      <Section tone="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow size="lg">Oplossingen</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-3xl leading-tight md:text-4xl">
              Bekende problemen, waar we al een richting voor hebben
            </h2>
          </div>
          <Link to="/oplossingen" className="text-sm font-semibold text-forest underline underline-offset-4">
            Alle oplossingen
          </Link>
        </Reveal>

        <div className="mt-12 rounded-3xl bg-ink-hero p-6 md:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link
                  to="/oplossingen/$slug"
                  params={{ slug: s.slug }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-cream p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-home-accent hover:shadow-lg"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-home-accent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-ink/70">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Sectoren */}
      <Section>
        <Reveal>
          <Eyebrow size="lg">Sectoren</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl leading-tight md:text-4xl">
            We kennen het werk waar de tijd in gaat zitten
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2 sm:gap-x-20 sm:gap-y-10">
          {sectors.map((s, i) => (
            <Reveal key={s.slug} delay={Math.min(i, 3) * 0.08}>
              <h3 className="text-2xl md:text-3xl">{s.title}</h3>

              {s.image ? (
                <div className="flip-scene mt-5 aspect-[3/2] w-full max-w-lg">
                  <div className="flip-inner h-full w-full">
                    <img
                      src={s.image}
                      alt={s.imageAlt ?? s.title}
                      loading="lazy"
                      className="flip-face absolute inset-0 h-full w-full rounded-2xl object-cover"
                    />
                    <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center gap-2 rounded-2xl bg-ink-hero p-6 md:p-8">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-home-accent">
                        Herkenbaar?
                      </span>
                      <p className="text-sm leading-snug text-cream/90 md:text-base md:leading-relaxed">{s.seen[0]}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-5 text-base leading-relaxed text-ink/70">{s.short}</p>
              )}
            </Reveal>
          ))}
        </div>
      </Section>


      {/* Uitgelichte case */}
      <Section tone="ink">
        <div className="grid gap-12 grid-cols-1 lg:grid-cols-[1.65fr_1fr] lg:items-start lg:gap-16">
          <Reveal>
            <VideoFrame
              src={demoVideo}
              poster={demoPoster}
              alt="Demo van de SSPW-zwembadconfigurator: van opties kiezen tot complete aanvraag"
              label="Zwembadconfigurator demo"
              variant="dark"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow tone="home-accent" size="lg">UITGELICHTE CASE</Eyebrow>
            <h2 className="mt-6 text-3xl leading-tight text-cream md:text-4xl">Sun Sauna &amp; Poolworld</h2>
            <p className="hand text-home-accent mt-8 text-2xl leading-snug md:text-3xl">
              “Wat kost een zwembad ongeveer?”
            </p>
            <p className="mt-6 leading-relaxed text-cream/75">
              Voor Jacques begon een aanvraag vaak pas echt in de zaak. Klanten kwamen langs om samen een zwembad samen te stellen. Zo’n gesprek kon al snel een uur duren, en soms kwam pas bij de uiteindelijke prijs naar voren dat die helemaal niet aansloot bij wat de klant in gedachten had.
            </p>
            <p className="mt-4 leading-relaxed text-cream/75">
              Samen met SSPW bouwden we daarom een configurator die klanten vooraf door de belangrijkste keuzes en de bijbehorende prijsrichting leidt. Zo komen mensen beter voorbereid binnen, hebben ze eerder een realistisch beeld van wat mogelijk is en begint het gesprek met Jacques een stuk verder.
            </p>
            <CaseReviewShort review={SSPW_REVIEW} />
            <div className="mt-8 flex flex-col items-start gap-4">
              <Link
                to="/cases/sspw-zwembadconfigurator"
                className="inline-flex items-center gap-2 rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Lees de hele case
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={SSPW_CONFIGURATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-cream/90 underline underline-offset-4"
              >
                Bekijk de configurator ↗
              </a>
            </div>
          </Reveal>
        </div>
      </Section>


      {/* Hoe we werken */}
      <Section tone="cream">
        <Reveal>
          <Eyebrow size="lg">Hoe we werken</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl leading-tight md:text-4xl">
            Kijken naar jouw proces, bepalen wat beter kan, dan pas bouwen
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { n: "01", t: "Proces doorlopen", b: "We kijken mee met hoe het nu gaat en waar de tijd blijft hangen." },
            { n: "02", t: "Waarde bepalen", b: "Levert het te weinig op, dan zeggen we dat voordat er iets gebouwd wordt." },
            { n: "03", t: "Bouwen en bijstellen", b: "Bestaande basis, maatwerk waar nodig, en meekijken bij de eerste echte aanvragen." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="border-t border-line pt-6">
              <span className="eyebrow text-home-accent" style={{ fontSize: "0.875rem" }}>
                {s.n}
              </span>
              <h3 className="mt-3 text-2xl">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{s.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Over + CTA */}
      <Section tone="ink">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-end">
          <Reveal>
            <Eyebrow tone="sage" size="lg">OVER ONS</Eyebrow>
            <h2 className="mt-6 text-3xl leading-tight md:text-4xl">
              Nuchter, concreet en eerlijk over wat iets oplevert
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-cream/70">
              Je praat met de mensen die het ook bouwen. Geen rapporten waar niemand op zit te
              wachten, maar iets werkends om op te reageren.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Bespreek je proces
              </Link>
              <Link
                to="/over-loopwerk"
                className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Over LoopWerk
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="hand text-3xl text-sage">
              Vertel wat er nu handmatig gaat, dan zeggen wij of er iets te winnen valt.
            </p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
