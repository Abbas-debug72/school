import Image from "next/image";
import Hero from "@/components/hero";
import StatsBand from "@/components/stats-band";
import SectionHeading from "@/components/section-heading";
import DivisionCard from "@/components/division-card";
import FacultyCard from "@/components/faculty-card";
import TestimonialCard from "@/components/testimonial-card";
import CtaBand from "@/components/cta-band";
import ButtonLink from "@/components/button";
import JsonLd from "@/components/json-ld";
import { featuredDivisions } from "@/lib/divisions";
import { featuredFaculty } from "@/lib/faculty";
import { blurDataUrl, pic } from "@/lib/images";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SITE.name,
  image: "https://picsum.photos/seed/hawthorne-hero/1200/630",
  url: SITE.url,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "112 Hawthorne Lane",
    addressLocality: "Example City",
    addressCountry: "US",
  },
  gradeLevel: "K-12",
};

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "The Lang Family",
    role: "Parents, Lower School",
  },
  {
    quote:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Sarah M.",
    role: "Alumna, Class of 2021",
  },
  {
    quote:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    name: "The Okafor Family",
    role: "Parents, Upper School",
  },
];

const campusLife = [
  { name: "Arts", blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", seed: "hawthorne-arts" },
  { name: "Athletics", blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.", seed: "hawthorne-sports" },
  { name: "Clubs", blurb: "Duis aute irure dolor in reprehenderit in voluptate velit.", seed: "hawthorne-clubs" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <StatsBand />

      {/* Divisions */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Academics"
            title="Three divisions, one path"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
          />
          <ButtonLink href="/academics" variant="outline" className="shrink-0">
            All Divisions
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {featuredDivisions().map((division) => (
            <DivisionCard key={division.slug} division={division} />
          ))}
        </div>
      </section>

      {/* Faculty teaser */}
      <section className="border-y border-navy/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Faculty"
              title="Teachers who know your child"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
            />
            <ButtonLink href="/faculty" variant="outline" className="shrink-0">
              Meet the Faculty
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredFaculty().map((member) => (
              <FacultyCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Campus life */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="Campus Life"
          title="Beyond the classroom"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {campusLife.map((item) => (
            <figure key={item.name} className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-navy-deep">
              <Image
                src={pic(item.seed, 800, 600, item.name).src}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                placeholder="blur"
                blurDataURL={blurDataUrl("#141b30")}
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-deep/90 to-transparent p-6">
                <p className="font-display text-2xl font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{item.blurb}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream-dark py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            align="center"
            eyebrow="Voices"
            title="What families say"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} quote={t.quote} name={t.name} role={t.role} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Come visit the campus." ctaLabel="Start Your Application" ctaHref="/admissions" />
    </>
  );
}
