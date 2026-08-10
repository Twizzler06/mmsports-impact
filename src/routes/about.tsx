import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  HeartHandshake,
} from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { GOALS, IMAGES, MISSION_PILLARS } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About MMSF | Morayo Morenike Sports Foundation" },
      {
        name: "description",
        content:
          "Established in June 2023 and registered with CAC, MMSF provides inclusive sports participation for secondary school students across Nigeria.",
      },
      { property: "og:title", content: "About Morayo Morenike Sports Foundation" },
      {
        property: "og:description",
        content:
          "Our story, vision, mission, core values and goals — athletics as a pathway to wellbeing and leadership.",
      },
      { property: "og:image", content: IMAGES.about },
      { name: "twitter:image", content: IMAGES.about },
    ],
  }),
  component: About,
});

const values = [
  { icon: ShieldCheck, title: "Integrity", body: "We uphold honesty, fairness and safeguarding in every school we enter." },
  { icon: Sparkles, title: "Excellence", body: "We coach to best practice standards drawn from UKA and England Athletics programs." },
  { icon: HeartHandshake, title: "Inclusion", body: "Every student is welcome, regardless of background, ability or resources." },
  { icon: Trophy, title: "Resilience", body: "Athletics teaches young people to keep showing up — on the track and in class." },
  { icon: Compass, title: "Leadership", body: "Students learn discipline, teamwork and sportsmanship they carry into life." },
  { icon: Target, title: "Accountability", body: "We measure participation, fitness and academic-athletic balance." },
];

const goalIcons = [Compass, ShieldCheck, Sparkles, Target, ArrowRight];

function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary-deep py-28">
        <img
          src={IMAGES.about}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-rise text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            About us
          </p>
          <h1
            className="animate-rise mt-4 max-w-3xl text-4xl font-extrabold text-primary-foreground sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Athletics as a pathway to confidence, health and leadership
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <img
              src={IMAGES.about}
              alt="MMSF athletics session in progress"
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-lift"
            />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-3xl font-extrabold sm:text-4xl">About MMSports Foundation</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Morayo Morenike Sports Foundation (MMSF) was established in June 2023
              and registered with Corporate Affairs Commission (CAC) as a foundation
              in Nigeria, to provide inclusive sports participation for young people
              of secondary school age, to enhance wellbeing and the best way to
              develop the management of physical and mental health in confidence to
              cope with their studies and fast paste evolving world we now live in.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              By investing in this initiative, funders can support a scalable,
              community-based model that empowers young people, strengthens rural
              education systems, and lays the groundwork for productive future
              academic combined athletic success.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              MMSF actively looks at best practise in sports and development for young
              people through the experience of coaching through UKA and England
              Athletics development programs.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { n: "2023", l: "Established" },
                { n: "CAC", l: "Registered" },
                { n: "UKA", l: "Coaching standards" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-num text-xl font-semibold text-primary">{s.n}</p>
                  <p className="mt-1 text-[11px] tracking-wide text-muted-foreground uppercase">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="brand-gradient h-full rounded-3xl p-10 text-primary-foreground">
              <h2 className="text-2xl font-extrabold">Our Vision</h2>
              <p className="mt-4 leading-relaxed text-primary-foreground/85">
                MMSF envisions promoting athletics in village secondary schools as a
                powerful pathway to enhance students' academic performance and overall
                development. By providing a simple and accessible platform, MMSF
                supports students in developing and maintaining lifelong physical and
                mental fitness for optimal wellbeing and self-confidence.
              </p>
              <p className="mt-4 leading-relaxed text-primary-foreground/85">
                This vision is achieved through athletics, which fosters a strong
                culture of teamwork, resilience, and excellence within a controlled,
                supportive, and inclusive environment. MMSF aims to develop not only
                physically capable and mobile students, but also technically skilled
                athletes and compassionate leaders.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="surface-card h-full p-10">
              <h2 className="text-2xl font-extrabold">Our Mission</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Our Mission is to support young people in the following ways:
              </p>
              <ul className="mt-6 space-y-4">
                {MISSION_PILLARS.map((p, i) => (
                  <li key={p} className="flex items-center gap-4 rounded-2xl bg-muted p-4">
                    <span className="font-num text-sm font-semibold text-secondary">
                      0{i + 1}
                    </span>
                    <span className="font-semibold">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Core values
          </p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">What guides our work</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <article className="surface-card group h-full p-8 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">
              Our goals
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Five commitments to every student
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {GOALS.map((g, i) => {
              const Icon = goalIcons[i % goalIcons.length]!;
              return (
                <Reveal key={g.title} delay={i * 60}>
                  <div className="flex gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-secondary">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-lg font-bold">{g.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {g.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={120}>
            <Link
              to="/donation"
              className="mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground transition-transform hover:scale-[1.04]"
            >
              Support the mission <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
