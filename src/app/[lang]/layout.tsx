import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion";
import { contact, site, socialLinks } from "@/data/site";
import { languages, pageLang, type PageProps } from "@/lib/i18n";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#052341" };

const organization = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/brand/ankaa-logo.png`,
  email: contact.email,
  telephone: `+${contact.whatsapp}`,
  sameAs: socialLinks,
};

export default async function RootLayout({ children, params }: PageProps & { children: ReactNode }) {
  const lang = await pageLang(params);
  return (
    <html lang={lang} className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="on-navy sr-only z-50 rounded-md px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {lang === "id" ? "Lewati ke isi halaman" : "Skip to main content"}
        </a>
        <MotionProvider>
          <Header lang={lang} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer lang={lang} />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
