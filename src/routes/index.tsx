import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Activity,
  HeartPulse,
  Users,
  GraduationCap,
  Sparkles,
  Handshake,
  Target,
  ShieldCheck,
  Trophy,
  Compass,
  Quote,
} from "lucide-react";

import { Hero } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { FOCUS, GOALS, IMAGES, MISSION_PILLARS, PROGRAMS, EVENTS } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MMSports Foundation | Athletics for Village Secondary Schools" },
      {
        name: "description",
        content:
          "Morayo Morenike Sports Foundation builds afterschool athletics clubs in village secondary schools — sporting skills, leadership, empowerment and wellbeing for young people.",
      },
      { property: "og:title", content: "MMSports Foundation | Athletics that changes lives" },
      {
        property: "og:description",
        content:
          "Support young people through athletics: sporting skills, leadership, empowerment and health & wellbeing.",
      },
      { property: "og:image", content: IMAGES.about },
      { name: "twitter:image", content: IMAGES.about },
    ],
  }),
  component: Home,
});

const focusIcons = [Activity, HeartPulse, Users, GraduationCap, Trophy, Handshake];
const goalIcons = [Compass, ShieldCheck, Sparkles, Target, ArrowRight];

function Home() {
  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
              Who we are
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Morayo Morenike Sports Foundation
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              In many rural and underserved communities, children face significant
              barriers to participation in sports—limited infrastructure, lack of
              trained coaches, and few structured programs. As a result, students in
              village schools often miss out on the physical, mental, and social
              benefits that sports can provide.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              MMSF believe Athletics, as a foundational sport, has the power to
              deliver a low cost, accessible, and wide-range benefit, making it an
              ideal entry point for introducing structured physical education and
              life-skills development in resource-limited settings and the safe
              environment of the school.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.04]"
            >
              Read more <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <img
                src={IMAGES.about}
                alt="MMSF athletes training at a village secondary school"
                loading="lazy"
                className="w-full rounded-3xl object-cover shadow-lift"
              />
              <div className="surface-card mt-6 grid grid-cols-3 gap-4 p-6 sm:absolute sm:-bottom-10 sm:-left-8 sm:mt-0 sm:w-[22rem]">
                {[
                  { n: "3+", l: "Years of impact" },
                  { n: "11+", l: "Awards & events" },
                  { n: "4", l: "Support pillars" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-num text-2xl font-semibold text-primary">{s.n}</p>
                    <p className="mt-1 text-[11px] leading-tight tracking-wide text-muted-foreground uppercase">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission pillars marquee */}
      <section className="brand-gradient overflow-hidden py-6">
        <div className="marquee-track gap-10">
          {[...MISSION_PILLARS, ...MISSION_PILLARS, ...MISSION_PILLARS, ...MISSION_PILLARS].map(
            (p, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-10 text-lg font-bold tracking-wide text-primary-foreground/90 uppercase"
              >
                {p} <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              </span>
            ),
          )}
        </div>
      </section>

      {/* Focus */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Our focus
          </p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Outcomes we measure, term after term
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS.map((item, i) => {
            const Icon = focusIcons[i % focusIcons.length]!;
            return (
              <Reveal key={item.title} delay={i * 70}>
                <article className="surface-card group h-full p-8 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Programs */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
              Our programs
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              What your support builds
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <article className="group overflow-hidden rounded-3xl bg-card shadow-soft">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
              Our goals
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Five commitments to every student
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              By investing in this initiative, funders support a scalable,
              community-based model that empowers young people, strengthens rural
              education systems, and lays the groundwork for productive future
              academic combined athletic success.
            </p>
            <img
              src={IMAGES.team}
              alt="MMSF team with students"
              loading="lazy"
              className="mt-8 w-full rounded-3xl object-cover shadow-soft"
            />
          </Reveal>

          <div className="space-y-4">
            {GOALS.map((g, i) => {
              const Icon = goalIcons[i % goalIcons.length]!;
              return (
                <Reveal key={g.title} delay={i * 60}>
                  <div className="flex gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-secondary">
                    <span className="font-num mt-1 text-sm font-semibold text-secondary">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-bold">
                        <Icon className="h-5 w-5 text-primary" />
                        {g.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {g.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="brand-gradient h-full rounded-3xl p-10 text-primary-foreground">
              <Quote className="h-8 w-8 text-secondary" />
              <h3 className="mt-6 text-2xl font-extrabold">Our Vision</h3>
              <p className="mt-4 leading-relaxed text-primary-foreground/85">
                Our Vision is to promote and empower secondary school students by
                providing a simple platform for them to develop and maintain personal
                lifelong health and fitness, for optimum wellbeing in life, achievable
                through Athletics which fosters a culture of teamwork, resilience,
                excellence, in a controlled supportive and inclusive environment.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="surface-card h-full p-10">
              <Target className="h-8 w-8 text-primary" />
              <h3 className="mt-6 text-2xl font-extrabold">Our Mission</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Our Mission is to support young people in the following ways:
              </p>
              <ul className="mt-5 space-y-3">
                {MISSION_PILLARS.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm font-semibold">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Latest events */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
                Latest
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Events & news</h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              All events <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {EVENTS.slice(0, 3).map((e, i) => (
              <Reveal key={e.title} delay={i * 80}>
                <a
                  href={e.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-3xl bg-card shadow-soft"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={e.image}
                      alt={e.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-7">
                    <p className="font-num text-xs tracking-widest text-secondary uppercase">
                      {e.date}
                    </p>
                    <h3 className="mt-3 text-lg leading-snug font-bold group-hover:text-primary">
                      {e.title}
                    </h3>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary-deep px-8 py-16 text-center sm:px-16">
            <img
              src={IMAGES.equipment}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold text-primary-foreground sm:text-5xl">
                Every child deserves a safe place to grow, belong and discover their
                strength.
              </h2>
              <p className="mt-6 leading-relaxed text-primary-foreground/80">
                Your generosity creates opportunities for young people to train with
                purpose, feel a sense of belonging, and thrive both on and off the
                field. Every donation helps shape stronger, healthier futures.
              </p>
              <Link
                to="/donation"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-base font-bold text-secondary-foreground shadow-lift transition-transform hover:scale-[1.04]"
              >
                Donate today <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
