import { createFileRoute, Link } from "@tanstack/react-router";

import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SITE_URL } from "@/lib/schema";

const title = "Case: opname-app voor badkamerrenovaties, S. Janssen Tegelwerken | LoopWerk";
const description =
  "Hoe S. Janssen Tegelwerken een badkamerrenovatie samen met de klant opneemt op de tablet, met een prijsindicatie op de eigen prijslijst en een concept-offerte in Moneybird.";

const siteUrl = "https://www.sjanssentegelwerken.nl";

export const Route = createFileRoute("/cases/s-janssen-tegelwerken")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: `${SITE_URL}/og/og-s-janssen.jpg` },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseSJanssen,
});

/** Wat er bij een badkamerrenovatie allemaal langs moet. Bron: de stappen in de app. */
const posten = [
  "Sloopwerk",
  "Leidingwerk en installaties",
  "Cementdekvloer",
  "Metselwerk",
  "Ombouw toilet",
  "Waterdicht maken",
  "Tegelwerk",
  "Plafond",
  "Stucwerk",
  "Kitwerk",
];

/** Van bezoek naar offerte, zoals de app het nu doet. */
const stappen = [
  {
    t: "Opname aan tafel",
    b: "Wensen, maten en keuzes per stap, met de tekening van de badkamerwinkel erbij. Wat niet van toepassing is, zet Stijn met één tik uit.",
  },
  {
    t: "Prijsindicatie",
    b: "Berekend met Stijns eigen prijslijst en vaste rekenregels. Geen AI: elke post is na te rekenen en per post aan te passen.",
  },
  {
    t: "Overzicht voor de klant",
    b: "Wat er gaat gebeuren en wat niet inbegrepen is, als PDF of om direct te delen.",
  },
  {
    t: "Concept-offerte in Moneybird",
    b: "In het format van Stijns eigen offertes. Hij controleert hem en verstuurt vanuit Moneybird, zoals hij gewend is.",
  },
];

/** Schermen uit de app, met een verzonnen voorbeeldklant. Bewust geen prijzen van Stijn in beeld. */
const schermen = [
  {
    src: "/cases/s-janssen-app-stap.jpg",
    alt: "Stap Cementdekvloer in de opname-app: status Afgerond en de keuze Nieuwe cementdekvloer, links alle stappen met vinkjes",
    t: "Stap voor stap aan tafel",
    b: "Per stap tikken Stijn en de klant de keuzes aan. Links ziet hij wat al is afgerond.",
  },
  {
    src: "/cases/s-janssen-app-overzicht.jpg",
    alt: "Overzicht in de opname-app met alle stappen afgerond en de tekst Wat we gaan doen",
    t: "Alles in één overzicht",
    b: "Na de laatste stap staat er een overzicht van wat er gaat gebeuren, met de prijsindicatie eronder.",
  },
  {
    src: "/cases/s-janssen-app-document.jpg",
    alt: "Document voor de klant met logo van S. Janssen Tegelwerken, klantgegevens en de lijst Wat we gaan doen",
    t: "Meteen een document voor de klant",
    b: "Als PDF, om te delen of te kopiëren. De klant weet direct wat er wel en niet inbegrepen is.",
  },
];

const uitkomsten = [
  "Wat aan tafel besproken wordt, ligt meteen vast in plaats van in notities of WhatsApp.",
  "De klant ziet tijdens het bezoek al wat er gaat gebeuren en wat niet inbegrepen is.",
  "De prijsindicatie komt uit Stijns eigen prijzen, die hij zelf beheert.",
  "Van opname naar concept-offerte zonder iets over te typen.",
];

function CaseSJanssen() {
  return (
    <>
      <Section tone="hero">
        <div className="grid gap-10 md:grid-cols-[1.3fr_auto] md:items-start md:gap-16">
          <Reveal>
            <Eyebrow tone="sage">Case · S. Janssen Tegelwerken</Eyebrow>
            <h1 className="mt-6 max-w-4xl text-5xl leading-[1.08] md:text-6xl">
              Hoe Stijn een badkamer <span className="hand text-[1.1em]">aan tafel</span> opneemt
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/75">
              Stijn renoveert badkamers. Een klus begint bij de klant thuis: wensen bespreken, meten
              en kijken wat eruit moet. Daarna begon het rekenwerk pas. Welke materialen zijn nodig,
              marge erbij, werkuren erbij, en dan een offerte.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Bespreek je proces
              </Link>
              <a
                href={siteUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Bekijk sjanssentegelwerken.nl
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="justify-self-center md:mt-[2.625rem] md:justify-self-end">
            <img
              src="/cases/s-janssen-logo.png"
              alt="Logo van S. Janssen Tegelwerken"
              className="h-32 w-auto rounded-xl md:h-36"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="shell">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow>De uitdaging</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight md:text-5xl">
              Alles wat besproken werd, moest achteraf nog een prijs worden
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              Bij een badkamerrenovatie hangt de prijs af van veel losse keuzes. Wordt er gesloopt
              of kan het over de oude tegels heen? Moeten leidingen verplaatst worden? Komt er een
              nieuwe dekvloer, een verlaagd plafond, een betegelde wc? Elke keuze is een post op de
              offerte.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              Vaak kreeg Stijn een tekening mee van de badkamerwinkel. De rest stond in zijn
              aantekeningen, in zijn hoofd en soms in WhatsApp. Pas na het bezoek kon hij alles bij
              elkaar zetten en uitrekenen. Dat werk wilde hij naar de keukentafel halen, samen met
              de klant.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {posten.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-sm text-ink/70"
                >
                  {p}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:mt-[2.3125rem]">
            <figure className="overflow-hidden rounded-xl border border-line lg:h-full">
              <img
                src="/cases/s-janssen-badkamer-staand.jpg"
                alt="Gerenoveerde badkamer met grote grijze wandtegels, ligbad en zwarte kranen, werk van S. Janssen Tegelwerken"
                className="block aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <Eyebrow tone="home-accent">De aanpak</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight md:text-5xl">
              Eén app, samen met de klant doorlopen
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">
              We bouwden een app voor de tablet die Stijn tijdens het bezoek gebruikt. Hij loopt de
              klus stap voor stap door, van soort klus en sloopwerk tot tegelwerk en kitwerk. Elke
              stap heeft een status, maar niets blokkeert het gesprek: snelheid gaat voor
              volledigheid.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-cream/75">
              De volgorde van de stappen komt uit Stijns eigen omschrijving van hoe hij een klus
              opneemt. De app volgt zijn werkwijze, niet andersom.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-4">
              {stappen.map((s, i) => (
                <li
                  key={s.t}
                  className="flex gap-5 rounded-2xl border border-cream/10 bg-cream/5 p-6 transition-colors hover:bg-cream/10"
                >
                  <span className="font-display text-3xl leading-none text-home-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-cream">{s.t}</p>
                    <p className="mt-1.5 text-base leading-relaxed text-cream/70">{s.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section tone="shell">
        <Reveal>
          <Eyebrow>Uit de app</Eyebrow>
          <h2 className="mt-5 text-4xl leading-tight md:text-5xl">Zo ziet de opname eruit</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">
            Schermen van de app op de tablet, met een verzonnen voorbeeldklant. De bedragen uit
            Stijns prijslijst laten we hier bewust weg.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {schermen.map((sc, i) => (
            <Reveal key={sc.src} delay={i * 0.08} className={i === 0 ? "lg:col-span-2" : ""}>
              <figure className="group">
                <div className="overflow-hidden rounded-2xl border border-line bg-cream shadow-sm transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:shadow-[0_24px_50px_-28px_rgba(23,43,33,0.45)] motion-reduce:transition-none">
                  <img
                    src={sc.src}
                    alt={sc.alt}
                    loading="lazy"
                    className="block w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                <figcaption className={`mt-4 ${i === 0 ? "max-w-2xl" : ""}`}>
                  <p className="font-semibold text-ink">{sc.t}</p>
                  <p className="mt-1 text-base leading-relaxed text-ink/70">{sc.b}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-10">
            <Reveal>
              <Eyebrow>Het resultaat</Eyebrow>
              <p className="mt-6 text-2xl leading-snug">
                Het rekenwerk gebeurt niet meer achteraf, maar tijdens het bezoek.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-ink/75">
                De app is sinds november in gebruik. Stijn rondt het bezoek af met een overzicht dat
                de klant meteen kan inzien, en heeft daarna een concept-offerte klaarstaan in
                Moneybird.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-line bg-shell p-8 md:p-10">
              <p className="hand text-3xl leading-snug text-forest md:text-4xl">
                De app vervangt het vakmanschap niet.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/70">
                Stijn bepaalt de prijs. De app zorgt dat alle posten langskomen en dat het rekenwerk
                klaarstaat als hij de offerte verstuurt.
              </p>
            </Reveal>
          </div>
          <Reveal
            delay={0.2}
            className="flex h-full flex-col justify-center rounded-2xl bg-ink-hero p-8 text-cream md:p-10"
          >
            <ul className="space-y-4">
              {uitkomsten.map((li) => (
                <li key={li} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-home-accent"
                  />
                  <span className="text-base leading-relaxed text-cream/85">{li}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <Reveal>
          <Eyebrow tone="sage">Verder praten</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-4xl leading-tight md:text-5xl">
            Begint jouw offerte ook pas na het bezoek?
          </h2>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Bespreek je proces
            </Link>
            <Link
              to="/cases"
              className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              Bekijk alle cases
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
