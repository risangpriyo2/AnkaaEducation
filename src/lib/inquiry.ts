import { programNames } from "@/data/programs";

export type Inquiry = {
  name: string;
  email: string;
  whatsapp: string;
  program: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const limits: Record<keyof Inquiry, number> = {
  name: 100,
  email: 200,
  whatsapp: 25,
  program: 50,
  message: 2000,
};

export const inquiryFields = Object.keys(limits) as (keyof Inquiry)[];

/** Accepts anything and returns trimmed strings, so it is safe on untrusted JSON. */
export function readInquiry(input: unknown): Inquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (key: keyof Inquiry) => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    whatsapp: read("whatsapp"),
    program: read("program"),
    message: read("message"),
  };
}

/** Shared by the form and the API route. */
export function validateInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  if (inquiry.name.length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inquiry.email))
    errors.email = "Enter a valid email address, such as name@example.com.";
  const digits = inquiry.whatsapp.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(inquiry.whatsapp) || digits.length < 9 || digits.length > 15)
    errors.whatsapp = "Enter a valid WhatsApp number, such as 0812 3456 7890.";
  if (!programNames.includes(inquiry.program)) errors.program = "Choose a program.";
  if (inquiry.message.length < 10) errors.message = "Write a message of at least 10 characters.";
  for (const field of inquiryFields) {
    if (inquiry[field].length > limits[field])
      errors[field] = `Keep this under ${limits[field]} characters.`;
  }
  return errors;
}

export function whatsappLink(number: string, inquiry: Inquiry) {
  const text = [
    "Hello Ankaa Education, I would like to make an inquiry.",
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `WhatsApp: ${inquiry.whatsapp}`,
    `Program: ${inquiry.program}`,
    "",
    inquiry.message,
  ].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
