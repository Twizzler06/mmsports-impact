import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";

import { IMAGES } from "@/data/site";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-primary-deep">
      <div className="absolute inset-0">
        {IMAGES.hero.map((src, i) => (
          <div
            key={src}
            className="hero-frame"
            style={{ animationDelay: `${i * 6}s` }}
            aria-hidden="true"
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-[oklch(0.3131_0.0557_168.7/0.94)] via-[oklch(0.3131_0.0557_168.7/0.75)] to-[oklch(0.3131_0.0557_168.7/0.35)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary-foreground uppercase backdrop-blur"
            style={{ animationDelay: "80ms" }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            Athletics for every village school
          </span>

          <h1
            className="animate-rise mt-6 text-4xl leading-[1.05] font-extrabold text-primary-foreground sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "180ms" }}
          >
            MMSports Foundation
            <span className="mt-2 block text-secondary">Goals begin on the track.</span>
          </h1>

          <p
            className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg"
            style={{ animationDelay: "280ms" }}
          >
            We support young people through sporting skills, leadership skills,
            empowerment &amp; personal development, and health &amp; wellbeing —
            using athletics as a low-cost, accessible entry point for students in
            rural and underserved communities.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "380ms" }}
          >
            <Link
              to="/donation"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-base font-bold text-secondary-foreground shadow-lift transition-transform hover:scale-[1.04]"
            >
              Donate to the foundation <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/35 px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <Play className="h-4 w-4" /> Our story
            </Link>
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t border-primary-foreground/20 pt-8 sm:grid-cols-4">
          {[
            { n: "2023", l: "Founded" },
            { n: "4", l: "Core pillars" },
            { n: "11+", l: "Events delivered" },
            { n: "100%", l: "School-based" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-num text-3xl font-semibold text-secondary sm:text-4xl">{s.n}</p>
              <p className="mt-1 text-xs tracking-wider text-primary-foreground/70 uppercase">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
