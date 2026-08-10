import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

import logo from "@/assets/mmsf-logo.png.asset.json";
import { CONTACT, NAV } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="min-w-0">
            <div className="inline-flex rounded-2xl bg-background/95 p-3">
              <img src={logo.url} alt="MMSports Foundation" className="h-10 w-auto" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              Morayo Morenike Sports Foundation promotes athletics in village
              secondary schools — building fitness, confidence and leadership in
              the safe environment of the school.
            </p>
            <p className="font-num mt-5 text-xs tracking-widest text-primary-foreground/60 uppercase">
              Registered with CAC · Est. 2023
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-primary-foreground/75 transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase">Take action</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/donation"
                  className="text-primary-foreground/75 transition-colors hover:text-secondary"
                >
                  Make a donation
                </Link>
              </li>
              <li>
                <Link
                  to="/donation"
                  className="text-primary-foreground/75 transition-colors hover:text-secondary"
                >
                  Sponsor a school club
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-primary-foreground/75 transition-colors hover:text-secondary"
                >
                  Partner with MMSF
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-primary-foreground/75 transition-colors hover:text-secondary"
                >
                  Attend an event
                </Link>
              </li>
              <li>
                <Link
                  to="/trustees"
                  className="text-primary-foreground/75 transition-colors hover:text-secondary"
                >
                  Meet the trustees
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-bold tracking-widest uppercase">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <a className="break-all hover:text-secondary" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <a className="font-num hover:text-secondary" href={`tel:${CONTACT.whatsapp}`}>
                  {CONTACT.whatsapp}
                </a>
              </li>
            </ul>
            <Link
              to="/donation"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground transition-transform hover:scale-[1.04]"
            >
              Donate now <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-num">
            © {new Date().getFullYear()} Morayo Morenike Sports Foundation. All rights reserved.
          </p>
          <p>Sporting skills · Leadership · Empowerment · Health &amp; Wellbeing</p>
        </div>
      </div>
    </footer>
  );
}
