import { AtSign, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { contact } from "@/data/site";
import type { Lang } from "@/lib/i18n";

const channels: {
  label: string;
  labelId?: string;
  icon: LucideIcon;
  value?: string;
  href?: string;
}[] = [
  {
    label: "WhatsApp",
    icon: MessageCircle,
    value: contact.whatsapp && `+${contact.whatsapp}`,
    href: `https://wa.me/${contact.whatsapp}`,
  },
  { label: "Email", icon: Mail, value: contact.email, href: `mailto:${contact.email}` },
  {
    label: "Instagram",
    icon: AtSign,
    value: contact.instagram && `@${contact.instagram}`,
    href: `https://www.instagram.com/${contact.instagram}`,
  },
  { label: "Location", labelId: "Lokasi", icon: MapPin, value: contact.location, href: undefined },
];

/** Compact: footer list of configured channels. Full: contact page list with placeholders. */
export function ContactDetails({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  if (compact) {
    const available = channels.filter(({ value }) => value);
    if (available.length === 0)
      return <p className="mt-3.5 text-mist">{lang === "id" ? "Kontak kami segera tersedia di sini." : "Our contact details will be here soon."}</p>;
    return (
      <ul className="mt-2">
        {available.map(({ label, value, href }) => (
          <li key={label} className="py-1.5 break-words text-mist">
            {href ? (
              <a href={href} className="underline-offset-4 hover:text-white hover:underline">
                <span className="sr-only">{label}: </span>
                {value}
              </a>
            ) : (
              value
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {channels.map(({ label, labelId, icon: Icon, value, href }) => (
        <div key={label} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
          <dt className="contents">
            <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-6 text-bronze" />
            <span className="font-bold">{lang === "id" ? (labelId ?? label) : label}</span>
          </dt>
          <dd className="col-start-2 min-w-0 break-words text-muted">
            {!value && (lang === "id" ? "Segera tersedia" : "Available soon")}
            {value && href && (
              <a href={href} className="underline decoration-gold decoration-2 underline-offset-4 hover:text-bronze">
                {value}
              </a>
            )}
            {value && !href && value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
