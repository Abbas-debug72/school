import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import ContactForm from "./contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Lorem ipsum dolor sit amet — reach Hawthorne Academy by phone, email or in person.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to meet you"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-3 lg:px-10">
          <div className="space-y-8">
            <div className="border-t-4 border-terracotta pt-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Campus</h2>
              <address className="mt-4 text-sm not-italic leading-relaxed text-stone">
                {SITE.address}
                <br />
                <a href={SITE.phoneHref} className="mt-2 inline-block font-semibold text-terracotta underline-offset-4 hover:underline">
                  {SITE.phone}
                </a>
                <br />
                <a href={SITE.emailHref} className="mt-1 inline-block font-semibold text-terracotta underline-offset-4 hover:underline">
                  {SITE.email}
                </a>
              </address>
            </div>
            <div className="border-t-4 border-terracotta pt-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Office hours</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Monday – Friday · 8 AM – 4 PM
                <br />
                Saturday · Campus tours by appointment
              </p>
            </div>
            <div className="border-t-4 border-terracotta pt-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Getting here</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim
                ad minim veniam, quis nostrud exercitation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-sm border border-navy/10 bg-cream p-6 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
