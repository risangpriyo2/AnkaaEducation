import { findProgram, formatRupiah, programGroups } from "@/data/programs";
import type { Lang } from "./i18n";

export type Inquiry = {
  name: string;
  whatsapp: string;
  email: string;
  program: string;
  class: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, "required" | "invalid" | "tooLong">>;

const limits: Record<keyof Inquiry, number> = {
  name: 100,
  whatsapp: 25,
  email: 200,
  program: 60,
  class: 60,
  message: 2000,
};

export const inquiryFields = Object.keys(limits) as (keyof Inquiry)[];

/** Accepts anything and returns trimmed strings, so it is safe on untrusted JSON. */
export function readInquiry(input: unknown): Inquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return Object.fromEntries(
    inquiryFields.map((key) => {
      const value = source[key];
      return [key, typeof value === "string" ? value.trim() : ""];
    }),
  ) as Inquiry;
}

/** Shared by the form and the API route. Email and message are optional. */
export function validateInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  if (inquiry.name.length < 2) errors.name = "required";
  const digits = inquiry.whatsapp.replace(/\D/g, "");
  if (!inquiry.whatsapp) errors.whatsapp = "required";
  else if (!/^\+?[\d\s().-]+$/.test(inquiry.whatsapp) || digits.length < 9 || digits.length > 15)
    errors.whatsapp = "invalid";
  if (inquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inquiry.email)) errors.email = "invalid";
  const program = findProgram(inquiry.program);
  if (!program) errors.program = "required";
  else if (!program.options.some(({ id }) => id === inquiry.class)) errors.class = "required";
  for (const field of inquiryFields) if (inquiry[field].length > limits[field]) errors[field] = "tooLong";
  return errors;
}

/** Program, class and price as people read them. */
export function describeChoice(inquiry: Pick<Inquiry, "program" | "class">, lang: Lang) {
  const program = findProgram(inquiry.program);
  const option = program?.options.find(({ id }) => id === inquiry.class);
  if (!program || !option) return null;
  const group = programGroups.find(({ programs }) => programs.includes(program));
  return { program: `${program.name} (${group?.name})`, class: option.label[lang], price: formatRupiah(option.price) };
}

export function whatsappLink(number: string, inquiry: Inquiry, lang: Lang) {
  const choice = describeChoice(inquiry, lang);
  const id = lang === "id";
  const text = [
    id ? "Halo Ankaa Education, saya ingin mendaftar." : "Hello Ankaa Education, I would like to register.",
    "",
    `${id ? "Nama" : "Name"}: ${inquiry.name}`,
    `WhatsApp: ${inquiry.whatsapp}`,
    inquiry.email && `Email: ${inquiry.email}`,
    choice && `Program: ${choice.program}`,
    choice && `${id ? "Kelas" : "Class"}: ${choice.class}`,
    choice && `${id ? "Harga" : "Price"}: ${choice.price}`,
    inquiry.message && `\n${inquiry.message}`,
  ]
    // Drops skipped optional lines but keeps the blank line after the greeting.
    .filter((line, index) => line || index === 1)
    .join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
