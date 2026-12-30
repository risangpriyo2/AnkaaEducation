"use client";

import { domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

/** A short upward settle on first view. Content is never hidden, so it reads without JavaScript. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </m.div>
  );
}

/** Slow settle for hero photographs. */
export function PhotoSettle({ children }: { children: ReactNode }) {
  return (
    <m.div
      className="absolute inset-0"
      initial={{ scale: 1.05 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.6, ease }}
    >
      {children}
    </m.div>
  );
}

/** The dashed construction circle and axes from the brand guideline. */
export function CompassRing({ className }: { className?: string }) {
  return (
    <m.svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      initial={{ rotate: -45 }}
      whileInView={{ rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease }}
    >
      <circle cx="200" cy="200" r="180" strokeDasharray="7 6" />
      {[0, 90, 180, 270].map((angle) => (
        <path key={angle} d="M200 0v20" transform={`rotate(${angle} 200 200)`} />
      ))}
    </m.svg>
  );
}
