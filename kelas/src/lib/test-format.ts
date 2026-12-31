/** Shape of the uploaded question file, its checks and its marking. No server imports: used on both sides. */
export type Question = {
  number: number;
  text: string;
  /** Present for multiple choice; absent for a short written answer. */
  options?: string[];
  /** Every accepted answer. For multiple choice, the exact option text. */
  answers: string[];
};
export type QuestionGroup = { title: string; instruction: string; questions: Question[] };
export type Passage = {
  title: string;
  suggestedMinutes?: number;
  paragraphs: { label?: string; text: string }[];
  groups: QuestionGroup[];
};
export type LineChart = { title: string; unit: string; categories: string[]; series: { name: string; values: number[] }[] };
export type WritingTask = { title: string; prompt: string; instruction: string; suggestedMinutes: number; minWords: number; chart?: LineChart };
export type SpeakingTask = { title: string; prompt: string; points: string[]; prepSeconds: number; maxSeconds: number };
export type Test = {
  name: string;
  reading: { minutes: number; passages: Passage[] };
  writing: { minutes: number; tasks: WritingTask[] };
  speaking: { tasks: SpeakingTask[] };
};

export const sections = ["reading", "writing", "speaking"] as const;
export type Section = (typeof sections)[number];
export const sectionNames: Record<Section, string> = { reading: "Reading", writing: "Writing", speaking: "Speaking" };

/** Question as sent to the student's browser. */
export type OpenQuestion = Omit<Question, "answers">;
export type OpenPassage = Omit<Passage, "groups"> & {
  groups: (Omit<QuestionGroup, "questions"> & { questions: OpenQuestion[] })[];
};

export const withoutAnswers = (passages: Passage[]): OpenPassage[] =>
  passages.map((passage) => ({
    ...passage,
    groups: passage.groups.map((group) => ({
      ...group,
      questions: group.questions.map(({ number, text, options }) => ({ number, text, options })),
    })),
  }));

export const questionsOf = (test: Test) => test.reading.passages.flatMap((p) => p.groups.flatMap((g) => g.questions));

const tidy = (value: string) => value.normalize("NFKC").replace(/[’‘]/g, "'").trim().replace(/\s+/g, " ").toLowerCase();
export const isCorrect = (question: Question, answer = "") => question.answers.some((a) => tidy(a) === tidy(answer));

/** Approximate IELTS Academic Reading conversion, from a score out of 40. */
const bands: [number, number][] = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4],
];
export function estimateReadingBand(correct: number, total: number): number | null {
  const outOf40 = Math.round((correct / total) * 40);
  return bands.find(([minimum]) => outOf40 >= minimum)?.[1] ?? null;
}

export const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** Checks an uploaded file. Throws an Error with a message for the admin. */
export function parseTest(json: string): Test {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error("File ini bukan JSON yang valid.");
  }
  type Loose = Record<string, unknown>;
  const fail = (where: string, need: string): never => {
    throw new Error(`${where}: ${need}.`);
  };
  const object = (v: unknown, where: string): Loose =>
    v && typeof v === "object" && !Array.isArray(v) ? (v as Loose) : fail(where, "bagian ini tidak ada atau formatnya salah");
  const list = (v: unknown, where: string): unknown[] => (Array.isArray(v) && v.length ? v : fail(where, "isinya kosong"));
  const text = (v: unknown, where: string): string => (typeof v === "string" && v.trim() ? v : fail(where, "teksnya kosong"));
  const positive = (v: unknown, where: string): number =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : fail(where, "harus angka lebih dari 0");

  const test = object(data, "File");
  text(test.name, "name");

  const reading = object(test.reading, "reading");
  positive(reading.minutes, "reading.minutes");
  const seen = new Set<number>();
  list(reading.passages, "reading.passages").forEach((p, i) => {
    const where = `Reading teks ${i + 1}`;
    const passage = object(p, where);
    text(passage.title, `${where}, title`);
    list(passage.paragraphs, `${where}, paragraphs`).forEach((x) => text(object(x, where).text, `${where}, paragraf`));
    list(passage.groups, `${where}, groups`).forEach((g) => {
      const group = object(g, where);
      text(group.title, `${where}, judul kelompok soal`);
      text(group.instruction, `${where}, petunjuk soal`);
      list(group.questions, `${where}, questions`).forEach((q) => {
        const question = object(q, where);
        const number = positive(question.number, `${where}, nomor soal`);
        if (seen.has(number)) fail(`Soal nomor ${number}`, "nomor ini dipakai dua kali");
        seen.add(number);
        text(question.text, `Soal nomor ${number}`);
        const answers = list(question.answers, `Soal nomor ${number}, kunci`).map((a) => text(a, `Soal nomor ${number}, kunci`));
        if (question.options !== undefined) {
          const options = list(question.options, `Soal nomor ${number}, pilihan`).map((o) => text(o, `Soal nomor ${number}, pilihan`));
          if (!answers.every((a) => options.includes(a))) fail(`Soal nomor ${number}`, "kunci tidak sama dengan salah satu pilihan");
        }
      });
    });
  });

  const writing = object(test.writing, "writing");
  positive(writing.minutes, "writing.minutes");
  list(writing.tasks, "writing.tasks").forEach((t, i) => {
    const where = `Writing Task ${i + 1}`;
    const task = object(t, where);
    for (const key of ["title", "prompt", "instruction"]) text(task[key], `${where}, ${key}`);
    positive(task.minWords, `${where}, minWords`);
    positive(task.suggestedMinutes, `${where}, suggestedMinutes`);
    if (task.chart !== undefined) {
      const chart = object(task.chart, `${where}, chart`);
      text(chart.title, `${where}, judul grafik`);
      if (typeof chart.unit !== "string") fail(`${where}, unit grafik`, "harus teks");
      const size = list(chart.categories, `${where}, categories`).length;
      if (size < 2) fail(`${where}, grafik`, "butuh minimal dua titik");
      const series = list(chart.series, `${where}, series`);
      if (series.length > 4) fail(`${where}, grafik`, "paling banyak empat garis");
      series.forEach((s) => {
        const one = object(s, `${where}, grafik`);
        text(one.name, `${where}, nama garis`);
        const values = list(one.values, `${where}, nilai grafik`);
        if (values.length !== size || !values.every((n) => typeof n === "number" && n >= 0))
          fail(`${where}, garis ${one.name}`, "jumlah atau isi nilainya tidak cocok");
      });
    }
  });

  list(object(test.speaking, "speaking").tasks, "speaking.tasks").forEach((t, i) => {
    const where = `Speaking Task ${i + 1}`;
    const task = object(t, where);
    text(task.title, `${where}, title`);
    text(task.prompt, `${where}, prompt`);
    list(task.points, `${where}, points`).forEach((p) => text(p, `${where}, points`));
    if (typeof task.prepSeconds !== "number" || task.prepSeconds < 0) fail(`${where}, prepSeconds`, "harus angka 0 atau lebih");
    if (positive(task.maxSeconds, `${where}, maxSeconds`) > 300) fail(`${where}, maxSeconds`, "paling lama 300 detik");
  });
  return data as Test;
}
