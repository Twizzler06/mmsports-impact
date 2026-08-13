import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Globe2, Landmark, HeartHandshake } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

import { Reveal } from "@/components/site/Reveal";
import { CONTACT, IMAGES } from "@/data/site";

export const Route = createFileRoute("/donation")({
  head: () => ({
    meta: [
      { title: "Donate | Support MMSports Foundation" },
      {
        name: "description",
        content:
          "Give to Morayo Morenike Sports Foundation via Zenith Bank NGN transfer, or contact us for USD, GBP and EUR donations.",
      },
      { property: "og:title", content: "Donate to MMSports Foundation" },
      {
        property: "og:description",
        content:
          "Every donation helps shape stronger, healthier futures for students in village secondary schools.",
      },
      { property: "og:image", content: IMAGES.equipment },
      { name: "twitter:image", content: IMAGES.equipment },
    ],
  }),
  component: Donation,
});

const INTL_ACCOUNTS = [
  { currency: "Dollar", symbol: "$", flag: "https://flagcdn.com/w80/us.png", country: "United States", number: "5075813012" },
  { currency: "Pounds", symbol: "\u00A3", flag: "https://flagcdn.com/w80/gb.png", country: "United Kingdom", number: "5061749048" },
  { currency: "Euro", symbol: "\u20AC", flag: "https://flagcdn.com/w80/eu.png", country: "European Union", number: "5081466022" },
];

function Donation() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [showAccounts, setShowAccounts] = useState(false);
  const [copiedAcc, setCopiedAcc] = useState<string | null>(null);

  const copyIntl = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedAcc(num);
      setTimeout(() => setCopiedAcc(null), 2000);
    } catch {
      toast.error("Could not copy — please copy the number manually.");
    }
  };

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — please copy the number manually.");
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-primary-deep py-28">
        <img
          src={IMAGES.equipment}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-rise text-sm font-bold tracking-[0.2em] text-secondary uppercase">
            Give
          </p>
          <h1
            className="animate-rise mt-4 max-w-3xl text-4xl font-extrabold text-primary-foreground sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Donation
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl leading-relaxed text-primary-foreground/85"
            style={{ animationDelay: "220ms" }}
          >
            At MMS Foundation, we believe every child deserves a safe place to grow,
            belong, and discover their strength. Through after-school athletics, we
            empower students to build confidence, nurture wellbeing, and develop
            lifelong discipline … within the familiar and supportive environment of
            their school.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <HeartHandshake className="mx-auto h-10 w-10 text-secondary" />
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Your generosity creates opportunities for young people to train with
            purpose, feel a sense of belonging, and thrive both on and off the field.
            Every donation helps shape stronger, healthier futures.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="brand-gradient h-full rounded-3xl p-10 text-primary-foreground">
              <Landmark className="h-8 w-8 text-secondary" />
              <h2 className="mt-6 text-2xl font-extrabold">NGN Bank Transfer</h2>
              <p className="mt-4 text-primary-foreground/85">
                Please make your donation to:
              </p>

              <dl className="mt-6 space-y-4">
                <div className="rounded-2xl bg-primary-foreground/10 p-5 backdrop-blur">
                  <dt className="text-xs tracking-widest text-primary-foreground/70 uppercase">
                    Account Name
                  </dt>
                  <dd className="mt-1 text-lg font-bold">{CONTACT.accountName}</dd>
                </div>
                <div className="rounded-2xl bg-primary-foreground/10 p-5 backdrop-blur">
                  <dt className="text-xs tracking-widest text-primary-foreground/70 uppercase">
                    Bank
                  </dt>
                  <dd className="mt-1 text-lg font-bold">{CONTACT.bank}</dd>
                </div>
                <div className="rounded-2xl bg-primary-foreground/10 p-5 backdrop-blur">
                  <dt className="text-xs tracking-widest text-primary-foreground/70 uppercase">
                    Account Number
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-4">
                    <span className="font-num text-3xl font-semibold tracking-wider">
                      {CONTACT.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={copyAccount}
                      className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-secondary-foreground transition-transform hover:scale-105"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="surface-card h-full p-10">
              <Globe2 className="h-8 w-8 text-primary" />
              <h2 className="mt-6 text-2xl font-extrabold">International Donations</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                For donations in USD, GBP, or EUR, please contact us by completing the
                form below. Our team will reach out with the necessary details. Thank
                you in advance for your generous support!
              </p>

              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowAccounts(true);
                  setForm({ name: "", email: "", phone: "" });
                }}
              >
                {(
                  [
                    { key: "name", label: "Name", type: "text" },
                    { key: "email", label: "Email Address", type: "email" },
                    { key: "phone", label: "Phone", type: "tel" },
                  ] as const
                ).map((f) => (
                  <div key={f.key}>
                    <label
                      htmlFor={`don-${f.key}`}
                      className="text-xs font-bold tracking-widest text-muted-foreground uppercase"
                    >
                      {f.label}
                    </label>
                    <input
                      id={`don-${f.key}`}
                      type={f.type}
                      required
                      value={form[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/40"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  Submit
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { n: "₦10,000", l: "Kits a young athlete for a full term" },
            { n: "₦50,000", l: "Equips an afterschool athletics club" },
            { n: "₦250,000", l: "Funds a school competition day" },
          ].map((tier, i) => (
            <Reveal key={tier.n} delay={i * 80}>
              <div className="surface-card h-full p-8">
                <p className="font-num text-2xl font-semibold text-primary">{tier.n}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tier.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Dialog open={showAccounts} onOpenChange={setShowAccounts}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold">
              Thank you for your support
            </DialogTitle>
            <DialogDescription className="leading-relaxed">
              We have received your details and our team will be in touch. For
              international transfers, you can give right away using any of the
              domiciliary accounts below — all held with {CONTACT.bank} in the name of{" "}
              <span className="font-semibold text-foreground">{CONTACT.accountName}</span>.
              Please select the account matching your currency.
            </DialogDescription>
          </DialogHeader>

          <ul className="mt-2 space-y-3">
            {INTL_ACCOUNTS.map((a) => (
              <li
                key={a.number}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4"
              >
                <img
                  src={a.flag}
                  alt={`${a.country} flag`}
                  className="h-8 w-11 shrink-0 rounded-md object-cover shadow-soft"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                    {a.symbol} {a.currency}
                  </p>
                  <p className="font-num text-xl font-semibold tracking-wider">{a.number}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyIntl(a.number)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-transform hover:scale-105"
                >
                  {copiedAcc === a.number ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedAcc === a.number ? "Copied" : "Copy"}
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Kindly send your transfer receipt to {CONTACT.email} so we can acknowledge your
            gift.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
