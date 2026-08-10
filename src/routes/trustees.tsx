import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { IMAGES, TRUSTEES } from "@/data/site";

export const Route = createFileRoute("/trustees")({
  head: () => ({
    meta: [
      { title: "Trustees | MMSports Foundation Board" },
      {
        name: "description",
        content:
          "Meet the trustees of Morayo Morenike Sports Foundation — the board guiding school-based athletics across Nigeria.",
      },
      { property: "og:title", content: "MMSF Trustees" },
      {
        property: "og:description",
        content: "The people leading Morayo Morenike Sports Foundation.",
      },
      { property: "og:image", content: IMAGES.team },
      { name: "twitter:image", content: IMAGES.team },
    ],
  }),
  component: Trustees,
});

function Trustees() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary-deep py-28">
        <img
          src={IMAGES.team}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-rise text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Governance
          </p>
          <h1
            className="animate-rise mt-4 text-4xl font-extrabold text-primary-foreground sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Trustees
          </h1>
          <p
            className="animate-rise mt-5 max-w-2xl text-primary-foreground/80"
            style={{ animationDelay: "220ms" }}
          >
            A board of coaches, educators and community leaders holding MMSF
            accountable to the students we serve.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TRUSTEES.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <article className="group h-full overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="font-num text-xs tracking-widest text-secondary uppercase">
                    {t.role}
                  </p>
                  <h2 className="mt-2 text-xl font-bold">{t.name}</h2>
                  {t.note ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {t.note}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="surface-card mt-16 flex flex-col items-start gap-6 p-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold">Want to work with the board?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We welcome partners, coaches and volunteers who share our mission.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.04]"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
