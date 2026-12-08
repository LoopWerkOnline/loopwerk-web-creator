import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PhotoHero } from "@/components/PhotoHero";
import { WorkCalculator } from "@/components/WorkCalculator";
import { Reveal } from "@/components/Reveal";
import { Section, Eyebrow } from "@/components/Section";
import { breadcrumbs, jsonLd, publisher, SITE_URL } from "@/lib/schema";
import { formatDate, getPost, relatedPosts, type BlogAuthor, type BlogBlock } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artikel niet gevonden | LoopWerk" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const t = post.seoTitle ?? `${post.title} | LoopWerk`;
    const d = post.metaDescription ?? post.excerpt;
    const ogTitle = post.ogTitle ?? t;
    const image = `${SITE_URL}${post.ogImage ?? post.image}`;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: ogTitle },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        ...(post.ogImage
          ? [
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { property: "og:image:alt", content: post.imageAlt },
            ]
          : []),
        { property: "article:published_time", content: post.date },
        { property: "article:modified_time", content: post.updated ?? post.date },
        { name: "twitter:title", content: ogTitle },
        { name: "twitter:description", content: d },
        { name: "twitter:image", content: image },
      ],
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: d,
          image,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: "nl-NL",
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          author: {
            "@type": "Person",
            name: post.author.name,
            jobTitle: post.author.role,
            url: `${SITE_URL}/over-loopwerk#${post.author.slug}`,
            image: `${SITE_URL}/team/${post.author.slug}.webp`,
            worksFor: { "@type": "Organization", name: "LoopWerk", url: SITE_URL },
          },
          publisher,
          ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
        }),
        jsonLd(
          breadcrumbs([
            ["Blogs", "/blog"],
            [post.title, `/blog/${post.slug}`],
          ]),
        ),
      ],
    };
  },
  notFoundComponent: PostNotFound,
  component: PostPage,
});

function PostNotFound() {
  return (
    <Section>
      <h1 className="text-4xl">Dit artikel bestaat niet</h1>
      <Link to="/blog" className="mt-6 inline-block text-forest underline underline-offset-4">
        Terug naar de blogs
      </Link>
    </Section>
  );
}

/**
 * Zet [tekst](https://…) in lopende tekst om naar een link die in een nieuw tabblad opent,
 * en [tekst](/pad) naar een interne link in hetzelfde tabblad.
 */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]*\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)$/);
    if (!m) return part;
    if (m[2]?.startsWith("/")) {
      return (
        <a
          key={i}
          href={m[2]}
          className="text-forest underline underline-offset-4 hover:text-home-accent"
        >
          {m[1]}
        </a>
      );
    }
    return (
      <a
        key={i}
        href={m[2]}
        target="_blank"
        rel="noopener"
        className="text-forest underline underline-offset-4 hover:text-home-accent"
      >
        {m[1]}
      </a>
    );
  });
}

function Avatar({ author }: { author: BlogAuthor }) {
  return (
    <img
      src={`/team/${author.slug}.webp`}
      alt=""
      aria-hidden="true"
      width={44}
      height={44}
      className="h-11 w-11 shrink-0 rounded-full object-cover object-top"
      style={{ backgroundColor: author.color }}
    />
  );
}

function PromptBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Kopiëren niet toegestaan; de tekst blijft selecteerbaar. */
    }
  };
  return (
    <div className="rounded-2xl border border-line bg-shell p-6 md:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-forest">Prompt</p>
        <button
          type="button"
          onClick={copy}
          className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-cream"
        >
          {copied ? "Gekopieerd" : "Kopieer"}
        </button>
      </div>
      <p className="mt-4 text-base leading-relaxed text-ink">{text}</p>
    </div>
  );
}

/** Anker voor een tussenkop, bv. "De som: wat kostte het je echt?" → "de-som-wat-kostte-het-je-echt". */
function anchor(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Rekentabel: scrolt op smalle schermen horizontaal in plaats van uit beeld te lopen. */
function TableBlock({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-card">
      <table className="w-full min-w-[320px] border-collapse text-left text-base">
        <thead>
          <tr className="border-b border-line bg-shell/60">
            {head.map((cell, i) => (
              <th
                key={i}
                scope="col"
                className={`px-4 py-3 font-semibold text-ink md:px-6 ${i ? "w-20 text-right md:w-32" : ""}`}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => {
            const last = r === rows.length - 1;
            return (
              <tr key={r} className={last ? "bg-forest/5" : "border-b border-line"}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      scope="row"
                      className={`px-4 py-3 text-ink/80 md:px-6 ${last ? "font-semibold text-ink" : "font-normal"}`}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className={`whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink md:px-6 ${
                        last ? "font-semibold" : ""
                      } ${i === row.length - 1 && !cell ? "border-l border-dashed border-line" : ""}`}
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream">
      {n}
    </span>
  );
}

/** Lopende tekst blijft op leesbare breedte; kaders en tabellen mogen de hele kolom gebruiken. */
const prose = "max-w-[46rem]";

function Block({ block, first }: { block: BlogBlock; first: boolean }) {
  switch (block.type) {
    case "p":
      return (
        <p
          className={`${prose} mt-5 leading-relaxed ${
            first ? "text-xl text-ink md:text-[1.4rem]" : "text-lg text-ink/80"
          }`}
        >
          {withLinks(block.text)}
        </p>
      );
    case "h2":
      return (
        <h2
          id={anchor(block.text)}
          className="mt-12 scroll-mt-28 border-t border-line pt-9 text-3xl leading-tight md:text-4xl"
        >
          {block.text}
        </h2>
      );
    case "prompt":
      return (
        <div className={`${prose} mt-6`}>
          <PromptBlock text={block.text} />
        </div>
      );
    case "table":
      return (
        <div className="mt-6">
          <TableBlock head={block.head} rows={block.rows} />
        </div>
      );
    case "sources":
      return (
        <ul className="mt-5 grid gap-x-10 gap-y-2 text-sm leading-relaxed text-ink/70 md:grid-cols-2">
          {block.items.map((item, i) => (
            <li key={i}>{withLinks(item)}</li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {block.items.map((card, i) => (
            <div key={i} className="rounded-lg bg-[#23362A] p-5 text-cream md:p-6">
              <p className="eyebrow text-[0.7rem] text-[#D4A07E]">{card.label}</p>
              <p className="mt-3 font-display text-xl leading-snug first-letter:uppercase md:text-[1.35rem]">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      );
    case "steps":
      if (block.layout === "rows") {
        return (
          <div className="mt-7 divide-y divide-line rounded-2xl border border-line bg-card">
            {block.items.map((item, i) => (
              <div
                key={i}
                className="grid gap-2 p-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:p-7"
              >
                <p className="font-display text-2xl leading-snug text-ink">{item.title}</p>
                <p className="text-base leading-relaxed text-ink/80 md:text-lg">
                  {withLinks(item.text)}
                </p>
              </div>
            ))}
          </div>
        );
      }
      return (
        <div
          className={`mt-7 grid gap-3 sm:grid-cols-2 ${
            block.items.length === 3 ? "xl:grid-cols-3" : ""
          }`}
        >
          {block.items.map((item, i) => (
            <div key={i} className="rounded-2xl border border-line bg-card p-5 md:p-6">
              {block.numbered ? <Num n={i + 1} /> : null}
              <p className="mt-4 text-lg font-semibold leading-snug text-ink">{item.title}</p>
              <p className="mt-2 text-base leading-relaxed text-ink/70">{withLinks(item.text)}</p>
            </div>
          ))}
        </div>
      );
    case "calculator":
      return <WorkCalculator defaults={block.defaults} rates={block.rates} />;
    case "formula":
      return (
        <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-forest px-6 py-5 text-cream sm:flex-row sm:items-baseline sm:gap-5">
          <p className="eyebrow shrink-0 text-[0.75rem] text-cream/80">{block.label}</p>
          <p className="font-display text-2xl leading-snug md:text-[1.7rem]">{block.text}</p>
        </div>
      );
    case "checklist":
      return (
        <ul className={`${prose} mt-5 space-y-3`}>
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-4 rounded-xl border border-line bg-card px-5 py-4 text-lg text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-6 w-6 shrink-0 text-forest"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <path d="m8 12.5 2.7 2.7L16.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      );
    case "aside":
      return (
        <aside className="mt-8 rounded-2xl border-l-4 border-copper bg-shell px-6 py-6 md:px-8">
          <p className="text-lg leading-relaxed text-ink/85">{withLinks(block.text)}</p>
        </aside>
      );
    case "photo":
      return (
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          className="mt-6 aspect-[3/2] w-full rounded-2xl object-cover md:aspect-[21/9]"
        />
      );
    case "feature":
      return (
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <img
            src={block.image}
            alt={block.imageAlt}
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover md:aspect-auto"
          />
          <p className="p-6 text-lg leading-relaxed text-ink/80 md:p-8">{withLinks(block.text)}</p>
        </div>
      );
  }
}

function HeroCards({ cards }: { cards: { label: string; text: string }[] }) {
  const offsets = ["", "ml-8", "ml-3"];
  return (
    <div className="space-y-3" aria-hidden="true">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`${offsets[i] ?? ""} rounded-lg bg-cream/95 px-5 py-4 text-ink shadow-lg shadow-black/20`}
        >
          <p className="eyebrow text-[0.65rem] text-copper">{card.label}</p>
          <p
            className={`mt-1.5 font-display leading-snug ${
              i === cards.length - 1 ? "text-4xl text-copper" : "text-xl"
            }`}
          >
            {card.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function PostPage() {
  const { post } = Route.useLoaderData();
  const related = relatedPosts(post);
  const toc = post.body.flatMap((b) => (b.type === "h2" ? [b.text] : []));

  return (
    <>
      <PhotoHero
        image={post.image}
        imageAlt={post.imageAlt}
        eyebrow={post.label}
        title={post.title}
        aside={post.heroCards ? <HeroCards cards={post.heroCards} /> : undefined}
      >
        <div className="flex items-center gap-4">
          <Avatar author={post.author} />
          <div className="text-sm leading-snug">
            <Link
              to="/over-loopwerk"
              hash={post.author.slug}
              className="font-semibold text-cream hover:underline"
            >
              {post.author.name}
            </Link>
            <p className="text-cream/65">
              {formatDate(post.date)} · {post.readingMinutes} min lezen
            </p>
          </div>
        </div>
      </PhotoHero>

      <section className="bg-cream text-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <div className="min-w-0">
            <article>
              {post.excerptInArticle === false ? null : (
                <p className={`${prose} text-xl leading-relaxed text-ink`}>{post.excerpt}</p>
              )}
              {post.body.map((block, i) => (
                <Block key={i} block={block} first={i === 0 && post.excerptInArticle === false} />
              ))}
            </article>

            <div className="mt-14 flex items-center gap-4 border-t border-line pt-8">
              <Avatar author={post.author} />
              <p className="text-sm text-ink/70">
                Geschreven door{" "}
                <Link
                  to="/over-loopwerk"
                  hash={post.author.slug}
                  className="font-semibold text-ink underline underline-offset-4 hover:text-home-accent"
                >
                  {post.author.name}
                </Link>
                , {post.author.role.toLowerCase()} van LoopWerk.
              </p>
            </div>

            {related.length ? (
              <div className="mt-12">
                <p className="eyebrow text-ink/70">Lees ook</p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {related.map((p) => (
                    <Link
                      key={p.slug}
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="group flex gap-4 overflow-hidden rounded-2xl border border-line bg-card p-3 transition-shadow hover:shadow-md"
                    >
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        className="h-24 w-24 shrink-0 rounded-xl object-cover"
                      />
                      <div className="py-1 pr-2">
                        <p className="eyebrow text-[0.65rem] text-[#93603F]">{p.label}</p>
                        <h3 className="mt-2 text-lg leading-snug group-hover:underline group-hover:underline-offset-4">
                          {p.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink/70">{p.readingMinutes} min lezen</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {toc.length > 2 ? (
            <aside className="hidden lg:block">
              <nav aria-label="In dit artikel" className="sticky top-28">
                <p className="eyebrow text-ink/70">In dit artikel</p>
                <ol className="mt-4 space-y-2.5 border-l border-line">
                  {toc.map((text) => (
                    <li key={text}>
                      <a
                        href={`#${anchor(text)}`}
                        className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-ink/65 transition-colors hover:border-forest hover:text-ink"
                      >
                        {text}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex flex-col gap-2">
                  <Link
                    to="/contact"
                    className="rounded-full bg-home-accent px-5 py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Bespreek je proces
                  </Link>
                  <Link
                    to="/scan"
                    className="rounded-full border border-line px-5 py-2.5 text-center text-sm font-semibold text-ink transition-colors hover:bg-shell"
                  >
                    Doe de scan
                  </Link>
                </div>
              </nav>
            </aside>
          ) : null}
        </div>
      </section>

      <Section tone="ink">
        <Reveal>
          <Eyebrow tone="sage">Verder praten</Eyebrow>
          <h2 className="mt-6 max-w-3xl text-4xl leading-tight md:text-5xl">
            {post.cta?.title ?? "Herken je dit in jullie proces?"}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">
            {post.cta?.text ??
              "Vertel wat er nu handmatig gaat, dan zeggen wij eerlijk of er iets te winnen valt."}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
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
              Doe de scan
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
