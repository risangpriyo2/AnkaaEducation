import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAttempt } from "./attempts";
import { createJson, readJson, remove, writeJson } from "./store";

const hours = 12;
export const adminPassword = () => process.env.ADMIN_PASSWORD ?? "";
export const adminReady = () => adminPassword().length >= 12;

/** Made once and kept in the database, so the host only needs one setting: the admin password. */
async function secret() {
  const existing = await readJson<string>("session-secret");
  if (existing) return existing;
  await createJson("session-secret", randomBytes(32).toString("hex"));
  return (await readJson<string>("session-secret"))!;
}

const same = (a: string, b: string) => {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
};

type Role = "admin" | "student";
async function sign(role: Role, value: string, expires: string) {
  // Changing the password signs every admin out.
  const bound = role === "admin" ? adminPassword() : "";
  return createHmac("sha256", await secret()).update(JSON.stringify([role, value, expires, bound])).digest("hex");
}

async function openSession(role: Role, value: string) {
  const expires = String(Date.now() + hours * 3_600_000);
  (await cookies()).set(`ankaa-${role}`, `${value}.${expires}.${await sign(role, value, expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: hours * 3600,
    path: "/",
  });
}

async function readSession(role: Role) {
  const [value, expires, signature] = (await cookies()).get(`ankaa-${role}`)?.value.split(".") ?? [];
  if (!value || !expires || !signature || Number(expires) < Date.now()) return null;
  return same(signature, await sign(role, value, expires)) ? value : null;
}

export const closeSession = async (role: Role) => void (await cookies()).delete(`ankaa-${role}`);

/* Student */
export const openStudentSession = (code: string) => openSession("student", code);
export async function currentAttempt() {
  const code = await readSession("student");
  return code ? getAttempt(code) : null;
}

/* Admin */
export const isAdmin = async () => adminReady() && (await readSession("admin")) !== null;
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

/** Ten wrong passwords from one address lock that address for 15 minutes. */
export async function signInAdmin(password: string): Promise<"ok" | "wrong" | "locked"> {
  const from = await headers();
  const address = from.get("x-nf-client-connection-ip") ?? "local";
  const key = `sign-in/${createHash("sha256").update(address).digest("hex")}`;
  const saved = await readJson<{ count: number; until: number }>(key);
  const tries = saved && saved.until > Date.now() ? saved : { count: 0, until: Date.now() + 15 * 60_000 };
  if (tries.count >= 10) return "locked";
  if (!same(password, adminPassword())) {
    await writeJson(key, { ...tries, count: tries.count + 1 });
    return "wrong";
  }
  if (saved) await remove(key);
  await openSession("admin", "admin");
  return "ok";
}
