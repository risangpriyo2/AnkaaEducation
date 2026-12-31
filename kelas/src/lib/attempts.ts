import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { createJson, listKeys, readBytes, readJson, remove, writeBytes, writeJson } from "./store";
import { sectionsOf, type Section, type Test } from "./test-format";

export type Attempt = {
  code: string;
  name: string;
  whatsapp: string;
  createdAt: number;
  /** Fixed when the student starts, so a later upload never changes a test in progress. */
  testId?: string;
  progress: Partial<Record<Section, { startedAt: number; finishedAt?: number }>>;
};
export type Answers = Record<string, string>;
export type Grade = { writing: string; speaking: string; notes: string };
export type Recording = { type: string; size: number };
type CurrentTest = { id: string; uploadedAt: number };

// No 0/O, 1/I/L: codes are read from a phone and typed by hand.
const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const codePattern = /^[A-HJKMNP-Z2-9]{8}$/;
export const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "");
export const formatCode = (code: string) => `${code.slice(0, 4)}-${code.slice(4)}`;

/** Late saves are still accepted for this long, for slow connections. */
const graceMs = 20_000;

/* Tests */
export async function saveTest(test: Test) {
  const id = randomUUID();
  await writeJson(`tests/${id}`, test);
  await writeJson("current-test", { id, uploadedAt: Date.now() } satisfies CurrentTest);
}
export const currentTestInfo = () => readJson<CurrentTest>("current-test");
export async function testFor(attempt?: Attempt): Promise<{ id: string; test: Test } | null> {
  const id = attempt?.testId ?? (await currentTestInfo())?.id;
  const test = id ? await readJson<Test>(`tests/${id}`) : null;
  return id && test ? { id, test } : null;
}

/** Listening parts whose recording has not been uploaded yet. */
export async function missingAudio(test: Test) {
  const parts = test.listening?.parts ?? [];
  const uploaded = await Promise.all(parts.map((part) => getListeningInfo(part.audio)));
  return parts.filter((_, i) => !uploaded[i]);
}
export const getListeningInfo = (name: string) => readJson<Recording>(`listening-info/${name}`);
export const getListeningAudio = (name: string) => readBytes(`listening/${name}`);
export async function saveListeningAudio(name: string, type: string, audio: ArrayBuffer) {
  await writeBytes(`listening/${name}`, audio);
  await writeJson(`listening-info/${name}`, { type, size: audio.byteLength } satisfies Recording);
}

/* Attempts */
export async function createAttempt(name: string, whatsapp: string) {
  for (;;) {
    const code = Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join("");
    const attempt: Attempt = { code, name, whatsapp, createdAt: Date.now(), progress: {} };
    if (await createJson(`attempts/${code}`, attempt)) return attempt;
  }
}
export const getAttempt = async (code: string) =>
  codePattern.test(code) ? readJson<Attempt>(`attempts/${code}`) : null;

export async function listAttempts() {
  const all = await Promise.all((await listKeys("attempts/")).map((key) => readJson<Attempt>(key)));
  return all.filter((a) => a !== null).sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteAttempt(code: string) {
  const keys = (await Promise.all([`answers/${code}/`, `audio/${code}/`, `audio-info/${code}/`].map(listKeys))).flat();
  await Promise.all([...keys, `grades/${code}`, `playback/${code}`].map(remove));
  await remove(`attempts/${code}`);
}

/* Progress */
const deadline = (attempt: Attempt, test: Test, section: Section) => {
  const started = attempt.progress[section]?.startedAt;
  return started === undefined || section === "speaking" ? Infinity : started + (test[section]?.minutes ?? 0) * 60_000;
};

/** Sections are taken in order. Time runs on the server, so closing the browser does not stop it. */
export function position(attempt: Attempt, test: Test) {
  const now = Date.now();
  for (const section of sectionsOf(test)) {
    const progress = attempt.progress[section];
    const ends = deadline(attempt, test, section);
    if (progress?.finishedAt || now >= ends) continue;
    return { section, running: Boolean(progress), remainingMs: ends - now };
  }
  return null;
}

export function canSave(attempt: Attempt, test: Test, section: Section) {
  const progress = attempt.progress[section];
  return Boolean(progress && !progress.finishedAt && Date.now() < deadline(attempt, test, section) + graceMs);
}

export async function startSection(attempt: Attempt, section: Section) {
  const current = await testFor(attempt);
  if (!current || (!attempt.testId && (await missingAudio(current.test)).length)) return;
  const at = position(attempt, current.test);
  if (at?.section !== section || at.running) return;
  await writeJson(`attempts/${attempt.code}`, {
    ...attempt,
    testId: current.id,
    progress: { ...attempt.progress, [section]: { startedAt: Date.now() } },
  } satisfies Attempt);
}

export async function finishSection(attempt: Attempt, section: Section) {
  const progress = attempt.progress[section];
  if (!progress || progress.finishedAt) return;
  await writeJson(`attempts/${attempt.code}`, {
    ...attempt,
    progress: { ...attempt.progress, [section]: { ...progress, finishedAt: Date.now() } },
  } satisfies Attempt);
}

/**
 * Each recording plays once. The first press fixes its start time, so reopening the page continues
 * at the point the recording would have reached.
 */
export const getPlayback = async (code: string) => (await readJson<Record<string, number>>(`playback/${code}`)) ?? {};
export async function startPlayback(code: string, part: number) {
  const started = await getPlayback(code);
  if (started[part] === undefined) {
    started[part] = Date.now();
    await writeJson(`playback/${code}`, started);
  }
  return Date.now() - started[part];
}

/* Answers, recordings and grades live under their own keys, so autosave never overwrites progress. */
export const getAnswers = async (code: string, section: Section) =>
  (await readJson<Answers>(`answers/${code}/${section}`)) ?? {};
export const saveAnswers = (code: string, section: Section, answers: Answers) =>
  writeJson(`answers/${code}/${section}`, answers);

export const getRecording = (code: string, task: number) => readJson<Recording>(`audio-info/${code}/${task}`);
export const getAudio = (code: string, task: number) => readBytes(`audio/${code}/${task}`);
export async function saveRecording(code: string, task: number, type: string, audio: ArrayBuffer) {
  await writeBytes(`audio/${code}/${task}`, audio);
  await writeJson(`audio-info/${code}/${task}`, { type, size: audio.byteLength } satisfies Recording);
}

export const getGrade = (code: string) => readJson<Grade>(`grades/${code}`);
export const saveGrade = (code: string, grade: Grade) => writeJson(`grades/${code}`, grade);
