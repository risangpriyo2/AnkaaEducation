import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/data/photos";
import type { Lang } from "@/lib/i18n";
import { PhotoSettle } from "./motion";

/** Split hero: text on navy, photograph cut along a compass-blade angle. */
export function PageHero({
  lang,
  title,
  lead,
  children,
  photo,
  photoPosition = "50% 50%",
  roomBelow = false,
}: {
  lang: Lang;
  title: string;
  lead: string;
  children?: ReactNode;
  photo: Photo;
  photoPosition?: string;
  /** Leaves space for a panel that overlaps the bottom edge. */
  roomBelow?: boolean;
}) {
  return (
    <section className="on-navy relative overflow-hidden">
      <div
        className={`shell relative flex flex-col justify-center pt-10 pb-8 lg:pt-16 ${roomBelow ? "lg:min-h-[33rem] lg:pb-28" : "lg:min-h-[25rem] lg:pb-16"}`}
      >
        <div className="lg:w-[54%]">
          <h1 className="text-display">{title}</h1>
          <p className="mt-4 max-w-[54ch] text-[1.0625rem] text-mist sm:text-lg">{lead}</p>
          {children}
        </div>
      </div>
      <div
        className={`blade relative lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%] ${roomBelow ? "h-64 sm:h-80" : "h-48 sm:h-72"}`}
      >
        <div className="absolute inset-0 overflow-hidden bg-navy">
          <PhotoSettle>
            <Image
              src={photo.src}
              alt={photo.alt[lang]}
              fill
              priority
              quality={85}
              placeholder="blur"
              sizes="(min-width: 64rem) 60vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photoPosition }}
            />
          </PhotoSettle>
        </div>
      </div>
    </section>
  );
}
