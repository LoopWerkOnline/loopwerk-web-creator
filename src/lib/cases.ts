/**
 * Eén bron voor alle cases, zodat de Cases-pagina en de uitgelichte case op
 * de homepage niet uit elkaar lopen. Zo kost een nieuwe case straks alleen
 * een nieuwe entry + detailpagina, geen herontwerp.
 */
export type CaseStudy = {
  slug: string;
  client: string;
  /** Pad naar het klantlogo. Optioneel: zonder logo tonen we de klantnaam als tekst. */
  logo?: string;
  logoAlt?: string;
  title: string;
  description: string;
  result: string;
  /** Optionele kernregel, als eerste getoond op de case-kaart. */
  highlight?: string;
  /** Optioneel: zonder beeld en zonder logo toont de kaart de klantnaam in een rustig vlak. */
  image?: string;
  imageAlt?: string;
  /** Interne route naar de volledige case. Optioneel: niet elke case heeft (al) een eigen pagina. */
  href?: string;
  liveUrl?: string;
  status: "live" | "in-productie";
};

/** Een echte klantreview, letterlijk overgenomen van de bron (bijv. Google). */
export type CaseReview = {
  /** Volledige tekst, zonder aanpassingen. */
  quote: string;
  /** Korte versie voor de homepage: een letterlijk deel van de review. */
  short: string;
  author: string;
  role: string;
  rating: number;
  source: string;
  url: string;
};

/** Google-review van Jacques Gastens (SSPW), 5 sterren. Tekst letterlijk, namen van het team staan er bewust in. */
export const SSPW_REVIEW: CaseReview = {
  quote:
    "Superblij met de nieuwe berekeningstool op onze website! Levi, Gianni en Shaquil, jullie hebben fantastisch werk geleverd. De tool werkt ontzettend soepel, ziet er strak uit en is heel gebruiksvriendelijk voor onze bezoekers. De communicatie verliep vlot en professioneel. Een absolute aanrader!",
  short: "Superblij met de nieuwe berekeningstool op onze website!",
  author: "Jacques Gastens",
  role: "Eigenaar Sun Sauna & Poolworld",
  rating: 5,
  source: "Google",
  url: "https://www.google.com/maps/search/?api=1&query=Loopwerk%20Online",
};

/** Configurator op de site van SSPW. Eén plek: case-kaart, casepagina en homepage linken hiernaar. */
export const SSPW_CONFIGURATOR_URL =
  "https://sspw.nl/verschillende-soorten-zwembaden/bouwkundige-zwembaden/";

export const cases: CaseStudy[] = [
  {
    slug: "sspw-zwembadconfigurator",
    client: "Sun Sauna & Poolworld",
    logo: "/cases/sspw-logo.png",
    logoAlt: "Logo van Sun Sauna & Poolworld",
    title: "Zwembadconfigurator",
    highlight: "Van 45 naar 4 minuten per offerte.",
    description:
      "Bezoekers stellen in drie stappen zelf hun zwembad samen, zien wat standaard inbegrepen is en krijgen een realistische prijsindicatie.",
    result:
      "Aanvraag komt compleet binnen: keuzes, afmetingen en contactgegevens, zonder overtypen.",
    image: "/cases/sspw-belfeld.jpg",
    imageAlt: "Bouwkundig zwembad, project van Sun Sauna & Poolworld te Belfeld",
    href: "/cases/sspw-zwembadconfigurator",
    liveUrl: SSPW_CONFIGURATOR_URL,
    status: "live",
  },
  {
    slug: "s-janssen-tegelwerken",
    client: "S. Janssen Tegelwerken",
    logo: "/cases/s-janssen-logo.png",
    logoAlt: "Logo van S. Janssen Tegelwerken",
    image: "/cases/s-janssen-badkamer.jpg",
    imageAlt:
      "Gerenoveerde badkamer met grote grijze wandtegels, ligbad en zwarte kranen, werk van S. Janssen Tegelwerken",
    title: "Opname-app voor badkamerrenovaties",
    href: "/cases/s-janssen-tegelwerken",
    description:
      "Stijn neemt een badkamerrenovatie op bij de klant thuis. Met de app lopen ze samen alle stappen door, van sloopwerk en leidingwerk tot tegelwerk en kitwerk, en ligt alles meteen vast in plaats van op losse notities.",
    result:
      "Na het bezoek staat er een voorlopige prijsindicatie op basis van zijn eigen prijslijst en gaat de concept-offerte rechtstreeks naar Moneybird.",
    status: "live",
  },
];
