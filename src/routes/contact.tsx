import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Reveal } from "@/components/site/Reveal";
import { CONTACT, IMAGES } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact MMSports Foundation | Abeokuta, Ogun State" },
      {
        name: "description",
        content:
          "Reach Morayo Morenike Sports Foundation at 30 Folarin Street, Oke-Ata Housing Estate, Abeokuta — email, WhatsApp, map directions and a message form.",
      },
      { property: "og:title", content: "Contact MMSports Foundation" },
      {
        property: "og:description",
        content: "Get in touch with the MMSF team in Abeokuta, Ogun State, Nigeria.",
      },
      { property: "og:image", content: IMAGES.warmup },
      { name: "twitter:image", content: IMAGES.warmup },
    ],
  }),
  component: Contact,
});

const mapSrc =
  "https://www.google.com/maps?q=Oke-Ata%20Housing%20Estate%2C%20Ita-Oshin%2C%20Abeokuta%2C%20Ogun%20State%2C%20Nigeria&output=embed";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  return (
    <>
      <section className="relative overflow-hidden bg-primary-deep py-28">
        <img
          src={IMAGES.warmup}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-rise text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Get in touch
          </p>
          <h1
            className="animate-rise mt-4 text-4xl font-extrabold text-primary-foreground sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Contact Us
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                title: "Registered Address",
                body: CONTACT.address,
                href: "https://www.google.com/maps/search/?api=1&query=Oke-Ata+Housing+Estate+Ita-Oshin+Abeokuta+Ogun+State",
                cta: "Get directions",
              },
              {
                icon: Mail,
                title: "Email Us",
                body: CONTACT.email,
                href: `mailto:${CONTACT.email}`,
                cta: "Send an email",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Us",
                body: CONTACT.whatsapp,
                href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`,
                cta: "Chat on WhatsApp",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="surface-card flex gap-5 p-7">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold">{c.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed break-words text-muted-foreground">
                      {c.body}
                    </p>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-sm font-bold text-primary hover:underline"
                    >
                      {c.cta} →
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
                <iframe
                  title="MMSports Foundation location map"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="surface-card p-10">
              <h2 className="text-3xl font-extrabold">Contact Us Today</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Your email address will not be published. Required fields are marked *
              </p>

              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Message sent — we'll get back to you shortly.");
                  setForm({ name: "", email: "", subject: "", message: "" });
                }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {(
                    [
                      { key: "name", label: "Name *", type: "text" },
                      { key: "email", label: "Email *", type: "email" },
                    ] as const
                  ).map((f) => (
                    <div key={f.key}>
                      <label
                        htmlFor={`c-${f.key}`}
                        className="text-xs font-bold tracking-widest text-muted-foreground uppercase"
                      >
                        {f.label}
                      </label>
                      <input
                        id={`c-${f.key}`}
                        type={f.type}
                        required
                        value={form[f.key]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/40"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="c-subject"
                    className="text-xs font-bold tracking-widest text-muted-foreground uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="text-xs font-bold tracking-widest text-muted-foreground uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-2 w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/40"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
                >
                  Send Message <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
