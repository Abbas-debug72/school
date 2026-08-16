type Props = {
  quote: string;
  name: string;
  role: string;
};

export default function TestimonialCard({ quote, name, role }: Props) {
  return (
    <figure className="flex h-full flex-col rounded-sm border border-navy/15 bg-white p-6">
      <span aria-hidden="true" className="font-display text-5xl font-semibold leading-none text-terracotta">
        “
      </span>
      <blockquote className="mt-2 flex-1 font-display text-lg leading-relaxed text-ink">
        {quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-navy/10 pt-4">
        <p className="font-bold text-ink">{name}</p>
        <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.16em] text-stone">{role}</p>
      </figcaption>
    </figure>
  );
}
