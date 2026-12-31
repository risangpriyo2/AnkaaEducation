import "server-only";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { getStore } from "@netlify/blobs";

/** Netlify Blobs when hosted there; plain files in development or when ANKAA_DATA_DIR is set. */
const dataDir = process.env.ANKAA_DATA_DIR ?? (process.env.NODE_ENV === "development" ? ".data" : undefined);
/**
 * Next.js hands out a split copy of each response. The Blobs client waits for the unread body to be cancelled,
 * which never finishes on such a copy, so a missing key would hang. Reading the body first avoids that.
 */
const readFully: typeof fetch = async (input, init) => {
  const response = await fetch(input, { ...init, cache: "no-store" });
  const body = await response.arrayBuffer();
  return new Response(body.byteLength ? body : null, { status: response.status, headers: response.headers });
};
const blobs = () => getStore({ name: "kelas", consistency: "strong", fetch: readFully });
const file = (key: string) => join(/* turbopackIgnore: true */ dataDir!, key);

const missing = (error: unknown) => (error as NodeJS.ErrnoException).code === "ENOENT";

export async function readBytes(key: string): Promise<ArrayBuffer | null> {
  if (!dataDir) return blobs().get(key, { type: "arrayBuffer" });
  try {
    return new Uint8Array(await readFile(file(key))).buffer;
  } catch (error) {
    if (missing(error)) return null;
    throw error;
  }
}

export async function writeBytes(key: string, value: ArrayBuffer) {
  if (!dataDir) {
    await blobs().set(key, value);
    return;
  }
  await mkdir(dirname(file(key)), { recursive: true });
  await writeFile(file(key), new Uint8Array(value));
}

export async function readJson<T>(key: string): Promise<T | null> {
  const bytes = await readBytes(key);
  return bytes && (JSON.parse(new TextDecoder().decode(bytes)) as T);
}

export const writeJson = (key: string, value: unknown) =>
  writeBytes(key, new TextEncoder().encode(JSON.stringify(value)).buffer as ArrayBuffer);

/** Returns false when the key already exists. */
export async function createJson(key: string, value: unknown): Promise<boolean> {
  if (!dataDir) return (await blobs().set(key, JSON.stringify(value), { onlyIfNew: true })).modified;
  await mkdir(dirname(file(key)), { recursive: true });
  try {
    await writeFile(file(key), JSON.stringify(value), { flag: "wx" });
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw error;
  }
}

/** Keys directly inside a folder, for example "attempts/". */
export async function listKeys(prefix: string): Promise<string[]> {
  if (!dataDir) return (await blobs().list({ prefix })).blobs.map((blob) => blob.key);
  try {
    return (await readdir(file(prefix))).map((name) => prefix + name);
  } catch (error) {
    if (missing(error)) return [];
    throw error;
  }
}

export async function remove(key: string) {
  if (!dataDir) await blobs().delete(key);
  else await rm(file(key), { force: true });
}
