import Link from "next/link";
import { programLinks, site } from "@/data/site";
import { localePath, type Lang } from "@/lib/i18n";
import { ContactDetails } from "./contact-details";
import { LogoLink } from "./logo";

const copy = {
  id: { explore: "Jelajahi", about: "Tentang Kami", register: "Daftar", contact: "Hubungi kami", photos: "Kredit foto" },
  en: { explore: "Explore", about: "About Us", register: "Register", contact: "Contact us", photos: "Photo credits" },
};

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const links = [
    ...programLinks.map(({ href, label }) => ({ href, label })),
    { href: "/about", label: t.about },
    { href: "/contact", label: t.register },
  ];
  return (
    <footer className="on-navy">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <LogoLink href={localePath(lang, "/")} onNavy className="h-auto w-44" />
          <p className="mt-4 max-w-[26ch] text-lg leading-snug font-medium italic">{site.tagline}</p>
        </div>
        <nav aria-label={t.explore}>
          <h2 className="text-base">{t.explore}</h2>
          <ul className="mt-2">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={localePath(lang, href)}
                  className="inline-block py-1.5 text-mist underline-offset-4 hover:text-white hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base">{t.contact}</h2>
          <ContactDetails lang={lang} compact />
        </div>
      </div>
      <div className="shell pb-6">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-sm text-mist">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <Link href={localePath(lang, "/photo-credits")} className="underline-offset-4 hover:text-white hover:underline">
            {t.photos}
          </Link>
        </div>
      </div>
    </footer>
  );
}
