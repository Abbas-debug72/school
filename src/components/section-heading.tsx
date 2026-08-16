type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.28em] ${
          tone === "dark" ? "text-terracotta" : "text-terracotta-light"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl ${
          tone === "dark" ? "text-ink" : "text-white"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 leading-relaxed ${
            tone === "dark" ? "text-stone" : "text-white/70"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
