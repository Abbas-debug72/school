import Image from "next/image";
import type { Division } from "@/lib/divisions";
import { blurDataUrl, pic } from "@/lib/images";

export default function DivisionCard({ division }: { division: Division }) {
  const image = pic(division.seed, 800, 600, `${division.name} students`);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-navy/15 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          placeholder="blur"
          blurDataURL={blurDataUrl("#f1ebde")}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-0 top-0 bg-terracotta px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
          {division.grades}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-display text-sm font-semibold italic text-terracotta">
          {division.tagline}
        </p>
        <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
          {division.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{division.description}</p>
        <ul className="mt-5 space-y-2 border-t border-navy/10 pt-4">
          {division.programs.map((program) => (
            <li key={program} className="flex items-center gap-3 text-sm text-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              {program}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
