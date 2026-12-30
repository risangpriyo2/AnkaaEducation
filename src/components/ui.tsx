import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  gold: "bg-gold text-navy hover:bg-white",
  goldOnLight: "bg-gold text-navy hover:bg-navy hover:text-white",
  navy: "bg-navy text-white hover:bg-gold hover:text-navy",
  outline: "border border-navy/35 text-navy hover:border-navy hover:bg-navy hover:text-white",
  outlineOnNavy: "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
};

export const buttonClass = (variant: keyof typeof variants, className = "") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3 text-center text-[0.9375rem] leading-tight font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
