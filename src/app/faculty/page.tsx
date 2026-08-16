import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import FacultyCard from "@/components/faculty-card";
import CtaBand from "@/components/cta-band";
import { FACULTY } from "@/lib/faculty";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Lorem ipsum dolor sit amet — meet the faculty at Hawthorne Academy.",
  alternates: { canonical: "/faculty" },
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="The heart of the school"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map((member) => (
            <FacultyCard key={member.slug} member={member} />
          ))}
        </div>
      </section>
      <CtaBand title="Teach at Hawthorne." ctaLabel="Contact Us" ctaHref="/contact" />
    </>
  );
}
