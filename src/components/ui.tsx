import { Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  gold: "bg-gold text-navy hover:bg-[#f0c46b]",
  navy: "bg-navy text-white hover:bg-royal",
  outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white",
  outlineOnNavy: "border border-white/45 text-white hover:border-white hover:bg-white hover:text-navy",
};

export const buttonClass = (variant: keyof typeof variants, className = "") =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-5 py-2.5 text-center text-[0.9375rem] leading-tight font-bold transition-colors duration-200 ${variants[variant]} ${className}`;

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

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden="true" strokeWidth={3} className="mt-1 size-4 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
