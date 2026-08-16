import ButtonLink from "@/components/button";

type Props = {
  title: string;
  text?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function CtaBand({
  title,
  text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  ctaLabel = "Apply Now",
  ctaHref = "/admissions",
}: Props) {
  return (
    <section className="bg-navy-deep">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-terracotta-light">
          Hawthorne Academy
        </p>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/70">{text}</p>
        <div className="mt-9">
          <ButtonLink href={ctaHref}>{ctaLabel}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
