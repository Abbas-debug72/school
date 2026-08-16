import ButtonLink from "@/components/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-navy-deep text-white">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-terracotta-light">
          Error 404
        </p>
        <h1 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-6xl">
          This page is off campus.
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-white/70">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back Home</ButtonLink>
          <ButtonLink href="/admissions" variant="outline-light">
            Admissions
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
