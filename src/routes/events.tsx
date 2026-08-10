import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { EVENTS, IMAGES } from "@/data/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & News | MMSports Foundation" },
      {
        name: "description",
        content:
          "Galas, interhouse sports fiestas, masterclasses and championships delivered and supported by Morayo Morenike Sports Foundation.",
      },
      { property: "og:title", content: "MMSF Events & News" },
      {
        property: "og:description",
        content: "Every MMSF event, competition and press feature in one place.",
      },
      { property: "og:image", content: IMAGES.gala },
      { name: "twitter:image", content: IMAGES.gala },
    ],
  }),
  component: Events,
});

function Events() {
  const featured = EVENTS[0]!;
  const rest = EVENTS.slice(1);

  return (
    <>
      <section className="relative overflow-hidden bg-primary-deep py-28">
        <img
          src={IMAGES.caa}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-rise text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            What's happening
          </p>
          <h1
            className="animate-rise mt-4 text-4xl font-extrabold text-primary-foreground sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Events
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <a
            href={featured.href}
            target="_blank"
            rel="noreferrer"
            className="group grid overflow-hidden rounded-[2rem] bg-card shadow-lift lg:grid-cols-2"
          >
            <div className="aspect-[16/11] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-10">
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wider text-accent-foreground uppercase">
                {featured.tag}
              </span>
              <p className="font-num mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4 text-secondary" />
                {featured.date}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold group-hover:text-primary sm:text-4xl">
                {featured.title}
              </h2>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Read the story <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((e, i) => (
            <Reveal key={e.href} delay={(i % 3) * 80}>
              <a
                href={e.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={e.image}
                    alt={e.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="w-fit rounded-full bg-muted px-3 py-1 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                    {e.tag}
                  </span>
                  <p className="font-num mt-4 text-xs tracking-widest text-secondary uppercase">
                    {e.date}
                  </p>
                  <h2 className="mt-2 text-lg leading-snug font-bold group-hover:text-primary">
                    {e.title}
                  </h2>
                  <span className="mt-auto pt-6 text-sm font-bold text-primary">
                    Read more →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
