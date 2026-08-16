import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "solid" | "outline" | "outline-light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta";

const variants: Record<Variant, string> = {
  solid: "bg-terracotta text-white hover:bg-terracotta-light",
  outline: "border-2 border-navy/30 text-navy hover:border-terracotta hover:text-terracotta",
  "outline-light": "border-2 border-white/60 text-white hover:border-terracotta hover:bg-terracotta",
};

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
} & ComponentPropsWithoutRef<typeof Link>;

export default function ButtonLink({ href, variant = "solid", children, className = "", ...rest }: Props) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
