import { AtSign, Mail, MapPin, MessageCircle } from "lucide-react";
import { contact } from "@/data/site";

const channels = [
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
  { label: "Location", icon: MapPin, value: contact.location, href: undefined },
];

/** Compact: footer list of configured channels. Full: contact page list with placeholders. */
export function ContactDetails({ compact = false }: { compact?: boolean }) {
  if (compact) {
    const available = channels.filter(({ value }) => value);
    if (available.length === 0)
      return <p className="mt-4 text-white/80">Contact details will be available here soon.</p>;
    return (
      <ul className="mt-3">
        {available.map(({ label, value, href }) => (
          <li key={label} className="py-1.5 break-words text-white/80">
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
    <dl className="divide-y divide-navy/15 border-y border-navy/15">
      {channels.map(({ label, icon: Icon, value, href }) => (
        <div key={label} className="grid grid-cols-[1.5rem_1fr] gap-x-4 py-5">
          <dt className="contents">
            <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-6 text-navy" />
            <span className="font-semibold">{label}</span>
          </dt>
          <dd className="col-start-2 min-w-0 break-words text-navy/80">
            {!value && "Available soon"}
            {value && href && (
              <a href={href} className="underline decoration-gold decoration-2 underline-offset-4 hover:text-navy">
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
