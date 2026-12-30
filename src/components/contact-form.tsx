"use client";

import { CircleAlert, CircleCheck, MessageCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { findProgram, formatRupiah, programGroups } from "@/data/programs";
import type { Lang } from "@/lib/i18n";
import {
  inquiryFields,
  readInquiry,
  validateInquiry,
  whatsappLink,
  type Inquiry,
  type InquiryErrors,
} from "@/lib/inquiry";
import { buttonClass } from "./ui";

const copy = {
  id: {
    program: "Program",
    choose: "Pilih program",
    class: "Jenis kelas",
    classHint: "Pilih program dulu untuk melihat jenis kelas dan harganya.",
    name: "Nama lengkap",
    whatsapp: "Nomor WhatsApp",
    email: "Email (opsional)",
    message: "Pesan (opsional)",
    messageHint: "Misalnya target band, jadwal yang cocok, atau pertanyaanmu.",
    sessions: "sesi",
    total: "Harga program",
    noPrice: "Pilih program dan jenis kelas",
    send: "Kirim Pendaftaran",
    sending: "Mengirim…",
    viaWhatsapp: "Lanjut ke WhatsApp",
    whatsappNote: "WhatsApp akan terbuka dengan pesan yang sudah terisi. Kamu tinggal mengirimnya.",
    closedNote: "Pendaftaran online belum dibuka. Silakan kembali lagi nanti.",
    errors: {
      name: { required: "Isi nama lengkapmu." },
      whatsapp: {
        required: "Isi nomor WhatsApp-mu.",
        invalid: "Nomor belum benar. Contoh: 0812 3456 7890.",
      },
      email: { invalid: "Email belum benar. Contoh: nama@email.com." },
      program: { required: "Pilih salah satu program." },
      class: { required: "Pilih salah satu jenis kelas." },
      tooLong: "Terlalu panjang. Persingkat isian ini.",
    },
    status: {
      sent: ["Pendaftaranmu sudah terkirim.", "Terima kasih. Kami akan menghubungimu lewat WhatsApp."],
      whatsapp: ["Pesanmu siap di WhatsApp.", "Pesan belum terkirim. Tekan kirim di WhatsApp untuk mendaftar."],
      failed: ["Pendaftaranmu belum terkirim.", "Ada gangguan di sistem kami. Isianmu masih tersimpan di formulir, jadi kamu bisa coba lagi."],
      unavailable: ["Pendaftaranmu belum terkirim.", "Pendaftaran online belum dibuka. Isianmu masih ada di formulir ini."],
    },
    reopen: "WhatsApp tidak terbuka? Buka di sini",
    instead: "Kirim lewat WhatsApp saja",
  },
  en: {
    program: "Program",
    choose: "Choose a program",
    class: "Class type",
    classHint: "Choose a program first to see class types and prices.",
    name: "Full name",
    whatsapp: "WhatsApp number",
    email: "Email (optional)",
    message: "Message (optional)",
    messageHint: "For example your target band, preferred schedule, or a question.",
    sessions: "sessions",
    total: "Program price",
    noPrice: "Choose a program and class type",
    send: "Send Registration",
    sending: "Sending…",
    viaWhatsapp: "Continue in WhatsApp",
    whatsappNote: "WhatsApp opens with your message ready. You send it from there.",
    closedNote: "Online registration is not open yet. Please check back soon.",
    errors: {
      name: { required: "Enter your full name." },
      whatsapp: {
        required: "Enter your WhatsApp number.",
        invalid: "This number is not valid. Example: 0812 3456 7890.",
      },
      email: { invalid: "This email is not valid. Example: name@email.com." },
      program: { required: "Choose a program." },
      class: { required: "Choose a class type." },
      tooLong: "This is too long. Please shorten it.",
    },
    status: {
      sent: ["Your registration has been sent.", "Thank you. We will contact you on WhatsApp."],
      whatsapp: ["Your message is ready in WhatsApp.", "It has not been sent yet. Press send in WhatsApp to register."],
      failed: ["Your registration was not sent.", "Something went wrong on our side. Your answers are still in the form, so you can try again."],
      unavailable: ["Your registration was not sent.", "Online registration is not open yet. Your answers are still in this form."],
    },
    reopen: "WhatsApp did not open? Open it here",
    instead: "Send it with WhatsApp instead",
  },
};

type FormProps = { lang: Lang; hasService: boolean; whatsapp?: string };
type StatusKind = "idle" | "sending" | "sent" | "whatsapp" | "failed" | "unavailable";
type Status = { kind: StatusKind; link?: string };

const fieldClass =
  "mt-1.5 block w-full rounded-control border border-navy/40 bg-white px-3.5 py-2.5 text-base text-navy aria-invalid:border-2 aria-invalid:border-navy";

/** Reads ?program=<slug>&class=<id>, so every price on the site can link to its own registration. */
export function PrefilledContactForm(props: FormProps) {
  const params = useSearchParams();
  return (
    <ContactForm
      key={params.toString()}
      {...props}
      program={findProgram(params.get("program"))?.slug}
      option={params.get("class") ?? undefined}
    />
  );
}

export function ContactForm({
  lang,
  hasService,
  whatsapp,
  program: initialProgram = "",
  option: initialOption = "",
}: FormProps & { program?: string; option?: string }) {
  const t = copy[lang];
  const viaWhatsapp = !hasService && Boolean(whatsapp);
  const [slug, setSlug] = useState(initialProgram);
  const [optionId, setOptionId] = useState(initialOption);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const program = findProgram(slug);
  // A single option needs no choice, and an option from another program does not carry over.
  const selected =
    program?.options.find(({ id }) => id === optionId) ??
    (program?.options.length === 1 ? program.options[0] : undefined);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const inquiry = readInquiry(Object.fromEntries(new FormData(form)));
    const found = validateInquiry(inquiry);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      form.querySelector<HTMLElement>(inquirySelector(found))?.focus();
      return;
    }

    const link = whatsapp && whatsappLink(whatsapp, inquiry, lang);
    if (hasService) {
      setStatus({ kind: "sending" });
      const delivered = await send(inquiry);
      setStatus(delivered ? { kind: "sent" } : { kind: "failed", link });
      if (delivered) form.reset();
    } else if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus({ kind: "whatsapp", link });
    } else {
      setStatus({ kind: "unavailable" });
    }
  }

  const clearError = (field: keyof Inquiry) => {
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };
  const errorText = (field: keyof Inquiry) => {
    const code = errors[field];
    if (!code) return undefined;
    const messages: Record<string, string | Record<string, string>> = t.errors;
    const message = messages[field];
    return typeof message === "object" && message[code] ? message[code] : t.errors.tooLong;
  };
  const control = (field: keyof Inquiry) => ({
    id: field,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: fieldClass,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      <Field id="program" label={t.program} error={errorText("program")} wide>
        <select
          {...control("program")}
          required
          value={slug}
          onChange={(event) => {
            setSlug(event.target.value);
            clearError("program");
          }}
        >
          <option value="" disabled>{t.choose}</option>
          {programGroups.map((group) => (
            <optgroup key={group.id} label={group.name}>
              {group.programs.map(({ slug: value, name, sessions }) => (
                <option key={value} value={value}>
                  {name}{sessions ? ` (${sessions} ${t.sessions})` : ""}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      <fieldset
        className="sm:col-span-2"
        aria-describedby={errors.class ? "class-error" : undefined}
      >
        <legend className="font-bold">{t.class}</legend>
        {program ? (
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
            {program.options.map(({ id, label, price }) => (
              <label
                key={id}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-control border border-navy/25 px-3.5 py-2 transition-colors hover:border-navy has-checked:border-navy has-checked:bg-cream has-checked:ring-1 has-checked:ring-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy"
              >
                <input
                  type="radio"
                  name="class"
                  value={id}
                  checked={selected?.id === id}
                  onChange={() => {
                    setOptionId(id);
                    clearError("class");
                  }}
                  className="size-4 shrink-0 accent-navy outline-none"
                />
                <span className="flex flex-1 flex-wrap justify-between gap-x-3">
                  <span className="font-medium">{label[lang]}</span>
                  <span className="font-bold">{formatRupiah(price)}</span>
                </span>
              </label>
            ))}
          </div>
        ) : (
          <p className="mt-1 text-muted">{t.classHint}</p>
        )}
        <FieldError id="class" error={errorText("class")} />
      </fieldset>

      <Field id="name" label={t.name} error={errorText("name")}>
        <input {...control("name")} required type="text" autoComplete="name" onChange={() => clearError("name")} />
      </Field>
      <Field id="whatsapp" label={t.whatsapp} error={errorText("whatsapp")}>
        <input {...control("whatsapp")} required type="tel" autoComplete="tel" onChange={() => clearError("whatsapp")} />
      </Field>
      <Field id="email" label={t.email} error={errorText("email")} wide>
        <input {...control("email")} type="email" autoComplete="email" onChange={() => clearError("email")} />
      </Field>
      <Field id="message" label={t.message} hint={t.messageHint} error={errorText("message")} wide>
        <textarea {...control("message")} rows={3} onChange={() => clearError("message")} />
      </Field>

      <div className="sm:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-control bg-sand p-4">
          <p aria-live="polite">
            <span className="block text-[0.9375rem] text-muted">{t.total}</span>
            {selected ? (
              <span className="text-2xl leading-tight font-extrabold tracking-tight">
                {formatRupiah(selected.price)}
              </span>
            ) : (
              <span className="font-semibold">{t.noPrice}</span>
            )}
          </p>
          <button
            type="submit"
            disabled={status.kind === "sending"}
            className={buttonClass("navy", "w-full cursor-pointer disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
          >
            {status.kind === "sending" ? t.sending : viaWhatsapp ? t.viaWhatsapp : t.send}
          </button>
        </div>
        {!hasService && (
          <p className="mt-2.5 text-[0.9375rem] text-muted">{viaWhatsapp ? t.whatsappNote : t.closedNote}</p>
        )}
        <div role="status" className="empty:hidden">
          <StatusMessage lang={lang} status={status} />
        </div>
      </div>
    </form>
  );
}

/** Matches the invalid control that comes first on the page. */
const inquirySelector = (errors: InquiryErrors) =>
  inquiryFields.filter((field) => errors[field]).map((field) => `[name="${field}"]`).join(",");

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

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex gap-2 text-[0.9375rem] font-semibold">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      {error}
    </p>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="font-bold">{label}</label>
      {hint && <p className="text-[0.9375rem] text-muted">{hint}</p>}
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

const statusIcons = {
  sent: CircleCheck,
  whatsapp: MessageCircle,
  failed: CircleAlert,
  unavailable: CircleAlert,
};

function StatusMessage({ lang, status }: { lang: Lang; status: Status }) {
  if (status.kind === "idle" || status.kind === "sending") return null;
  const t = copy[lang];
  const Icon = statusIcons[status.kind];
  const [title, text] = t.status[status.kind];
  return (
    <div className="mt-4 grid grid-cols-[1.5rem_1fr] gap-x-3 rounded-control border border-gold bg-cream p-4">
      <Icon aria-hidden="true" className="size-6" />
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-0.5 text-muted">{text}</p>
        {status.link && (
          <a
            href={status.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-bold underline decoration-gold decoration-2 underline-offset-4"
          >
            {status.kind === "whatsapp" ? t.reopen : t.instead}
          </a>
        )}
      </div>
    </div>
  );
}
