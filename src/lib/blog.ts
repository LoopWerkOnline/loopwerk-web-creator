/**
 * Blogartikelen. Getypte data in plaats van markdown, zodat er geen extra dependency nodig is
 * en teksten net als in content.ts direct te bewerken zijn.
 *
 * Schrijfregels: sectorgericht en functioneel, iets wat de lezer vandaag kan toepassen.
 * Persoonlijk, nuchter Nederlands, niet fancy. Lopende tekst, geen opsommingen.
 * Het gaat over de lezer, niet over ons; LoopWerk hooguit subtiel in de afsluiter.
 * AI altijd concreet: wat AI doet en wat de mens doet. Geen cijfers zonder bron.
 */

export type BlogBlock =
  /** Lopende tekst. Een bron als link: [tekst](https://…); een interne link: [tekst](/cases) */
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  /** Een prompt die de lezer kan kopiëren. Tekst tussen [haken] vult de lezer zelf in. */
  | { type: "prompt"; text: string }
  /** Een kleine rekentabel; scrolt op mobiel horizontaal. Lege cellen mogen (bv. een kolom om zelf in te vullen). */
  | { type: "table"; head: string[]; rows: string[][] }
  /** Bronnenlijst onderaan, in kleinere letters. Links als in "p". */
  | { type: "sources"; items: string[] }
  /** Kaartjes in de stijl van een jaaroverzicht (donkergroen, koperen label). */
  | { type: "cards"; items: { label: string; text: string }[] }
  /**
   * Genummerde stappen of punten met een korte kop. "grid" = naast elkaar, "rows" = onder elkaar
   * met de kop links (voor langere teksten).
   */
  | {
      type: "steps";
      layout: "grid" | "rows";
      numbered?: boolean;
      items: { title: string; text: string }[];
    }
  /** Een rekensom of formule, uitgelicht. */
  | { type: "formula"; label: string; text: string }
  /** Korte vragen om af te vinken. */
  | { type: "checklist"; items: string[] }
  /** Een persoonlijk verhaal of zijstap, in een kader. */
  | { type: "aside"; text: string }
  /** Foto over de volle breedte van de tekstkolom. */
  | { type: "photo"; src: string; alt: string }
  /** Voorbeeld met foto ernaast (bv. een case). */
  | { type: "feature"; image: string; imageAlt: string; text: string };

export type BlogAuthor = {
  name: string;
  initials: string;
  role: string;
  color: string;
  /** Anker op /over-loopwerk en bestandsnaam van de foto in public/team/. */
  slug: string;
};

/** Schrijvers; gelijk aan het team op /over-loopwerk. */
export const blogAuthors = {
  levi: {
    name: "Levi Kempen",
    initials: "LK",
    role: "Mede-oprichter",
    color: "var(--forest)",
    slug: "levi-kempen",
  },
  gianni: {
    name: "Gianni Geurtjens",
    initials: "GG",
    role: "Mede-oprichter",
    color: "var(--home-accent)",
    slug: "gianni-geurtjens",
  },
  shaquil: {
    name: "Shaquil Reyes",
    initials: "SR",
    role: "Mede-oprichter",
    color: "var(--ink-hero)",
    slug: "shaquil-reyes",
  },
} satisfies Record<string, BlogAuthor>;

export type BlogPost = {
  slug: string;
  title: string;
  /** Kortere titel voor Google (max. ± 60 tekens) als de gewone titel te lang is. */
  seoTitle?: string;
  excerpt: string;
  /** Kortere omschrijving voor Google (max. ± 155 tekens) als het excerpt te lang is. */
  metaDescription?: string;
  /** ISO-datum, bv. 2026-09-24 */
  date: string;
  /** Datum van de laatste inhoudelijke wijziging (optioneel, voor de sitemap). */
  updated?: string;
  author: BlogAuthor;
  readingMinutes: number;
  /** Reeks of sector, getoond boven de titel. */
  label: string;
  image: string;
  imageAlt: string;
  /** Deelbeeld van 1200 × 630 (og:image). Zonder dit veld wordt `image` gebruikt. */
  ogImage?: string;
  /** Afwijkende titel voor delen op sociale media (og:title). */
  ogTitle?: string;
  /** Zoekwoorden voor de gestructureerde data. */
  keywords?: string[];
  /** Toon het excerpt bovenaan het artikel (standaard ja). Uit als het excerpt alleen voor de kaart is. */
  excerptInArticle?: boolean;
  /** Kaartjes rechts in de hero (alleen op grotere schermen). */
  heroCards?: { label: string; text: string }[];
  /** Eigen tekst voor het blok "Verder praten" onderaan. */
  cta?: { title: string; text: string };
  /** Slugs voor "Lees ook"; anders de eerste andere blogs. */
  related?: string[];
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "5-chatgpt-prompts-om-sneller-nieuwe-klanten-te-vinden-installatiebedrijf",
    title: "5 ChatGPT-prompts om sneller nieuwe klanten te vinden als installatiebedrijf",
    seoTitle: "ChatGPT-prompts voor installateurs: sneller klanten vinden",
    excerpt:
      "Geen verhaal over de toekomst van AI, maar vijf prompts die je vandaag kunt kopiëren. Van je ideale klant bepalen tot een aanvraag nalopen.",
    date: "2026-09-24",
    author: blogAuthors.levi,
    readingMinutes: 6,
    label: "Bouw & installatie",
    image: "/sectoren/sector-bouw.jpg",
    imageAlt: "Vakman aan het werk op een bouwplaats",
    body: [
      {
        type: "p",
        text: "Je bent goed in je vak. Warmtepompen, zonnepanelen, een complete badkamer: je weet precies hoe het moet. Waar je minder zin in hebt, is het zoekwerk eromheen. Uitzoeken wie je volgende klant kan zijn, een mail schrijven die niet klinkt als reclame, en aanvragen nalopen die half binnenkomen.",
      },
      {
        type: "p",
        text: "Dat zoek- en schrijfwerk kan ChatGPT prima voor je voorbereiden. Beslissen doe je nog steeds zelf. Hieronder staan vijf prompts die je zo kunt kopiëren. Alles tussen [haken] vul je zelf in. Hoe concreter je dat doet, hoe beter het antwoord.",
      },
      { type: "h2", text: "Eerst even dit" },
      {
        type: "p",
        text: "Zoek je naar echte bedrijven in jouw regio, gebruik dan een versie van ChatGPT die op internet kan zoeken. Zonder zoekfunctie verzint hij soms namen die heel echt klinken. Controleer daarom altijd even de website of het KvK-nummer voordat je iemand benadert. En plak geen namen, adressen of telefoonnummers van klanten in ChatGPT. Die heeft hij voor deze vragen ook niet nodig.",
      },
      { type: "h2", text: "1. Bepaal wie je eigenlijk zoekt" },
      {
        type: "p",
        text: "De meeste installateurs zeggen dat ze voor iedereen werken. Dat klopt, maar zo vind je niemand. Begin daarom bij je beste klussen van het afgelopen jaar en laat ChatGPT het patroon zoeken.",
      },
      {
        type: "prompt",
        text: "Ik heb een installatiebedrijf in [regio] en doe vooral [soort werk, bijv. warmtepompen en ventilatie]. Mijn drie beste klussen van het afgelopen jaar waren: [klus 1], [klus 2] en [klus 3]. Beschrijf op basis daarvan drie typen klanten waar ik me op zou moeten richten. Geef per type in een paar zinnen aan waarom ze interessant zijn, waar ze online naar zoeken en welk moment ze over de streep trekt.",
      },
      {
        type: "p",
        text: "Vaak komt er iets uit wat je al wist, maar nooit had opgeschreven. Denk aan VvE-beheerders met oude cv-installaties, of aannemers zonder eigen installateur. Dat is je vertrekpunt voor de rest.",
      },
      { type: "h2", text: "2. Zoek bedrijven in je regio" },
      {
        type: "p",
        text: "Nu je weet wie je zoekt, laat je ChatGPT een eerste lijst maken. Vraag altijd om de bron, dan kun je snel checken of het klopt.",
      },
      {
        type: "prompt",
        text: "Zoek op internet naar [type bedrijf, bijv. VvE-beheerders of woningcorporaties] binnen 30 kilometer van [plaats]. Maak een tabel met de naam, plaats, website en een korte reden waarom ze installatiewerk zouden kunnen uitbesteden. Noem alleen bedrijven waarvan je de website hebt gevonden en zet de link erbij.",
      },
      {
        type: "p",
        text: "Zie de lijst als ruwe grondstof. Streep weg wat niet past en houd er een stuk of tien over. Tien goede namen zijn meer waard dan honderd willekeurige.",
      },
      { type: "h2", text: "3. Bereid je eerste contact voor" },
      {
        type: "p",
        text: "Voordat je belt of mailt, wil je weten wat zo’n bedrijf doet en waar jij kunt helpen. Kopieer de tekst van hun website en laat ChatGPT de samenvatting maken.",
      },
      {
        type: "prompt",
        text: "Hieronder staat de tekst van de website van [bedrijf]. Vat in vijf regels samen wat ze doen, voor wie ze werken en waar ik als installateur voor [soort werk] bij kan helpen. Bedenk daarna twee open vragen die ik in een eerste gesprek kan stellen. [plak hier de tekst van de website]",
      },
      {
        type: "p",
        text: "Die twee vragen zijn goud waard. Je belt dan niet om iets te verkopen, maar om iets te vragen. Dat gesprek loopt bijna altijd beter.",
      },
      { type: "h2", text: "4. Schrijf een mail die niet klinkt als spam" },
      {
        type: "p",
        text: "ChatGPT schrijft uit zichzelf graag in reclametaal. Vol enthousiasme, veel uitroeptekens. Dat moet je hem dus uitdrukkelijk afleren in je prompt.",
      },
      {
        type: "prompt",
        text: "Schrijf een korte mail van maximaal 120 woorden aan de [functie, bijv. technisch beheerder] van [bedrijf]. Wij zijn [jouw bedrijf] en doen [soort werk] in [regio]. De aanleiding is [iets concreets, bijv. dat ze complexen uit de jaren zeventig beheren]. Geen verkooppraat, geen superlatieven en geen uitroeptekens. Schrijf in gewoon Nederlands in de je-vorm en eindig met één simpele vraag.",
      },
      {
        type: "p",
        text: "Lees de mail daarna hardop en maak hem van jou. Klinkt een zin niet als iets wat je zelf zou zeggen, dan haal je hem weg. En mail je ongevraagd naar bedrijven, houd je dan aan de regels voor zakelijke mail en geef altijd de mogelijkheid om je af te melden.",
      },
      { type: "h2", text: "5. Loop binnenkomende aanvragen na" },
      {
        type: "p",
        text: "Een lead die binnenkomt en daarna blijft liggen, is net zo goed verloren. Vaak blijft een aanvraag hangen omdat er informatie ontbreekt. Dan ben je twee mails verder voordat je een prijs kunt geven. Laat ChatGPT je helpen om die gaten in één keer te zien.",
      },
      {
        type: "prompt",
        text: "Hieronder staat een aanvraag die via onze website binnenkwam. Welke informatie mist er nog om een prijsindicatie te geven voor [soort werk]? Schrijf daarna een korte, vriendelijke mail waarin ik in één keer naar die ontbrekende punten vraag. [plak hier de aanvraag, zonder naam, adres of telefoonnummer]",
      },
      {
        type: "p",
        text: "Zo gaat er één mail de deur uit in plaats van drie, en weet de klant meteen dat je ermee bezig bent.",
      },
      { type: "h2", text: "Wat ChatGPT hier niet voor je doet" },
      {
        type: "p",
        text: "Hij bepaalt niet wie een goede klant voor jou is. Dat weet jij beter. Hij rekent ook geen betrouwbare prijzen uit, want een taalmodel voorspelt tekst en rekent niet echt. En bellen doet hij al helemaal niet. Zie hem als een snelle assistent die het voorwerk doet, zodat jij meer tijd overhoudt voor het gesprek zelf.",
      },
      {
        type: "p",
        text: "Wil je ergens beginnen? Trek deze week een halfuur uit voor prompt 1 en 2. Dan heb je aan het eind van dat halfuur een scherper beeld van je klant en een eerste lijst met namen. En merk je vooral dat prompt 5 steeds terugkomt, omdat aanvragen half binnenkomen? Dat is precies het stuk waar wij bij LoopWerk mee bezig zijn.",
      },
    ],
  },
  {
    slug: "6-redenen-waarom-kleine-bedrijven-achterlopen-met-digitalisering",
    title: "6 redenen waarom kleine bedrijven achterlopen met digitalisering",
    seoTitle: "6 redenen waarom kleine bedrijven achterlopen met digitalisering",
    metaDescription:
      "Kleine bedrijven digitaliseren trager dan grote. Zes redenen waarom, en wanneer digitaliseren voor een klein bedrijf wél de moeite waard is.",
    excerpt:
      "Grote bedrijven digitaliseren gemiddeld sneller dan kleine. Dat is niet per se een probleem, en al helemaal geen reden om zelf maar alles tegelijk aan te pakken. Zes redenen waarom kleinere bedrijven achterblijven, en wanneer digitalisering wél de moeite waard is.",
    date: "2026-09-30",
    author: blogAuthors.gianni,
    readingMinutes: 7,
    label: "Eerlijk advies",
    image: "/oplossingen/opl-5.jpg",
    imageAlt: "Ondernemer aan de telefoon die aantekeningen maakt achter zijn laptop",
    body: [
      {
        type: "p",
        text: "Grote bedrijven gebruiken gemiddeld meer digitale systemen, automatisering en AI dan kleine bedrijven. Dat klinkt misschien alsof kleinere ondernemingen simpelweg achterlopen en zo snel mogelijk moeten digitaliseren.",
      },
      { type: "p", text: "Maar zo eenvoudig is het niet." },
      {
        type: "p",
        text: "Een bedrijf met vijf medewerkers heeft andere processen, budgetten en behoeften dan een organisatie met vijfhonderd medewerkers. Meer software betekent daarom niet automatisch een beter bedrijf.",
      },
      {
        type: "p",
        text: "De belangrijkere vraag is: waarom digitaliseren kleinere bedrijven minder snel, en wanneer is dat eigenlijk een probleem?",
      },
      { type: "h2", text: "Kleine bedrijven zijn gemiddeld minder digitaal" },
      {
        type: "p",
        text: "Cijfers van Eurostat laten zien dat kleinere bedrijven in Europa duidelijk minder digitaal zijn dan grote organisaties.",
      },
      {
        type: "p",
        text: "In 2025 had 31,2% van de kleine Europese bedrijven een zeer lage digitale intensiteit. Bij grote bedrijven was dat slechts 3,7%. Aan de andere kant had 42,7% van de grote bedrijven een zeer hoge digitale intensiteit, tegenover 7,3% van de kleine bedrijven (bron: [Eurostat, 2026](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/wdn-20260528-1)).",
      },
      {
        type: "p",
        text: "Eurostat kijkt hierbij onder andere naar het gebruik van technologieën zoals cloudoplossingen, e-commerce en kunstmatige intelligentie.",
      },
      {
        type: "p",
        text: "Daarbij is wel een belangrijke kanttekening nodig: in deze Eurostat-statistiek betekent een klein bedrijf een onderneming met 10 tot 49 werkzame personen. Bedrijven met minder dan 10 medewerkers zijn hierin dus niet meegenomen.",
      },
      {
        type: "p",
        text: "Juist voor die kleinere bedrijven geeft onderzoek van het CBS meer inzicht. Het CBS onderzocht Nederlandse microbedrijven met 2 tot 9 werkzame personen. In 2025 gebruikte 13,8% van deze bedrijven minimaal één van zeven onderzochte AI-technologieën. Bij bedrijven met 10 tot 249 werkzame personen was dat 29,8%, en bij grote bedrijven met 250 of meer werkzame personen 66,2% (bron: [CBS, 2026](https://www.cbs.nl/nl-nl/longread/rapportages/2026/gebruik-van-ai-technologie-door-nederlandse-microbedrijven)).",
      },
      {
        type: "p",
        text: "AI is natuurlijk maar één onderdeel van digitalisering, maar de cijfers laten wel hetzelfde patroon zien: hoe groter het bedrijf, hoe vaker geavanceerdere digitale technologie wordt gebruikt.",
      },
      { type: "p", text: "Waarom is dat zo?" },
      { type: "h2", text: "1. Er is minder tijd om nieuwe systemen uit te zoeken" },
      {
        type: "p",
        text: "In een klein bedrijf zijn medewerkers vaak verantwoordelijk voor meerdere taken tegelijk. De eigenaar houdt zich bijvoorbeeld niet alleen bezig met klanten en verkoop, maar ook met planning, administratie, personeel en leveranciers. Het onderzoeken, testen en implementeren van een nieuw systeem moet daar tussendoor gebeuren.",
      },
      {
        type: "p",
        text: "De OECD noemt beperkte interne capaciteit daarom als een belangrijke belemmering voor digitalisering bij kleinere bedrijven. Ook uit de OECD D4SME Survey van 2025 blijkt dat tijd een rol speelt: 39% van de ondervraagde mkb-bedrijven noemde onvoldoende tijd voor training als uitdaging bij digitalisering (bron: [OECD, 2025](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html)).",
      },
      {
        type: "p",
        text: "Een oplossing kan dus interessant zijn, maar wanneer de implementatie veel tijd vraagt, wordt deze gemakkelijk uitgesteld.",
      },
      { type: "h2", text: "2. De investering is relatief groter" },
      {
        type: "p",
        text: "Een systeem dat voor een groot bedrijf relatief goedkoop is, kan voor een klein bedrijf een flinke investering zijn. Niet alleen de aanschaf telt mee: denk ook aan implementatie, abonnementskosten, onderhoud, training en koppelingen met bestaande systemen.",
      },
      {
        type: "p",
        text: "In de OECD D4SME Survey noemde 40% van de onderzochte bedrijven onderhoudskosten van digitale oplossingen als uitdaging. Hardwarekosten werden door 32% genoemd (bron: [OECD, 2025](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html)).",
      },
      {
        type: "p",
        text: "Voor een klein bedrijf moet daarom vaak veel duidelijker zijn wat een investering daadwerkelijk oplevert. Een automatisering die €5.000 kost maar slechts enkele minuten per maand bespaart, is waarschijnlijk niet interessant. Een kleinere oplossing die iedere week meerdere uren handmatig werk voorkomt, kan juist wel aantrekkelijk zijn.",
      },
      { type: "h2", text: "3. Digitale kennis is niet altijd intern aanwezig" },
      {
        type: "p",
        text: "Grote organisaties kunnen IT-specialisten, developers of data-analisten in dienst hebben. Bij een bedrijf met vijf medewerkers is dat meestal niet realistisch.",
      },
      {
        type: "p",
        text: "Dat betekent dat een ondernemer zelf moet bepalen welke software geschikt is, welke processen geautomatiseerd kunnen worden, hoe verschillende systemen gekoppeld worden en wat veilig en betrouwbaar is.",
      },
      {
        type: "p",
        text: "De OECD noemt een gebrek aan digitale kennis en vaardigheden als één van de structurele obstakels voor digitalisering binnen het mkb. Daardoor kan het lastig zijn om onderscheid te maken tussen iets dat daadwerkelijk waarde toevoegt en technologie die vooral interessant klinkt.",
      },
      { type: "h2", text: "4. Niet ieder handmatig proces hoeft geautomatiseerd te worden" },
      {
        type: "p",
        text: "Dit is misschien wel de belangrijkste nuance. Minder digitalisering betekent niet automatisch dat een bedrijf inefficiënt werkt.",
      },
      {
        type: "p",
        text: "Stel dat iemand twee keer per maand een eenvoudig Excel-bestand bijwerkt en daar vijf minuten mee bezig is. Daar een compleet softwaresysteem voor bouwen, heeft waarschijnlijk weinig zin.",
      },
      {
        type: "p",
        text: "Het wordt anders wanneer iemand iedere dag gegevens uit e-mails overtypt, dezelfde berekening opnieuw maakt, ontbrekende informatie moet opvragen of offertes handmatig moet opvolgen. Digitalisering wordt vooral interessant wanneer hetzelfde probleem vaak terugkomt.",
      },
      {
        type: "p",
        text: "De vraag moet daarom niet zijn: “Wat kunnen we automatiseren?” Maar: “Waar verliezen we structureel tijd aan?”",
      },
      {
        type: "h2",
        text: "5. Veel bedrijven beginnen bij de technologie in plaats van bij het probleem",
      },
      {
        type: "p",
        text: "AI, automatisering en nieuwe software krijgen veel aandacht. Daardoor ontstaat al snel de gedachte dat een bedrijf iets met AI moet doen omdat andere bedrijven dat ook doen. Maar voor veel processen is AI helemaal niet nodig.",
      },
      {
        type: "p",
        text: "Van de Nederlandse microbedrijven die in 2025 AI gebruikten, zette 32,7% deze technologie in voor marketing en verkoop en 25,9% voor administratieve processen of bestuurstaken (bron: [CBS, 2026](https://www.cbs.nl/nl-nl/longread/rapportages/2026/gebruik-van-ai-technologie-door-nederlandse-microbedrijven)). Tegelijkertijd gebruikte het grootste deel van de Nederlandse microbedrijven helemaal geen AI. Dat hoeft geen probleem te zijn.",
      },
      {
        type: "p",
        text: "Een aanvraagformulier dat voorkomt dat gegevens ontbreken, heeft bijvoorbeeld geen AI nodig. Een automatische herinnering voor een openstaande offerte meestal ook niet. En een calculator die iedere keer dezelfde bedrijfsregels toepast, kan vaak betrouwbaarder werken met vaste logica. De technologie moet volgen uit het probleem, niet andersom.",
      },
      { type: "h2", text: "6. De voordelen zijn vooraf niet altijd duidelijk" },
      {
        type: "p",
        text: "Digitalisering kost eerst tijd en geld, terwijl de opbrengst niet altijd direct zichtbaar is. Dat maakt het begrijpelijk dat kleine ondernemers terughoudend kunnen zijn.",
      },
      {
        type: "p",
        text: "De beste kansen zitten daarom vaak bij processen waarvan de verspilling relatief eenvoudig zichtbaar gemaakt kan worden. Stel bijvoorbeeld dat het voorbereiden van één offerte gemiddeld twintig minuten aan handmatig voorwerk kost. Bij 25 offertes per maand is dat 25 × 20 minuten = 500 minuten, ruim acht uur per maand.",
      },
      {
        type: "p",
        text: "Wanneer een betere aanvraagflow en een eenvoudige calculator dat voorwerk kunnen halveren, levert dat ongeveer vier uur per maand terug. Dan wordt veel duidelijker wat een verbetering waard kan zijn. Het hoeft daarbij niet direct om een groot softwareproject te gaan.",
      },
      { type: "h2", text: "Wanneer wordt digitalisering wél interessant?" },
      {
        type: "p",
        text: "Voor kleine bedrijven wordt digitalisering vooral interessant wanneer werkzaamheden vaak terugkomen, relatief veel tijd kosten, foutgevoelig zijn, steeds ongeveer hetzelfde verlopen of weinig menselijk oordeel vereisen.",
      },
      {
        type: "p",
        text: "Denk bijvoorbeeld aan gegevens die meerdere keren worden overgenomen, aanvragen waarbij informatie ontbreekt, terugkerende calculaties of offertes die handmatig opgevolgd moeten worden. Daar kan een relatief kleine verbetering al merkbaar verschil maken.",
      },
      { type: "h2", text: "Klein beginnen is vaak verstandiger" },
      {
        type: "p",
        text: "De cijfers laten zien dat grote bedrijven gemiddeld verder zijn met digitalisering. Maar een klein bedrijf hoeft een grote organisatie niet na te bootsen. Integendeel.",
      },
      {
        type: "p",
        text: "Kleine bedrijven hebben vaak juist het voordeel dat processen overzichtelijk zijn en veranderingen sneller doorgevoerd kunnen worden. Eén gerichte verbetering kan daardoor al direct verschil maken.",
      },
      {
        type: "p",
        text: "Bijvoorbeeld: een klant vult zijn gegevens één keer goed in, de informatie komt direct op de juiste plek, een berekening wordt voorbereid, een medewerker controleert het resultaat, en de offerte kan sneller worden verstuurd.",
      },
      { type: "p", text: "Geen compleet nieuw IT-landschap. Wel minder onnodig werk." },
      { type: "h2", text: "Niet méér digitaliseren, maar slimmer kiezen" },
      {
        type: "p",
        text: "Onderzoek laat duidelijk zien dat kleinere bedrijven gemiddeld minder digitale technologie gebruiken dan grotere organisaties. Kosten, beschikbare tijd, kennis en interne capaciteit spelen daarbij een belangrijke rol.",
      },
      {
        type: "p",
        text: "Maar het doel moet niet zijn om zoveel mogelijk processen te digitaliseren. Voor een klein bedrijf is het vaak verstandiger om eerst te zoeken naar werkzaamheden die vaak terugkomen, relatief veel tijd kosten en op ongeveer dezelfde manier worden uitgevoerd. Daar zit meestal de eerste kans.",
      },
      {
        type: "p",
        text: "Soms is de oplossing een automatisering. Soms een calculator, een betere aanvraagflow of een koppeling tussen twee bestaande systemen. En soms werkt het huidige proces prima en is veranderen helemaal niet nodig.",
      },
      {
        type: "p",
        text: "Goede digitalisering begint daarom niet met software. Het begint met de vraag: welk werk zou eigenlijk makkelijker moeten kunnen?",
      },
      {
        type: "p",
        text: "Precies dat stuk — het ene proces dat steeds terugkomt maar nooit goed is opgelost — is waar wij bij LoopWerk mee bezig zijn.",
      },
      {
        type: "p",
        text: "Bronnen: [Eurostat, Key figures on European business (2026-editie)](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/wdn-20260528-1); [CBS, onderzoek naar het gebruik van AI-technologie door Nederlandse microbedrijven (16 maart 2026)](https://www.cbs.nl/nl-nl/longread/rapportages/2026/gebruik-van-ai-technologie-door-nederlandse-microbedrijven); [OECD, SME Digitalisation for Competitiveness — de D4SME Survey (2025)](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html) en [Digitalisation of SMEs](https://www.oecd.org/digital/sme/).",
      },
    ],
  },
  {
    slug: "6-terugkerende-werkzaamheden-die-je-het-beste-kunt-automatiseren",
    title: "6 terugkerende werkzaamheden die je het beste kunt automatiseren",
    seoTitle: "6 terugkerende taken die je het beste kunt automatiseren",
    metaDescription:
      "Niet elke handmatige taak hoeft geautomatiseerd. Zes soorten terugkerend werk waar het wél loont, wat je beter laat liggen en wanneer je geen AI nodig hebt.",
    excerpt:
      "Niet iedere handmatige taak hoeft geautomatiseerd te worden. Zes soorten terugkerend werk waar automatisering wél vaak loont, wat je beter laat liggen, en wanneer je er geen AI voor nodig hebt.",
    date: "2026-10-13",
    author: blogAuthors.shaquil,
    readingMinutes: 9,
    label: "Achter de aanvraag",
    image: "/oplossingen/opl-1.jpg",
    imageAlt: "Laptop met een dashboard vol cijfers op een werktafel",
    body: [
      {
        type: "p",
        text: "Niet iedere handmatige taak hoeft geautomatiseerd te worden. Een medewerker die één keer per maand vijf minuten bezig is met het bijwerken van een bestand, hoeft daar waarschijnlijk geen nieuwe digitale oplossing voor te krijgen.",
      },
      {
        type: "p",
        text: "Maar wanneer hetzelfde werk iedere dag of iedere week terugkomt, steeds volgens ongeveer dezelfde stappen verloopt en weinig menselijk oordeel vereist, wordt automatisering een stuk interessanter.",
      },
      {
        type: "p",
        text: "De vraag is daarom niet: “Wat kunnen we allemaal automatiseren?” Maar: “Welke terugkerende werkzaamheden kosten structureel tijd zonder dat daar veel menselijke aandacht voor nodig is?”",
      },
      {
        type: "p",
        text: "Onderzoek naar automatisering laat al langer hetzelfde patroon zien. Vooral het verzamelen en verwerken van gegevens en werkzaamheden in voorspelbare omgevingen zijn technisch relatief geschikt voor automatisering. Taken waarbij persoonlijke interactie, expertise of complexe beslissingen nodig zijn, zijn veel moeilijker volledig te automatiseren.",
      },
      { type: "h2", text: "Wanneer is een taak geschikt voor automatisering?" },
      {
        type: "p",
        text: "Voordat je naar specifieke werkzaamheden kijkt, helpt het om een terugkerende taak langs een paar simpele vragen te leggen. Komt de taak vaak terug? Worden ongeveer dezelfde stappen iedere keer opnieuw uitgevoerd? Kost het iedere keer enkele minuten of langer? Worden gegevens handmatig gekopieerd of overgetypt? Ontstaan er regelmatig fouten of ontbreekt er informatie? Hoeft een medewerker meestal geen complexe beslissing te nemen, en is redelijk duidelijk wat er in verschillende situaties moet gebeuren?",
      },
      {
        type: "p",
        text: "Hoe vaker het antwoord ja is, hoe interessanter de taak meestal wordt.",
      },
      {
        type: "p",
        text: "Dat betekent overigens niet dat alles volledig automatisch moet verlopen. Vaak is het juist beter om het voorbereidende werk te automatiseren en een medewerker de laatste controle te laten uitvoeren.",
      },
      {
        type: "p",
        text: "Dat idee zien we ook terug in onderzoek van de International Labour Organization. De ILO concludeert dat de invloed van AI op werk waarschijnlijk vaker leidt tot verandering van taken binnen een functie dan tot volledige vervanging van functies. Administratieve beroepen en werkzaamheden zoals data-invoer en boekhoudkundige verwerking behoren daarbij tot de werkzaamheden met de hoogste blootstelling aan automatisering (bron: [ILO, 2025](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure)).",
      },
      { type: "h2", text: "1. Gegevens handmatig overnemen" },
      {
        type: "p",
        text: "Een klant vult informatie in via een formulier. Een medewerker opent vervolgens de aanvraag, kopieert de naam naar een Excel-bestand, zet het adres in het administratiesysteem en neemt andere gegevens opnieuw over in een offerte.",
      },
      {
        type: "p",
        text: "Op zichzelf kost iedere handeling misschien maar een paar minuten. Maar wanneer dit tientallen keren per maand gebeurt, loopt dat snel op. Dit soort gegevensverwerking is een logisch startpunt voor automatisering, omdat de stappen meestal goed voorspelbaar zijn.",
      },
      {
        type: "p",
        text: "Zo ziet het er handmatig uit: de aanvraag komt binnen, een medewerker opent de e-mail, kopieert de gegevens, opent een ander systeem, plakt de gegevens en controleert alles. Slimmer ingericht komt de aanvraag binnen, worden de gegevens automatisch opgeslagen, is de relevante informatie direct beschikbaar voor de volgende stap en controleert de medewerker alleen waar dat nodig is.",
      },
      {
        type: "p",
        text: "Dat bespaart niet alleen handelingen, maar verkleint ook de kans dat informatie verkeerd wordt overgenomen. Ook onderzoek van McKinsey naar duizenden verschillende werkzaamheden wijst gegevens verzamelen en verwerken al langere tijd aan als activiteiten met relatief veel automatiseringspotentieel (bron: [McKinsey Global Institute](https://www.mckinsey.com/featured-insights/future-of-work/ai-automation-and-the-future-of-work-ten-things-to-solve-for)).",
      },
      { type: "h2", text: "2. Incomplete aanvragen controleren en aanvullen" },
      {
        type: "p",
        text: "Een nieuwe aanvraag klinkt positief. Totdat blijkt dat de helft van de informatie ontbreekt. Welke afmetingen heeft het product? Wat is het adres? Welke uitvoering wil de klant? Zijn er foto’s beschikbaar?",
      },
      {
        type: "p",
        text: "Wanneer medewerkers dat iedere keer achteraf moeten uitzoeken, ontstaat er een proces van e-mails, telefoontjes en wachten op antwoorden.",
      },
      {
        type: "p",
        text: "Een betere oplossing is vaak niet om het beantwoorden van die vragen te automatiseren, maar om ervoor te zorgen dat de juiste informatie eerder wordt verzameld. Een digitale aanvraagflow kan bijvoorbeeld afhankelijk van eerdere antwoorden andere vragen stellen en controleren of verplichte informatie aanwezig is voordat de aanvraag wordt verstuurd.",
      },
      {
        type: "p",
        text: "Daardoor verandert het proces van aanvraag, ontbrekende informatie, contact opnemen, wachten op de klant, aanvullen en pas dan verwerken, naar: complete aanvraag, controle, verwerking.",
      },
      {
        type: "p",
        text: "Automatisering betekent dus niet altijd dat een computer het werk van een medewerker overneemt. Soms betekent het vooral dat het proces zo wordt ingericht dat onnodig werk überhaupt niet meer ontstaat.",
      },
      { type: "h2", text: "3. Terugkerende calculaties en prijsberekeningen" },
      {
        type: "p",
        text: "Veel bedrijven maken regelmatig ongeveer dezelfde berekening. Denk aan prijzen op basis van oppervlakte, aantallen, materiaalkeuze, reistijd, formaat, type werkzaamheden, vaste toeslagen of combinaties van opties.",
      },
      {
        type: "p",
        text: "Wanneer iemand iedere aanvraag opnieuw in Excel opent, waardes invoert en dezelfde formules toepast, is het interessant om te onderzoeken of een deel hiervan geautomatiseerd kan worden. Een eenvoudige calculator kan bijvoorbeeld direct een interne calculatie voorbereiden. Of een klant kan eerst zelf een indicatieve prijs krijgen, waarna een medewerker alleen uitzonderingen of definitieve offertes beoordeelt.",
      },
      {
        type: "p",
        text: "Dat betekent niet dat iedere offerte automatisch verstuurd moet worden. Juist bij prijsstelling is menselijke controle vaak belangrijk. De automatisering kan vooral het voorwerk uitvoeren. En omdat het hier om vaste rekenregels gaat, is AI daar bewust niet voor nodig.",
      },
      {
        type: "p",
        text: "Stel dat een bedrijf 30 calculaties per maand maakt en het verzamelen, invoeren en berekenen gemiddeld 15 minuten kost. Dat is 450 minuten, oftewel 7,5 uur per maand. Wanneer een digitale flow de helft van dat voorbereidende werk wegneemt, scheelt dat al bijna vier uur per maand.",
      },
      {
        type: "p",
        text: "De exacte winst verschilt natuurlijk per bedrijf. Daarom moet eerst gekeken worden naar het bestaande proces voordat bepaald kan worden of automatisering financieel interessant is.",
      },
      { type: "h2", text: "4. Opvolging en reminders" },
      {
        type: "p",
        text: "Een offerte is verstuurd. En daarna? Bij veel kleine bedrijven hangt opvolging af van iemand die onthoudt dat er nog gereageerd moet worden. Dat werkt zolang het aantal aanvragen beperkt blijft. Maar zodra er meerdere klanten, offertes en projecten tegelijk lopen, worden dingen makkelijker vergeten.",
      },
      {
        type: "p",
        text: "Juist eenvoudige opvolging laat zich vaak goed automatiseren. Bijvoorbeeld: een offerte is verstuurd, na zeven dagen is er geen reactie, en de medewerker krijgt een herinnering. Of: een aanvraag wordt ontvangen, de klant krijgt automatisch een ontvangstbevestiging en een medewerker krijgt de taak om de aanvraag te beoordelen.",
      },
      {
        type: "p",
        text: "Het hoeft dus niet altijd automatisch een e-mail naar de klant te zijn. Soms is een interne reminder voldoende. Het voordeel zit vooral in het feit dat de volgende stap niet meer afhankelijk is van iemands geheugen.",
      },
      { type: "h2", text: "5. Documenten en bestanden verwerken" },
      {
        type: "p",
        text: "Ook bestanden veroorzaken verrassend veel handmatig werk. Een offerte komt binnen als pdf. Een foto wordt per mail verstuurd. Een formulier staat ergens anders opgeslagen. Vervolgens moet iemand het bestand downloaden, een naam geven, in de juiste map plaatsen en misschien gegevens eruit overnemen.",
      },
      {
        type: "p",
        text: "Wanneer dit incidenteel gebeurt, is dat geen probleem. Wanneer dezelfde handelingen iedere dag terugkomen, wordt het interessant. Een oplossing kan bijvoorbeeld automatisch bestanden op de juiste plek opslaan, een vaste bestandsnaam gebruiken, documenten aan een aanvraag koppelen, informatie uit een formulier verwerken of een collega informeren dat een bestand beschikbaar is.",
      },
      {
        type: "p",
        text: "Ook hier hoeft AI niet automatisch onderdeel van de oplossing te zijn. Wanneer de regels vooraf duidelijk zijn, is een normale automatisering vaak eenvoudiger en betrouwbaarder. AI wordt pas interessanter wanneer informatie minder gestructureerd is, bijvoorbeeld wanneer gegevens uit verschillende soorten documenten of vrije tekst moeten worden herkend.",
      },
      { type: "h2", text: "6. Standaard administratieve voorbereiding" },
      {
        type: "p",
        text: "Administratief werk is een brede categorie, maar juist hier zitten vaak veel kleine terugkerende taken. Denk aan gegevens klaarzetten voor facturatie, standaardgegevens verwerken, lijsten bijwerken, informatie tussen systemen verplaatsen, periodieke overzichten voorbereiden en standaarddocumenten genereren.",
      },
      {
        type: "p",
        text: "Dat sluit ook aan bij recente Nederlandse cijfers. Het CBS onderzocht in 2025 het AI-gebruik bij Nederlandse microbedrijven met 2 tot 9 werkzame personen. Van de microbedrijven die AI gebruikten, zette 25,9% AI in voor administratieve processen of bestuurstaken. Marketing en verkoop stonden met 32,7% op de eerste plaats (bron: [CBS, 2026](https://www.cbs.nl/nl-nl/longread/rapportages/2026/gebruik-van-ai-technologie-door-nederlandse-microbedrijven)).",
      },
      {
        type: "p",
        text: "Dat betekent niet dat administratief werk automatisch met AI opgelost moet worden. Integendeel. Veel administratieve processen bestaan uit vaste regels en hebben helemaal geen AI nodig.",
      },
      {
        type: "p",
        text: "Ook breder neemt automatisering een belangrijkere plaats in bij Nederlandse bedrijven. Uit de Conjunctuurenquête Nederland van april 2026 bleek dat bedrijven met personeelstekorten automatisering steeds vaker als maatregel inzetten. Van alle bedrijven had 64% last van personeelstekorten; voor bijna de helft van de bedrijven mét een personeelstekort was meer automatiseren de belangrijkste maatregel (bron: [CBS, 3 juni 2026](https://www.cbs.nl/nl-nl/nieuws/2026/23/bedrijven-zetten-meer-in-op-automatisering-door-personeelstekort)).",
      },
      { type: "h2", text: "Wat moet je juist niet als eerste automatiseren?" },
      {
        type: "p",
        text: "Er zijn ook werkzaamheden waarbij automatisering meestal niet het beste startpunt is. Denk aan complexe gesprekken met klanten, uitzonderlijke situaties die iedere keer anders zijn, strategische beslissingen, werk waarbij ervaring en vakkennis centraal staan, processen die zelf nog voortdurend veranderen en taken die nauwelijks voorkomen.",
      },
      {
        type: "p",
        text: "Ook werkzaamheden waarbij fouten grote financiële, juridische of veiligheidsgevolgen kunnen hebben verdienen extra voorzichtigheid.",
      },
      {
        type: "p",
        text: "Een belangrijk uitgangspunt is daarom: automatiseer eerst het voorspelbare werk rondom de beslissing, niet automatisch de beslissing zelf. Een systeem kan bijvoorbeeld alle informatie voor een offerte verzamelen en een calculatie voorbereiden. De medewerker kan vervolgens bepalen of de offerte daadwerkelijk klopt. Dat combineert snelheid met menselijke controle.",
      },
      { type: "h2", text: "AI is niet automatisch de oplossing" },
      {
        type: "p",
        text: "Automatisering en AI worden tegenwoordig vaak in één adem genoemd. Maar ze betekenen niet hetzelfde.",
      },
      {
        type: "p",
        text: "Stel dat iedere aanvraag boven €10.000 door een medewerker gecontroleerd moet worden. Daar is geen AI voor nodig. Een simpele regel kan voldoende zijn: ligt het bedrag boven €10.000, dan gaat de aanvraag naar een medewerker.",
      },
      {
        type: "p",
        text: "AI wordt interessanter wanneer informatie niet netjes gestructureerd is of wanneer er bijvoorbeeld tekst geïnterpreteerd, gecategoriseerd of samengevat moet worden.",
      },
      {
        type: "p",
        text: "Dat onderscheid is belangrijk, zeker voor kleine bedrijven. Een eenvoudige regelgestuurde oplossing is vaak goedkoper, beter uitlegbaar, makkelijker te onderhouden en voorspelbaarder. Gebruik AI daarom alleen wanneer het daadwerkelijk iets toevoegt aan het proces.",
      },
      { type: "h2", text: "Begin niet met de grootste automatisering" },
      {
        type: "p",
        text: "Het is verleidelijk om direct naar het volledige bedrijfsproces te kijken. Van eerste klantcontact tot factuur. Maar voor een klein bedrijf is het vaak verstandiger om één duidelijk knelpunt te pakken.",
      },
      {
        type: "p",
        text: "Bijvoorbeeld: aanvragen komen regelmatig incompleet binnen. De gewenste situatie is dat iedere aanvraag de informatie bevat die nodig is om een offerte te maken. De oplossing is dan een gestructureerde aanvraagflow die controleert of de noodzakelijke gegevens aanwezig zijn.",
      },
      {
        type: "p",
        text: "Of: offertes worden regelmatig te laat opgevolgd. De gewenste situatie is dat iedere openstaande offerte automatisch opnieuw onder de aandacht komt. De oplossing is dan een eenvoudige automatische opvolgflow.",
      },
      {
        type: "p",
        text: "Dat is overzichtelijker, goedkoper en makkelijker te testen dan direct het volledige bedrijf te digitaliseren.",
      },
      { type: "h2", text: "Zoek naar werk dat vaak terugkomt" },
      {
        type: "p",
        text: "De interessantste automatiseringen zijn meestal niet de meest indrukwekkende. Het zijn vaak simpele werkzaamheden die medewerkers iedere dag opnieuw uitvoeren: gegevens overtypen, informatie controleren, een berekening voorbereiden, een bestand verplaatsen of een reminder sturen.",
      },
      {
        type: "p",
        text: "Per handeling lijkt de tijdwinst klein. Maar juist doordat het werk steeds opnieuw terugkomt, kan het totaal groot worden.",
      },
      {
        type: "p",
        text: "Onderzoek van de OECD onder mkb-bedrijven laat zien dat bedrijven die AI gebruiken vooral waarde ervaren wanneer technologie praktisch werk verbetert. In de 2025 D4SME Survey gaf 43% van de AI-gebruikende respondenten aan een gematigde impact te ervaren, bijvoorbeeld door minder handmatige taken of een hogere nauwkeurigheid. Nog eens 18% rapporteerde een duidelijke verbetering in efficiëntie, productiviteit of besluitvorming. Slechts 6% noemde de impact echt transformerend (bron: [OECD, 2025](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html)).",
      },
      {
        type: "p",
        text: "Dat is eigenlijk precies de juiste verwachting voor een klein bedrijf. Digitalisering hoeft je onderneming niet volledig te veranderen. Als één terugkerend proces iedere week eenvoudiger, sneller en betrouwbaarder wordt, kan dat al genoeg zijn.",
      },
      {
        type: "p",
        text: "Dat ene terugkerende proces uitzoeken, en samen kijken of het de moeite van automatiseren waard is: daar helpen wij bij LoopWerk graag bij.",
      },
      {
        type: "p",
        text: "Bronnen: [CBS, Gebruik van AI-technologie door Nederlandse microbedrijven (2026)](https://www.cbs.nl/nl-nl/longread/rapportages/2026/gebruik-van-ai-technologie-door-nederlandse-microbedrijven) en [Bedrijven zetten meer in op automatisering door personeelstekort (3 juni 2026)](https://www.cbs.nl/nl-nl/nieuws/2026/23/bedrijven-zetten-meer-in-op-automatisering-door-personeelstekort); [OECD, SME Digitalisation for Competitiveness — de 2025 D4SME Survey](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html); [International Labour Organization, Generative AI and Jobs: A Refined Global Index of Occupational Exposure (2025)](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure); [McKinsey Global Institute, AI, automation, and the future of work](https://www.mckinsey.com/featured-insights/future-of-work/ai-automation-and-the-future-of-work-ten-things-to-solve-for).",
      },
    ],
  },
  {
    slug: "wat-kost-handmatig-werk-per-jaar",
    title: "Jouw jaar in herhaling: wat kostte handmatig werk je in 2026?",
    seoTitle: "Wat kost handmatig werk per jaar? Reken het uit | LoopWerk",
    ogTitle: "Je uur is €\u00a0500 waard. Waarom typ je dan adressen over?",
    excerpt:
      "Iedere app stuurt je in december een jaaroverzicht. Je werkdag niet. Reken uit wat herhaalwerk je dit jaar kostte, en waarom je uur van €\u00a0500 daar niet voor bedoeld is.",
    excerptInArticle: false,
    metaDescription:
      "Reken in vijf minuten uit wat terugkerend handmatig werk je dit jaar kostte. Met een invulsom, echte cijfers en een eerste stap voor januari.",
    keywords: [
      "wat kost handmatig werk",
      "terugkerend werk automatiseren",
      "tijd besparen offertes",
      "fouten handmatige invoer",
    ],
    date: "2026-12-08",
    author: blogAuthors.levi,
    readingMinutes: 7,
    label: "Eerlijk advies",
    image: "/oplossingen/opl-4.jpg",
    ogImage: "/og/og-wat-kost-handmatig-werk-per-jaar.jpg",
    imageAlt: "Rekenmachine en pen op een stapel papieren",
    heroCards: [
      { label: "Meest gedraaid", text: "‘Kun je de maten nog even doorsturen?’" },
      { label: "Favoriete duo", text: "Ctrl+C en Ctrl+V" },
      { label: "Uurtarief in je hoofd", text: "€\u00a0500" },
    ],
    related: [
      "6-terugkerende-werkzaamheden-die-je-het-beste-kunt-automatiseren",
      "6-redenen-waarom-kleine-bedrijven-achterlopen-met-digitalisering",
    ],
    cta: {
      title: "Liever niet alleen rekenen?",
      text: "Vertel ons wat er nu handmatig gaat, dan zeggen we eerlijk of er iets te winnen valt. Of doe de scan en zie in een paar minuten waar in jouw proces de tijd blijft hangen.",
    },
    body: [
      {
        type: "p",
        text: "Rond deze tijd krijg je ze weer: jaaroverzichten. Je bank laat zien hoeveel broodjes je in de middag haalde omdat je weer geen zin had in boterhammen. En overal zie je bij iedereen weer hun Spotify Wrapped voorbijkomen. Interesseert je eerlijk gezegd totaal niet.",
      },
      {
        type: "p",
        text: "Het overzicht dat wél interessant is, krijg je nooit: hoeveel uur je dit jaar kwijt was aan dingen die eigenlijk niet nodig waren. Hoe vaak typte je dit jaar hetzelfde adres over? Hoe vaak stuurde je ‘kun je de maten nog even doorsturen?’ Hoeveel uur zat er in werk dat je in januari ook al deed, en in februari, en in maart?",
      },
      {
        type: "p",
        text: "Dus maken we hem zelf. Eerst de luchtige versie. Daarna de som, met echte cijfers en met het uurtarief dat iedere ondernemer in zijn hoofd heeft. En tot slot: wat je er in januari mee doet.",
      },
      { type: "h2", text: "Jouw 2026 in herhaling" },
      { type: "p", text: "Geen echte cijfers, wel herkenbaar. Je vult ze zo zelf in." },
      {
        type: "cards",
        items: [
          {
            label: "Je meest gedraaide nummer",
            text: "‘Kun je de maten nog even doorsturen?’ Verstuurd: vaker dan je wil weten.",
          },
          {
            label: "Je favoriete duo",
            text: "Ctrl+C en Ctrl+V. Onafscheidelijk, van januari tot december.",
          },
          {
            label: "Je genre van het jaar",
            text: "pingpong. Mail heen, half antwoord terug, mail heen.",
          },
          {
            label: "Je meest bezochte plek",
            text: "het tabblad met de prijslijst. Nog net vóór je mailbox.",
          },
          {
            label: "Je langste wachtrij",
            text: "de aanvraag van vrijdagmiddag die pas dinsdag werd opgepakt.",
          },
          {
            label: "Je verborgen talent",
            text: "dezelfde offerte opnieuw opbouwen, maar dan net iets anders.",
          },
        ],
      },
      {
        type: "p",
        text: "Lachen mag. Maar achter elk kaartje zit tijd. En tijd kun je uitrekenen.",
      },
      { type: "h2", text: "De som: wat kostte het je echt?" },
      {
        type: "p",
        text: "Je hebt drie getallen nodig. Schat ze gerust grof; precies hoeft niet.",
      },
      {
        type: "steps",
        layout: "grid",
        numbered: true,
        items: [
          {
            title: "Hoe vaak per week komt het werk langs?",
            text: "Aanvragen, offertes, orders, planningen: kies er één.",
          },
          {
            title: "Hoeveel minuten voorwerk zit er per keer in?",
            text: "Niet het vakwerk zelf, zoals het advies of de berekening die ervaring vraagt. Wel alles eromheen: uitvragen, nabellen, overtypen, zoeken.",
          },
          {
            title: "Hoeveel weken per jaar werk je?",
            text: "Weet je het niet, reken dan met 46.",
          },
        ],
      },
      {
        type: "formula",
        label: "De som",
        text: "keren per week × minuten × weken ÷ 60 = uren per jaar.",
      },
      {
        type: "p",
        text: "Een voorbeeld van een verzonnen installatiebedrijf, naast een lege kolom voor jou:",
      },
      {
        type: "table",
        head: ["", "Voorbeeld", "Jij"],
        rows: [
          ["Aanvragen per week", "15", ""],
          ["Minuten voorwerk per aanvraag", "25", ""],
          ["Werkweken per jaar", "46", ""],
          ["Uren per jaar", "287,5", ""],
          ["× kosten per uur", "€\u00a047,90", ""],
          ["Kosten per jaar", "± €\u00a013.770", ""],
        ],
      },
      {
        type: "p",
        text: "Dat is ruim zeven volle werkweken. Zeven weken per jaar alleen maar uitvragen, nabellen en overtypen. Waarschijnlijk langer dan je zomervakantie.",
      },
      {
        type: "p",
        text: "Waarom €\u00a047,90? Dat kostte een gewerkt uur een Nederlandse werkgever in 2025 gemiddeld, inclusief werkgeverslasten, volgens [Eurostat](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Hourly_labour_costs). In jouw bedrijf kan dat hoger of lager zijn, dus vul gerust je eigen getal in. Werk je als eigenaar zelf mee? Reken dan met wat je uur waard is als je het aan een klant verkoopt.",
      },
      { type: "h2", text: "Je uur is €\u00a0500 waard. Toch?" },
      {
        type: "p",
        text: "Je kent het wel. Vraag een ondernemer wat zijn uur waard is, en het antwoord komt zonder aarzelen: ‘Vijfhonderd euro.’ Minstens. Zeker als het over zijn eigen tijd gaat, en niet over zijn factuur.",
      },
      {
        type: "p",
        text: "Prima. Dan rekenen we daarmee. Het voorwerk uit het voorbeeld kostte je dit jaar dan €\u00a0143.750. Daar koop je een paar bedrijfsbussen van.",
      },
      {
        type: "p",
        text: "Nu het ongemakkelijke deel. Op het moment dat je een adres uit een mail overtypt in je offerteprogramma, doe je geen werk van €\u00a0500 per uur. Je doet werk waarvoor de wet [een minimum van €\u00a014,99 per uur](https://www.rijksoverheid.nl/themas/werk/minimumloon/bedragen-minimumloon/bedragen-minimumloon-2026) kent. Op dat moment ben je de duurste typist van Nederland: ruim 33 keer te duur voor de klus.",
      },
      {
        type: "p",
        text: "Dus als je uur echt €\u00a0500 waard is, geef je met elk uur overtypen €\u00a0500 weg. Aan werk dat iemand anders, of een systeem, voor een fractie daarvan doet.",
      },
      {
        type: "p",
        text: "Je uur is €\u00a0500 waard als je het besteedt aan werk van €\u00a0500: het advies, het lastige klantgesprek, de offerte waar ervaring in zit. De rest is herhaling, en herhaling hoort niet in jouw uurtarief.",
      },
      {
        type: "aside",
        text: "We weten hoe het gaat, want wij deden het zelf ook. Toen we met LoopWerk begonnen, typten we elke nieuwe lead met de hand over in ons CRM: naam uit de mail, telefoonnummer uit de handtekening, adres van de website. Tot we op een vrijdagavond dezelfde man twee keer bleken te hebben ingevoerd. Eén keer als ‘Van den Berg’, één keer als ‘v.d. Berg’. Hij kreeg dus ook twee keer dezelfde mail, en mailde vriendelijk terug: ‘De eerste had ik al gelezen hoor.’ De duurste typisten van Nederland? Dat waren wij.",
      },
      { type: "h2", text: "Wat niet in de som staat" },
      {
        type: "p",
        text: "De som hierboven is de nette versie. Drie dingen tellen niet mee, en die zijn soms duurder dan de uren zelf.",
      },
      {
        type: "steps",
        layout: "rows",
        items: [
          {
            title: "De foutjes.",
            text: "Zelfs bij simpele, routinematige handelingen gaat ongeveer één op de tweehonderd keer iets mis, blijkt uit [onderzoek naar menselijke fouten van Raymond Panko](https://arxiv.org/abs/0802.3457). Dat klinkt weinig. Maar wie bij 690 aanvragen per jaar telkens tien gegevens overtypt, doet dat bijna 7.000 keer. Met die vuistregel kom je op zo’n 35 foutjes per jaar: een huisnummer dat net niet klopt, een maat met een nul te veel, een prijs uit de lijst van vorig jaar. De meeste vang je op. Een paar niet, en die merk je pas als de klant belt. Eerlijk is eerlijk: dit is een ruwe schatting, geen meting.",
          },
          {
            title: "De aanvragen die afkoelen.",
            text: "Een aanvraag op de stapel wordt niet beter. [Onderzoek in Harvard Business Review](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) liet zien dat bedrijven die binnen een uur reageerden bijna zeven keer zo vaak een echt gesprek kregen als bedrijven die een uur later belden. Dat onderzoek is Amerikaans en uit 2011, dus de precieze cijfers liggen voor een Nederlandse installateur anders. Het principe niet: wie het eerst reageert, praat het eerst.",
          },
          {
            title: "Het werk dat er niet van kwam.",
            text: "Elk uur overtypen is een uur dat niet naar advies, verkoop of je vak ging. En even iemand erbij aannemen is lastig. In het derde kwartaal van 2026 stonden er 92 vacatures open voor elke 100 werklozen, meldt het [CBS](https://www.cbs.nl/nl-nl/nieuws/2026/44/krapte-op-de-arbeidsmarkt-neemt-iets-af). Voor corona lag dat langjarig rond de 32, aldus [DNB](https://www.dnb.nl/actuele-economische-vraagstukken/arbeidsmarkt/). De krapte is minder dan in 2022, maar ruim is anders. Het werk slimmer inrichten gaat vaak sneller dan iemand vinden.",
          },
        ],
      },
      { type: "h2", text: "Dus alles automatiseren? Nee." },
      {
        type: "p",
        text: "Een jaaroverzicht is geen verwijt. Herhaling is niet altijd slecht. Soms zit je vakmanschap juist in dat herhaalwerk. En soms komt iets zo zelden langs dat automatiseren meer kost dan het oplevert.",
      },
      { type: "p", text: "Stel jezelf per taak drie vragen:" },
      {
        type: "checklist",
        items: [
          "Komt het minstens elke week terug?",
          "Gaat het elke keer grofweg hetzelfde?",
          "Is er weinig echte afweging nodig?",
        ],
      },
      {
        type: "p",
        text: "Drie keer ja? Dan is het een goede kandidaat. Twee keer nee? Laat het lekker zo, of maak er een vaste checklist van. Soms is een goed Excel-sjabloon of een standaardmail al genoeg. Dat kost niks en scheelt meteen.",
      },
      {
        type: "p",
        text: "En AI? Handig voor rommelig voorwerk, zoals een mail lezen en zien dat de maten ontbreken. Niet voor je prijzen: daar wil je rekenregels die elke keer hetzelfde uitkomen.",
      },
      { type: "h2", text: "Wat je in januari doet: één week turven" },
      {
        type: "p",
        text: "Goede voornemens werken slecht. Een turflijst werkt beter.",
      },
      {
        type: "photo",
        src: "/oplossingen/oplossing-6.jpg",
        alt: "Iemand die staand aantekeningen maakt in een notitieboekje",
      },
      {
        type: "steps",
        layout: "grid",
        numbered: true,
        items: [
          {
            title: "Kies één proces.",
            text: "Niet ‘de administratie’, maar iets concreets: van aanvraag tot offerte, of van order tot factuur.",
          },
          {
            title: "Leg een week lang een briefje naast je toetsenbord.",
            text: "Of een notitie op je telefoon. Zet een streepje elke keer dat je iets overtypt, nabelt of opnieuw uitzoekt.",
          },
          {
            title: "Schrijf bij elk streepje hoeveel minuten het kostte.",
            text: "Grof is goed genoeg.",
          },
          {
            title: "Vul na die week de som opnieuw in.",
            text: "Nu met je eigen getallen in plaats van een schatting.",
          },
        ],
      },
      {
        type: "p",
        text: "Dan heb je iets wat bijna niemand heeft: een nulmeting. Je weet waar je tijd zit. En als je iets verandert, zie je ook wat het opleverde.",
      },
      { type: "h2", text: "Hoe dat er in het echt uitziet" },
      {
        type: "feature",
        image: "/cases/sspw-belfeld.jpg",
        imageAlt: "Tuin met zwembad bij een woning met rieten dak",
        text: "Een voorbeeld uit ons eigen werk. Bij Sun Sauna & Poolworld kostte een offerte voor een zwembad zo’n 45 minuten. Nu kiezen klanten zelf maat, uitvoering en opties in een configurator, en rekenen vaste rekenregels de prijs uit. Zonder AI, met opzet. Resultaat: van 45 minuten naar 4 minuten per offerte. Zet dat maar eens in de som hierboven. [Bekijk de case.](/cases)",
      },
      { type: "h2", text: "Tot slot" },
      {
        type: "p",
        text: "Volgend jaar rond deze tijd stuurt je muziekapp je weer een jaaroverzicht. Mooi als het jaaroverzicht van je werkdag dan ook wat leuker leest. Minder ‘kun je de maten nog even sturen’. Meer uren die echt €\u00a0500 waard zijn.",
      },
      { type: "h2", text: "Bronnen" },
      {
        type: "sources",
        items: [
          "[Eurostat – Hourly labour costs](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Hourly_labour_costs): €\u00a047,90 per gewerkt uur in Nederland, 2025.",
          "[Rijksoverheid – Bedragen minimumloon 2026](https://www.rijksoverheid.nl/themas/werk/minimumloon/bedragen-minimumloon/bedragen-minimumloon-2026): €\u00a014,99 per uur vanaf 1 juli 2026.",
          "[CBS – Krapte op de arbeidsmarkt neemt iets af (30 oktober 2026)](https://www.cbs.nl/nl-nl/nieuws/2026/44/krapte-op-de-arbeidsmarkt-neemt-iets-af): 92 vacatures per 100 werklozen.",
          "[DNB – Arbeidsmarkt en lonen](https://www.dnb.nl/actuele-economische-vraagstukken/arbeidsmarkt/): langjarig gemiddelde van 32 vóór corona.",
          "[Oldroyd, McElheran & Elkington – The Short Life of Online Sales Leads, Harvard Business Review, 2011](https://hbr.org/2011/03/the-short-life-of-online-sales-leads).",
          "[Raymond Panko – Spreadsheet Errors: What We Know. What We Think We Can Do., University of Hawaiʻi](https://arxiv.org/abs/0802.3457).",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedPosts(post: BlogPost, count = 2): BlogPost[] {
  if (post.related) {
    return post.related.flatMap((slug) => getPost(slug) ?? []).slice(0, count);
  }
  return blogPosts.filter((p) => p.slug !== post.slug).slice(0, count);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
