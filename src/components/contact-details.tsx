import { AtSign, Mail, MessageCircle, Music2 } from "lucide-react";
import { contact, socialLinks } from "@/data/site";

const [instagram, tiktok] = socialLinks;

const channels = [
  { label: "WhatsApp", icon: MessageCircle, value: contact.whatsappLabel, href: `https://wa.me/${contact.whatsapp}` },
  { label: "Email", icon: Mail, value: contact.email, href: `mailto:${contact.email}` },
  { label: "Instagram", icon: AtSign, value: `@${contact.instagram}`, href: instagram },
  { label: "TikTok", icon: Music2, value: `@${contact.tiktok}`, href: tiktok },
];

/** Compact: footer list on navy. Full: list with icons for the registration page. */
export function ContactDetails({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <dl className="mt-2">
        {channels.map(({ label, value, href }) => (
          <div key={label} className="grid grid-cols-[5.5rem_1fr] py-1.5 text-mist">
            <dt>{label}</dt>
            <dd className="min-w-0 break-words">
              <a href={href} className="font-semibold text-white underline-offset-4 hover:underline">
                {value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    );

  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-[auto_1fr]">
      {channels.map(({ label, icon: Icon, value, href }) => (
        <div key={label} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
          <dt className="contents">
            <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-6 text-bronze" />
            <span className="font-bold">{label}</span>
          </dt>
          <dd className="col-start-2 min-w-0 break-words text-muted">
            <a href={href} className="underline decoration-gold decoration-2 underline-offset-4 hover:text-bronze">
              {value}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}
