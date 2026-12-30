"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { programLinks, programsAnchor } from "@/data/site";
import { LogoLink } from "./logo";
import { ButtonLink } from "./ui";

const linkClass =
  "flex min-h-11 items-center rounded-sm text-[0.9375rem] font-medium decoration-gold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<"programs" | "mobile" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const programsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(null);
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const inPrograms = programLinks.some(({ href }) => href === pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      (open === "mobile" ? mobileButton : programsButton).current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-navy/10 bg-ivory">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <LogoLink className="h-auto w-36 sm:w-40" />

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <Link href="/" aria-current={current("/")} className={linkClass} onClick={close}>
            Home
          </Link>
          <Link href="/about" aria-current={current("/about")} className={linkClass} onClick={close}>
            About Us
          </Link>
          <div className="relative">
            <button
              ref={programsButton}
              type="button"
              aria-expanded={open === "programs"}
              aria-controls="programs-menu"
              onClick={() => setOpen(open === "programs" ? null : "programs")}
              className={`${linkClass} cursor-pointer gap-1.5 ${inPrograms ? "underline" : ""}`}
            >
              Programs
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform duration-200 ${open === "programs" ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {open === "programs" && (
                <m.ul
                  id="programs-menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full -left-5 mt-3 w-80 rounded-card border border-navy/10 bg-white p-2 shadow-card"
                >
                  {programLinks.map(({ href, label, note }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={current(href)}
                        onClick={close}
                        className="block rounded-md px-4 py-3 transition-colors hover:bg-ivory aria-[current=page]:bg-ivory"
                      >
                        <span className="block font-heading font-bold">{label}</span>
                        <span className="block text-sm text-navy/75">{note}</span>
                      </Link>
                    </li>
                  ))}
                </m.ul>
              )}
            </AnimatePresence>
          </div>
          <Link href="/contact" aria-current={current("/contact")} className={linkClass} onClick={close}>
            Contact
          </Link>
          <ButtonLink href={programsAnchor} variant="goldOnLight">
            Explore Programs
          </ButtonLink>
        </nav>

        <button
          ref={mobileButton}
          type="button"
          aria-expanded={open === "mobile"}
          aria-controls="mobile-menu"
          aria-label={open === "mobile" ? "Close menu" : "Open menu"}
          onClick={() => setOpen(open === "mobile" ? null : "mobile")}
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-md lg:hidden"
        >
          {open === "mobile" ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open === "mobile" && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-navy/10 bg-ivory shadow-card lg:hidden"
          >
            <ul className="shell divide-y divide-navy/10 pt-2 pb-8 font-heading text-lg font-semibold">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} aria-current={current(href)} onClick={close} className="block py-4">
                    {label}
                  </Link>
                </li>
              ))}
              <li className="py-4">
                <p id="mobile-programs">Programs</p>
                <ul aria-labelledby="mobile-programs" className="mt-1 border-l-2 border-gold pl-5">
                  {programLinks.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={current(href)}
                        onClick={close}
                        className="block py-3 text-base"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link href="/contact" aria-current={current("/contact")} onClick={close} className="block py-4">
                  Contact
                </Link>
              </li>
              <li className="pt-6" onClick={close}>
                <ButtonLink href={programsAnchor} variant="goldOnLight" className="w-full">
                  Explore Programs
                </ButtonLink>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
