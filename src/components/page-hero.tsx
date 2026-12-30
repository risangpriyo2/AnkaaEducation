import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/data/photos";
import { CompassRing, PhotoSettle } from "./motion";

/** Split hero: text on a flat brand color, photograph cut along a compass-blade angle. */
export function PageHero({
  title,
  lead,
  children,
  photo,
  photoPosition = "50% 50%",
  tone = "navy",
  tall = false,
}: {
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  photo: Photo;
  photoPosition?: string;
  tone?: "navy" | "ivory";
  tall?: boolean;
}) {
  return (
    <section className={`relative overflow-hidden ${tone === "navy" ? "on-navy" : "bg-ivory"}`}>
      <CompassRing
        className={`pointer-events-none absolute top-0 left-[64%] hidden size-[26rem] -translate-1/2 lg:block ${tone === "navy" ? "text-gold/60" : "text-navy/30"}`}
      />
      <div
        className={`shell relative flex flex-col justify-center pt-14 pb-12 lg:py-20 ${tall ? "lg:min-h-[min(46rem,calc(100svh-5rem))]" : "lg:min-h-[34rem]"}`}
      >
        <div className="lg:w-[52%]">
          <h1 className="text-display font-bold text-pretty">{title}</h1>
          {lead && <div className="mt-5 font-heading text-subtitle font-medium text-balance">{lead}</div>}
          {children}
        </div>
      </div>
      <div className="blade relative h-[19rem] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%]">
        <div className="absolute inset-0 overflow-hidden bg-navy">
          <PhotoSettle>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              quality={85}
              placeholder="blur"
              sizes="(min-width: 64rem) 65vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photoPosition }}
            />
          </PhotoSettle>
        </div>
      </div>
    </section>
  );
}
