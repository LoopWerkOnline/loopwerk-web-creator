import { useEffect, useRef, useState } from "react";

/** Demo-video in een rustig browserframe, zodat duidelijk is dat het om echte software gaat. */
export function VideoFrame({
  src,
  alt,
  poster,
  label,
  className,
  variant = "light",
}: {
  src: string;
  alt: string;
  /** Stilstaand beeld zolang de video nog niet geladen is. */
  poster?: string;
  label?: string;
  className?: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  const videoRef = useRef<HTMLVideoElement>(null);
  // De video laadt pas als hij bijna in beeld komt; anders kost hij elke bezoeker megabytes.
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => {
      // Autoplay geweigerd door de browser: de bezoeker kan zelf op play drukken.
    });
  }, [inView]);
  return (
    <figure
      className={`overflow-hidden rounded-xl border shadow-sm ${
        isDark ? "border-cream/10 bg-ink/30" : "border-line bg-cream"
      } ${className ?? ""}`}
    >
      <div
        className={`flex items-center gap-2 border-b px-4 py-3 ${
          isDark ? "border-cream/10 bg-ink/40" : "border-line bg-shell"
        }`}
      >
        <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-sage/70" : "bg-sage"}`} aria-hidden="true" />
        <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-sage/70" : "bg-sage"}`} aria-hidden="true" />
        <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-sage/70" : "bg-sage"}`} aria-hidden="true" />
        {label ? (
          <span className={`ml-3 truncate text-xs ${isDark ? "text-cream/50" : "text-ink/50"}`}>{label}</span>
        ) : null}
      </div>
      <video
        ref={videoRef}
        src={inView ? src : undefined}
        poster={poster}
        preload="none"
        aria-label={alt}
        controls
        muted
        loop
        playsInline
        className="block aspect-video w-full"
      />
    </figure>
  );
}
