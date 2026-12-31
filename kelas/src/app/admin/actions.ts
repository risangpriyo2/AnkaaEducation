"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAttempt, deleteAttempt, getAttempt, saveGrade, saveTest } from "@/lib/attempts";
import { closeSession, requireAdmin, signInAdmin } from "@/lib/auth";
import { parseTest } from "@/lib/test-format";

const value = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);

export async function signIn(_: string, form: FormData): Promise<string> {
  const result = await signInAdmin(String(form.get("password") ?? ""));
  if (result === "locked") return "Terlalu banyak percobaan. Coba lagi dalam 15 menit.";
  if (result === "wrong") return "Kata sandi salah.";
  redirect("/admin");
}

export async function signOut() {
  await closeSession("admin");
  redirect("/admin");
}

export async function addStudent(_: string, form: FormData): Promise<string> {
  await requireAdmin();
  const name = value(form, "name", 80);
  if (!name) return "Isi nama siswa dulu.";
  const digits = value(form, "whatsapp", 30).replace(/\D/g, "");
  await createAttempt(name, digits.replace(/^0/, "62"));
  revalidatePath("/admin");
  return "";
}

export type FormResult = { ok: boolean; message: string } | null;

export async function grade(_: FormResult, form: FormData): Promise<FormResult> {
  await requireAdmin();
  const code = value(form, "code", 8);
  if (!(await getAttempt(code))) return { ok: false, message: "Data siswa ini sudah tidak ada." };
  const band = (key: string) => (/^([0-8](\.5)?|9)$/.test(value(form, key, 3)) ? value(form, key, 3) : "");
  await saveGrade(code, { writing: band("writing"), speaking: band("speaking"), notes: value(form, "notes", 5000) });
  revalidatePath(`/admin/${code}`);
  return { ok: true, message: "Penilaian tersimpan." };
}

export async function removeStudent(form: FormData) {
  await requireAdmin();
  const attempt = await getAttempt(value(form, "code", 8));
  if (attempt) await deleteAttempt(attempt.code);
  redirect("/admin");
}

export async function uploadTest(_: FormResult, form: FormData): Promise<FormResult> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return { ok: false, message: "Pilih file soal dulu." };
  try {
    await saveTest(parseTest(await file.text()));
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "File tidak bisa dibaca." };
  }
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Soal baru sudah aktif." };
}
