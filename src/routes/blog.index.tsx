import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PhotoHero } from "@/components/PhotoHero";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { blogPosts, formatDate } from "@/lib/blog";

const title = "Blogs | praktisch over aanvragen, automatisering en AI | LoopWerk";
const description =
  "Praktische blogs per sector: direct toepasbare tips over aanvragen, offertes, klanten vinden en waar AI wél en niet helpt.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PhotoHero
        image="/oplossingen/opl-3.jpg"
        imageAlt="Een offerte die aan tafel wordt voorbereid"
        eyebrow="Blogs"
        title={
          <>
            Praktisch en direct <span className="hand text-[1.1em]">toepasbaar</span>
          </>
        }
      />

      <Section tone="cream">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i, 3) * 0.08}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_24px_50px_-28px_rgba(23,43,33,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink-hero/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="eyebrow text-home-accent">{p.label}</p>
                  <h2 className="mt-4 flex-1 text-2xl leading-snug transition-colors duration-300 group-hover:text-forest">
                    {p.title}
                  </h2>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-sm text-ink/55">
                      {p.author.name} · {formatDate(p.date)} · {p.readingMinutes} min lezen
                    </p>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 -translate-x-2 text-home-accent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
