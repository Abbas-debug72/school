import Image from "next/image";
import type { FacultyMember } from "@/lib/faculty";
import { blurDataUrl, pic } from "@/lib/images";

export default function FacultyCard({ member }: { member: FacultyMember }) {
  const image = pic(member.seed, 700, 875, `Portrait of ${member.name}`);
  return (
    <article className="flex h-full flex-col rounded-sm border border-navy/15 bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-dark">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          placeholder="blur"
          blurDataURL={blurDataUrl("#f1ebde")}
          className="object-cover"
        />
        <span className="absolute bottom-0 left-0 bg-navy px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
          {member.role}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-ink">{member.name}</h3>
        <ul className="mt-3 space-y-1">
          {member.subjects.map((subject) => (
            <li key={subject} className="text-sm text-stone">
              {subject}
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2 border-t border-navy/10 pt-4">
          {member.credentials.map((cred) => (
            <li
              key={cred}
              className="rounded-full bg-cream-dark px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy"
            >
              {cred}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
