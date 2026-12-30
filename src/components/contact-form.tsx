"use client";

import { CircleAlert, CircleCheck, MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { ielts, inquiryServices, lpdp, programNames } from "@/data/programs";
import {
  inquiryFields,
  readInquiry,
  validateInquiry,
  whatsappLink,
  type Inquiry,
  type InquiryErrors,
} from "@/lib/inquiry";
import { buttonClass } from "./ui";

type Channels = { hasService: boolean; whatsapp?: string };
type Status =
  | { kind: "idle" | "sending" | "sent" | "unavailable" }
  | { kind: "whatsapp" | "failed"; link?: string };

const fieldClass =
  "mt-2 block w-full rounded-md border border-slate bg-white px-4 py-3 text-base text-navy aria-invalid:border-2 aria-invalid:border-navy";

/** Reads ?program=ielts|lpdp or ?service=<slug> and fills in the form to match. */
export function PrefilledContactForm(channels: Channels) {
  const params = useSearchParams();
  const service = inquiryServices.find(({ slug }) => slug === params.get("service"));
  const program =
    service?.program ?? { ielts: ielts.name, lpdp: lpdp.name }[params.get("program") ?? ""] ?? "";
  return (
    <ContactForm
      key={params.toString()}
      {...channels}
      program={program}
      message={service ? `I would like to know more about ${service.name}.` : ""}
    />
  );
}

export function ContactForm({
  hasService,
  whatsapp,
  program = "",
  message = "",
}: Channels & { program?: string; message?: string }) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const viaWhatsapp = !hasService && Boolean(whatsapp);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const inquiry = readInquiry(Object.fromEntries(new FormData(form)));
    const found = validateInquiry(inquiry);
    setErrors(found);
    const firstInvalid = inquiryFields.find((field) => found[field]);
    if (firstInvalid) {
      setStatus({ kind: "idle" });
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const link = whatsapp && whatsappLink(whatsapp, inquiry);
    if (hasService) {
      setStatus({ kind: "sending" });
      const delivered = await send(inquiry);
      if (delivered) form.reset();
      setStatus(delivered ? { kind: "sent" } : { kind: "failed", link });
    } else if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus({ kind: "whatsapp", link });
    } else {
      setStatus({ kind: "unavailable" });
    }
  }

  const clearError = (field: keyof Inquiry) => () => {
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };
  const control = (field: keyof Inquiry) => ({
    id: field,
    name: field,
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: clearError(field),
    className: fieldClass,
  });

  return (
    <form onSubmit={submit} noValidate className="mt-7 grid gap-6 sm:grid-cols-2">
      <Field id="name" label="Full Name" error={errors.name} wide>
        <input {...control("name")} type="text" autoComplete="name" />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" />
      </Field>
      <Field id="whatsapp" label="WhatsApp Number" error={errors.whatsapp}>
        <input {...control("whatsapp")} type="tel" autoComplete="tel" />
      </Field>
      <Field id="program" label="Program Interest" error={errors.program} wide>
        <select {...control("program")} defaultValue={program}>
          <option value="" disabled>Choose a program</option>
          {programNames.map((name) => <option key={name}>{name}</option>)}
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message} wide>
        <textarea {...control("message")} rows={5} defaultValue={message} />
      </Field>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className={buttonClass("navy", "w-full cursor-pointer disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
        >
          {status.kind === "sending" ? "Sending…" : viaWhatsapp ? "Continue in WhatsApp" : "Send Inquiry"}
        </button>
        {!hasService && (
          <p className="mt-3 text-[0.9375rem] text-navy/80">
            {viaWhatsapp
              ? "This opens WhatsApp with your message ready. You send it from there."
              : "Online inquiries are not open yet. Please check back soon."}
          </p>
        )}
        <div role="status" className="empty:hidden">
          <StatusMessage status={status} />
        </div>
      </div>
    </form>
  );
}

async function send(inquiry: Inquiry) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function Field({
  id,
  label,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="font-semibold">{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex gap-2 text-[0.9375rem] font-medium">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function StatusMessage({ status }: { status: Status }) {
  if (status.kind === "idle" || status.kind === "sending") return null;
  const content = {
    sent: {
      icon: CircleCheck,
      title: "Your inquiry has been sent.",
      text: "Thank you. We will reply using the contact details you gave us.",
    },
    whatsapp: {
      icon: MessageCircle,
      title: "Your message is ready in WhatsApp.",
      text: "It has not been sent yet. Press send in WhatsApp to deliver it.",
    },
    failed: {
      icon: CircleAlert,
      title: "Your inquiry was not sent.",
      text: "Something went wrong on our side. Your message is still in the form, so you can try again.",
    },
    unavailable: {
      icon: CircleAlert,
      title: "Your inquiry was not sent.",
      text: "Online inquiries are not open yet. Your message is still in the form, so you can copy it.",
    },
  }[status.kind];
  const link = "link" in status ? status.link : undefined;
  return (
    <div className="mt-6 grid grid-cols-[1.5rem_1fr] gap-x-3 rounded-md border-l-4 border-gold bg-ivory p-5">
      <content.icon aria-hidden="true" className="size-6" />
      <div>
        <p className="font-semibold">{content.title}</p>
        <p className="mt-1 text-navy/85">{content.text}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-semibold underline decoration-gold decoration-2 underline-offset-4"
          >
            {status.kind === "whatsapp" ? "WhatsApp did not open? Open it here" : "Send it with WhatsApp instead"}
          </a>
        )}
      </div>
    </div>
  );
}
