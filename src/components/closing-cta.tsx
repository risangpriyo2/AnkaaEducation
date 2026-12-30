import Image from "next/image";
import type { ReactNode } from "react";
import { photos } from "@/data/photos";

export function ClosingCta({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="section bg-ivory">
      <div className="shell">
        <div className="grid overflow-hidden rounded-card bg-white shadow-card md:grid-cols-[1.25fr_1fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <h2 className="text-title font-bold">{title}</h2>
            <p className="mt-5 max-w-[44ch] text-lg text-navy/80">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3">{children}</div>
          </div>
          <div className="relative min-h-64">
            <Image
              src={photos.libraryAisle.src}
              alt={photos.libraryAisle.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 48rem) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
