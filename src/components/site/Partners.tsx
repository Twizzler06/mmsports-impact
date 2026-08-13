import { Reveal } from "@/components/site/Reveal";

const PARTNERS = [
  {
    name: "Macrotech",
    website: "https://www.macrotech.com.ng",
    logo: "https://www.macrotech.com.ng/src/assets/MacroLogo.png",
  },
  {
    name: "Phebe Foundation",
    website: "https://phebefoundation-ng.org",
    logo: "https://phebefoundation-ng.org/wp-content/uploads/2021/09/logo-1638564413.png",
  },
];

export function Partners() {
  const loop = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className="relative overflow-hidden bg-surface py-24">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-280 -translate-x-1/2 rounded-full bg-secondary/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Our partners
          </p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Building the movement together
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Organisations that stand with us to bring athletics, mentorship and wellbeing
            to village secondary schools.
          </p>
        </Reveal>
      </div>

      <div className="group/marquee relative mt-14">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-surface to-transparent sm:w-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-surface to-transparent sm:w-40"
          aria-hidden="true"
        />

        <div className="marquee-track gap-6 py-4 group-hover/marquee:paused">
          {loop.map((p, i) => (
            <a
              key={`${p.name}-${i}`}
              href={p.website}
              target="_blank"
              rel="noreferrer noopener"
              className="group/card relative flex h-28 w-50 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-border/60 bg-card/40 px-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-secondary/60 hover:bg-card hover:shadow-lift"
            >
              <span
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-secondary/15 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                aria-hidden="true"
              />
              <img
                src={p.logo}
                alt={`${p.name}`}
                loading="lazy"
                className="relative max-h-14 w-auto scale-95 opacity-50 blur-[px] hover:blur-none grayscale transition-all duration-500 group-hover/card:scale-100 group-hover/card:opacity-100 group-hover/card:blur-0 group-hover/card:grayscale-0"
              />
              <span className="absolute bottom-3 text-[11px] font-bold tracking-widest text-muted-foreground uppercase opacity-0 transition-opacity duration-500 group-hover/card:opacity-100">
                {p.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
