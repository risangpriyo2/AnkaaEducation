"use server";
import { revalidatePath } from "next/cache";
import { canSave, finishSection, getAttempt, normalizeCode, startPlayback, startSection, testFor } from "@/lib/attempts";
import { closeSession, currentAttempt, openStudentSession } from "@/lib/auth";
import { sections, type Section } from "@/lib/test-format";

const isSection = (value: unknown): value is Section => sections.includes(value as Section);

export async function enterCode(_: string, form: FormData): Promise<string> {
  const attempt = await getAttempt(normalizeCode(String(form.get("code") ?? "")));
  if (!attempt) return "Kode ini tidak ditemukan. Cek lagi kode yang dikirim Ankaa lewat WhatsApp.";
  await openStudentSession(attempt.code);
  revalidatePath("/tes");
  return "";
}

export async function start(form: FormData) {
  const attempt = await currentAttempt();
  const section = form.get("section");
  if (attempt && isSection(section)) await startSection(attempt, section);
  revalidatePath("/tes");
}

export async function finish(section: Section) {
  const attempt = await currentAttempt();
  if (attempt && isSection(section)) await finishSection(attempt, section);
  revalidatePath("/tes");
}

/** Milliseconds since this recording was first started, or null when Listening is closed. */
export async function play(part: number): Promise<number | null> {
  const attempt = await currentAttempt();
  const test = attempt && (await testFor(attempt))?.test;
  if (!attempt || !test?.listening?.parts[part] || !canSave(attempt, test, "listening")) return null;
  return startPlayback(attempt.code, part);
}

export async function leave() {
  await closeSession("student");
  revalidatePath("/tes");
}
