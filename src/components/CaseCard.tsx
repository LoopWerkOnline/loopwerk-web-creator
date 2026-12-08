import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { CaseStudy } from "@/lib/cases";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Case-kaart: projectfoto als blikvanger (met klantlogo als badge), tekst ernaast.
 * Bij hover tilt de kaart iets op en zoomt de foto rustig in. Heeft de case een
 * eigen pagina, dan is de hele kaart klikbaar. `flip` zet de foto rechts, zodat
 * kaarten onder elkaar om en om staan.
 */
export function CaseCard({ c, flip = false }: { c: CaseStudy; flip?: boolean }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-line bg-cream transition-[transform,box-shadow,border-color] duration-500 ${ease} hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_28px_60px_-30px_rgba(23,43,33,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      <div className="grid md:grid-cols-2">
        <div
          className={`relative aspect-[4/3] overflow-hidden bg-shell md:aspect-auto md:min-h-[460px] ${
            flip ? "md:order-2" : ""
          }`}
        >
          {c.image ? (
            <img
              src={c.image}
              alt={c.imageAlt ?? c.client}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ${ease} group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <span className="text-center font-display text-4xl text-forest">{c.client}</span>
            </div>
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink-hero/55 via-ink-hero/0 to-ink-hero/0 transition-opacity duration-500 group-hover:opacity-80"
            aria-hidden="true"
          />

          <span
            className={`absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wide backdrop-blur ${
              c.status === "live" ? "text-forest" : "text-home-accent"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${c.status === "live" ? "bg-forest" : "bg-home-accent"}`}
              aria-hidden="true"
            />
            {c.status === "live" ? "Live" : "In productie"}
          </span>

          {c.logo ? (
            <div
              className={`absolute bottom-5 left-5 overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-white/10 transition-transform duration-500 ${ease} group-hover:-translate-y-1`}
            >
              <img src={c.logo} alt={c.logoAlt ?? c.client} className="h-16 w-auto md:h-24" />
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="eyebrow text-forest">{c.client}</p>
          <h2 className="mt-3 text-3xl leading-tight md:text-4xl">{c.title}</h2>

          {c.highlight ? (
            <p className="mt-5 border-l-2 border-home-accent pl-4 font-medium leading-relaxed text-ink">
              {c.highlight}
            </p>
          ) : null}
          <p className="mt-5 leading-relaxed text-ink/70">{c.description}</p>
          <p className="mt-4 font-medium leading-relaxed text-ink">{c.result}</p>

          {c.href || c.liveUrl ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {c.href ? (
                <Link
                  to={c.href}
                  className="inline-flex items-center gap-2 rounded-full bg-home-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity after:absolute after:inset-0 after:content-[''] hover:opacity-90"
                >
                  Lees de case
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-500 ${ease} group-hover:translate-x-1`}
                    aria-hidden="true"
                  />
                </Link>
              ) : null}
              {c.liveUrl ? (
                <a
                  href={c.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-shell"
                >
                  Bekijk live
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
