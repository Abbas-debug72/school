import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";
import NewsletterForm from "@/components/newsletter-form";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold">
              Hawthorne <span className="italic text-terracotta-light">Academy</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-light">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-terracotta-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-light">
              Contact
            </h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-white/75">
              {SITE.address}
              <br />
              <a href={SITE.phoneHref} className="mt-1 inline-block text-terracotta-light hover:underline">
                {SITE.phone}
              </a>
              <br />
              <a href={SITE.emailHref} className="mt-1 inline-block text-terracotta-light hover:underline">
                {SITE.email}
              </a>
            </address>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-light">
              The Ledger
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.address}</p>
        </div>
      </div>
    </footer>
  );
}
