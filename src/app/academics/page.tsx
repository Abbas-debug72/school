import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import DivisionCard from "@/components/division-card";
import CtaBand from "@/components/cta-band";
import { DIVISIONS } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Lorem ipsum dolor sit amet — the three divisions of Hawthorne Academy.",
  alternates: { canonical: "/academics" },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A path for every learner"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          {DIVISIONS.map((division) => (
            <DivisionCard key={division.slug} division={division} />
          ))}
        </div>
      </section>

      <section className="border-y border-navy/10 bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold text-ink">Our approach</h2>
          <div className="mt-8 space-y-6">
            {[
              {
                title: "Small classes, real relationships",
                text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
              },
              {
                title: "Learning by doing",
                text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
              },
              {
                title: "Character alongside curriculum",
                text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
              },
            ].map((item) => (
              <div key={item.title} className="border-l-4 border-terracotta pl-6">
                <h3 className="font-display text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Learn more about a division." ctaLabel="Talk to Admissions" ctaHref="/admissions" />
    </>
  );
}
