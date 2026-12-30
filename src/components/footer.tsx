import Link from "next/link";
import { programLinks, site } from "@/data/site";
import { ContactDetails } from "./contact-details";
import { LogoLink } from "./logo";

const linkClass = "inline-block py-1.5 text-white/80 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-navy">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <LogoLink onNavy className="h-auto w-52" />
          <p className="mt-6 max-w-[24ch] font-heading text-lg leading-snug font-medium">{site.tagline}</p>
        </div>
        <nav aria-label="Ankaa Education">
          <h2 className="font-semibold">Ankaa Education</h2>
          <ul className="mt-3">
            <li><Link href="/" className={linkClass}>Home</Link></li>
            <li><Link href="/about" className={linkClass}>About Us</Link></li>
            <li><Link href="/contact" className={linkClass}>Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Programs">
          <h2 className="font-semibold">Programs</h2>
          <ul className="mt-3">
            {programLinks.map(({ href, label }) => (
              <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-semibold">Get in touch</h2>
          <ContactDetails compact />
        </div>
      </div>
      <div className="shell pb-8">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <Link href="/photo-credits" className="underline-offset-4 hover:text-white hover:underline">
          Photo credits
        </Link>
        </div>
      </div>
    </footer>
  );
}
