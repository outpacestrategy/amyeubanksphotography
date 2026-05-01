import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { SITE } from "../lib/constants";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-cream-300/10 bg-ink-900/60 backdrop-blur-sm mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-serif italic text-3xl text-cream-50">
              Amy Eubanks
            </p>
            <p className="mt-4 max-w-md text-cream-300 text-pretty leading-relaxed">
              Helping women see the beauty that is in themselves again — and
              giving couples in central Illinois a wedding gallery worth
              showing every relative twice.
            </p>
            <div className="mt-6 flex items-center gap-5">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="text-cream-300 hover:text-blush-300 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="text-cream-300 hover:text-blush-300 transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {[
                ["Boudoir", "/boudoir"],
                ["Wedding", "/wedding"],
                ["Investment", "/investment"],
                ["About", "/about"],
                ["FAQ", "/faq"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-cream-200 hover:text-cream-50 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <p className="eyebrow mb-5">Studio</p>
            <ul className="space-y-3 text-cream-200">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-cream-400 shrink-0" />
                <span>
                  {SITE.address.street}
                  <br />
                  {SITE.address.city}, {SITE.address.region}{" "}
                  {SITE.address.postal}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-cream-400 shrink-0" />
                <a
                  href={`tel:${SITE.phone}`}
                  className="hover:text-cream-50 transition-colors"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-cream-400 shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-cream-50 transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="divider-thin my-12" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-cream-400 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Amy Eubanks Photography. All rights
            reserved.
          </p>
          <p>
            Crafted by{" "}
            <a
              href="https://outpacestrategygroup.com"
              target="_blank"
              rel="noreferrer noopener"
              className="text-cream-200 hover:text-cream-50 transition-colors"
            >
              Outpace Strategy Group
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
