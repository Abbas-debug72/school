import Image from "next/image";
import ButtonLink from "@/components/button";
import { blurDataUrl, pic } from "@/lib/images";
import { SITE } from "@/lib/site";

export default function Hero() {
  const hero = pic("hawthorne-hero", 1920, 1080, "Historic school building on a leafy campus");
  return (
    <section className="relative flex min-h-[90svh] items-end overflow-hidden bg-navy-deep">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={blurDataUrl("#141b30")}
        className="object-cover opacity-75"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-navy-deep/10" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40 lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-terracotta-light">
          {SITE.tagline}
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.08] text-white md:text-7xl">
          A place where <span className="italic text-terracotta-light">curiosity</span> is the curriculum.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/admissions">Apply Now</ButtonLink>
          <ButtonLink href="/academics" variant="outline-light">
            Explore Academics
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
