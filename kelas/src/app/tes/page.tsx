import type { Metadata } from "next";
import { CodeForm } from "@/components/code-form";
import { Shell } from "@/components/shell";
import { SoundCheck } from "@/components/sound-check";
import { ListeningStage, ReadingStage, SpeakingStage, WritingStage } from "@/components/stages";
import { getAnswers, getPlayback, getRecording, missingAudio, position, testFor } from "@/lib/attempts";
import { currentAttempt } from "@/lib/auth";
import { questionsOf, sectionNames, sectionsOf, withoutAnswers, type Section, type Test } from "@/lib/test-format";
import { leave, start } from "./actions";

export const metadata: Metadata = { title: "Tes Diagnostik IELTS" };
export const dynamic = "force-dynamic";

const rules = (section: Section, test: Test): string[] =>
  ({
    listening: [
      `${test.listening?.parts.length} bagian, ${questionsOf(test, "listening").length} soal, ${test.listening?.minutes} menit.`,
      "Setiap audio hanya bisa diputar sekali, tanpa jeda. Baca soalnya dulu, lalu jawab sambil mendengarkan.",
      "Pakai earphone kalau ada. Perhatikan ejaan dan batas jumlah kata.",
    ],
    reading: [
      `${test.reading.passages.length} teks, ${questionsOf(test, "reading").length} soal, ${test.reading.minutes} menit.`,
      "Kamu bebas berpindah teks dan mengubah jawaban sampai waktu habis.",
      "Jawaban salah tidak mengurangi nilai, jadi isi semuanya.",
    ],
    writing: [
      `${test.writing.tasks.length} tugas, ${test.writing.minutes} menit.`,
      ...test.writing.tasks.map((t) => `${t.title}: minimal ${t.minWords} kata, sekitar ${t.suggestedMinutes} menit.`),
      "Tulis dengan kemampuanmu sendiri, tanpa penerjemah atau AI, supaya hasilnya menggambarkan levelmu.",
    ],
    speaking: [
      `${test.speaking.tasks.length} rekaman suara dalam bahasa Inggris.`,
      "Cari tempat yang tenang dan izinkan browser memakai mikrofon.",
      "Jawab dengan spontan. Jangan membaca jawaban yang sudah disiapkan.",
    ],
  })[section];

export default async function TestPage() {
  const attempt = await currentAttempt();
  if (!attempt) {
    return (
      <Shell>
        <div className="shell grid gap-10 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-3xl sm:text-4xl">Tes Diagnostik IELTS</h1>
            <p className="mt-4 max-w-[46ch] text-lg text-muted">
              Masukkan kode akses dari Ankaa. Waktu baru berjalan setelah kamu menekan tombol mulai di setiap bagian.
            </p>
          </div>
          <CodeForm />
        </div>
      </Shell>
    );
  }

  const current = await testFor(attempt);
  if (!current || (!attempt.testId && (await missingAudio(current.test)).length)) {
    return (
      <Shell name={attempt.name}>
        <div className="shell py-16">
          <h1 className="text-3xl">Soal belum tersedia</h1>
          <p className="mt-3 text-muted">Hubungi Ankaa lewat WhatsApp. Kode aksesmu tetap berlaku.</p>
        </div>
      </Shell>
    );
  }

  const { test } = current;
  const at = position(attempt, test);
  if (!at) {
    return (
      <Shell name={attempt.name}>
        <div className="shell max-w-3xl py-16">
          <h1 className="text-3xl sm:text-4xl">Tes selesai. Terima kasih, {attempt.name}!</h1>
          <p className="mt-4 text-lg text-muted">
            Jawabanmu sudah tersimpan. Tutor akan memeriksa Writing dan Speaking, lalu Ankaa mengirim hasilnya lewat WhatsApp.
          </p>
          <form action={leave} className="mt-8">
            <button className="btn-quiet">Keluar</button>
          </form>
        </div>
      </Shell>
    );
  }

  const { section } = at;
  if (!at.running) {
    return (
      <Shell name={attempt.name}>
        <div className="shell max-w-3xl py-12 sm:py-16">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 font-bold" aria-label="Urutan tes">
            {sectionsOf(test).map((s, i, all) => {
              const now = all.indexOf(section);
              return (
                <li key={s} aria-current={s === section ? "step" : undefined} className={s === section ? "underline decoration-gold decoration-3 underline-offset-8" : "text-muted"}>
                  {sectionNames[s]}
                  {i < now && " (selesai)"}
                </li>
              );
            })}
          </ol>
          <h1 className="mt-8 text-3xl sm:text-4xl">{sectionNames[section]}</h1>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-lg">
            {rules(section, test).map((rule) => <li key={rule}>{rule}</li>)}
          </ul>
          {section === "listening" && <SoundCheck />}
          {section !== "speaking" && (
            <p className="mt-5 text-muted">
              Setelah dimulai, waktu terus berjalan walaupun halaman ditutup. Kalau internet putus, buka lagi halaman ini dan lanjutkan.
            </p>
          )}
          <form action={start} className="mt-8">
            <input type="hidden" name="section" value={section} />
            <button className="btn">Mulai {sectionNames[section]}</button>
          </form>
        </div>
      </Shell>
    );
  }

  const key = `${attempt.code}-${section}`;
  if (section === "speaking") {
    const tasks = test.speaking.tasks;
    const sent = await Promise.all(tasks.map(async (_, i) => Boolean(await getRecording(attempt.code, i))));
    return (
      <Shell name={attempt.name}>
        <SpeakingStage key={key} tasks={tasks} sent={sent} />
      </Shell>
    );
  }
  const props = { storageKey: key, saved: await getAnswers(attempt.code, section), remainingMs: at.remainingMs };
  if (section === "listening") {
    const started = Object.keys(await getPlayback(attempt.code)).map(Number);
    return <ListeningStage key={key} parts={withoutAnswers(test.listening!.parts)} started={started} {...props} />;
  }
  return section === "reading" ? (
    <ReadingStage key={key} passages={withoutAnswers(test.reading.passages)} {...props} />
  ) : (
    <WritingStage key={key} tasks={test.writing.tasks} {...props} />
  );
}
