"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { programLinks } from "@/data/site";
import { barePath, languages, localePath, type Lang } from "@/lib/i18n";
import { LogoLink } from "./logo";
import { ButtonLink } from "./ui";

const copy = {
  id: {
    nav: "Menu utama",
    home: "Beranda",
    lpdp: "Persiapan LPDP",
    about: "Tentang Kami",
    register: "Daftar",
    open: "Buka menu",
    close: "Tutup menu",
    language: "Pilih bahasa",
  },
  en: {
    nav: "Main menu",
    home: "Home",
    lpdp: "LPDP Preparation",
    about: "About Us",
    register: "Register",
    open: "Open menu",
    close: "Close menu",
    language: "Choose language",
  },
};

const languageNames: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English" };

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const path = barePath(usePathname());
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const current = (href: string) => (path === href ? ("page" as const) : undefined);
  const links = [
    { href: programLinks[0].href, label: programLinks[0].label },
    { href: programLinks[1].href, label: t.lpdp },
    { href: "/about", label: t.about },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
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
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-navy/10 bg-white">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <LogoLink href={localePath(lang, "/")} className="h-auto w-32 sm:w-36" />

        <nav aria-label={t.nav} className="hidden items-center gap-8 lg:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={localePath(lang, href)}
              aria-current={current(href)}
              className="flex min-h-11 items-center rounded-sm text-[0.9375rem] font-semibold decoration-gold decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch lang={lang} path={path} label={t.language} />
          <div className="hidden min-[30rem]:block">
            <ButtonLink href={localePath(lang, "/contact")} variant="gold" className="sm:px-6">
              {t.register}
            </ButtonLink>
          </div>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-md lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label={t.nav}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-navy/10 bg-white shadow-card lg:hidden"
          >
            <ul className="shell divide-y divide-navy/10 py-2 text-lg font-bold">
              {[{ href: "/", label: t.home }, ...links].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={localePath(lang, href)}
                    aria-current={current(href)}
                    onClick={close}
                    className="block py-3.5 decoration-gold decoration-[3px] underline-offset-8 aria-[current=page]:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="py-4 min-[30rem]:hidden" onClick={close}>
                <ButtonLink href={localePath(lang, "/contact")} variant="gold" className="w-full">
                  {t.register}
                </ButtonLink>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function LanguageSwitch({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  const router = useRouter();
  return (
    <div role="group" aria-label={label} className="flex rounded-control bg-sand p-1">
      {languages.map((code) => {
        const href = localePath(code, path);
        return (
          <Link
            key={code}
            href={href}
            hrefLang={code}
            aria-current={code === lang ? "true" : undefined}
            aria-label={languageNames[code]}
            // Keeps a chosen program when switching language on the registration page.
            onClick={(event) => {
              if (!window.location.search || event.metaKey || event.ctrlKey) return;
              event.preventDefault();
              router.push(href + window.location.search);
            }}
            className="grid h-9 min-w-9 place-items-center rounded-md px-2 text-sm font-bold text-muted uppercase hover:text-navy aria-[current]:bg-white aria-[current]:text-navy aria-[current]:shadow-sm"
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
