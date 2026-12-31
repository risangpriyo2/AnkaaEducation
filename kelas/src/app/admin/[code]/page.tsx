import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteForm, GradeForm } from "@/components/admin-forms";
import { AdminShell } from "@/components/admin-shell";
import { formatCode, getAnswers, getAttempt, getGrade, getRecording, testFor } from "@/lib/attempts";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/date";
import { countWords, estimateReadingBand, isCorrect, questionsOf } from "@/lib/test-format";

export const metadata: Metadata = { title: "Hasil siswa" };
export const dynamic = "force-dynamic";

export default async function StudentPage({ params }: { params: Promise<{ code: string }> }) {
  await requireAdmin();
  const attempt = await getAttempt((await params).code);
  if (!attempt) notFound();
  const [current, reading, writing, saved] = await Promise.all([
    attempt.testId ? testFor(attempt) : null,
    getAnswers(attempt.code, "reading"),
    getAnswers(attempt.code, "writing"),
    getGrade(attempt.code),
  ]);
  const test = current?.test;
  const questions = test ? questionsOf(test) : [];
  const correct = questions.filter((q) => isCorrect(q, reading[q.number])).length;
  const band = test && estimateReadingBand(correct, questions.length);
  const recordings = await Promise.all((test?.speaking.tasks ?? []).map((_, i) => getRecording(attempt.code, i)));

  return (
    <AdminShell>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl">{attempt.name}</h1>
          <p className="mt-1 text-muted">
            Kode {formatCode(attempt.code)}
            {attempt.whatsapp && `, WhatsApp +${attempt.whatsapp}`}, dibuat {formatDate(attempt.createdAt)}
          </p>
        </div>
        <DeleteForm code={attempt.code} name={attempt.name} />
      </div>

      {!test ? (
        <p className="mt-8">Siswa ini belum mulai tes.</p>
      ) : (
        <div className="mt-8 space-y-12">
          <section>
            <h2 className="text-2xl">Reading</h2>
            {attempt.progress.reading ? (
              <>
                <p className="mt-2 text-lg">
                  <strong>{correct} dari {questions.length} benar</strong>, perkiraan band {band ? band.toFixed(1) : "di bawah 4.0"}
                </p>
                <p className="text-sm text-muted">Perkiraan kasar, karena tes IELTS asli memakai 40 soal.</p>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
                  <table className="w-full min-w-[40rem] text-left">
                    <thead className="border-b border-line text-sm text-muted">
                      <tr>{["Soal", "Jawaban siswa", "Kunci", "Nilai"].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-line align-top">
                      {questions.map((q) => {
                        const right = isCorrect(q, reading[q.number]);
                        return (
                          <tr key={q.number}>
                            <td className="px-4 py-2" lang="en">{q.number}. {q.text}</td>
                            <td className="px-4 py-2" lang="en">{reading[q.number] || <span lang="id" className="text-muted">Kosong</span>}</td>
                            <td className="px-4 py-2" lang="en">{q.answers.join(" / ")}</td>
                            <td className={`px-4 py-2 font-bold ${right ? "text-good" : "text-bad"}`}>{right ? "Benar" : "Salah"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <p className="mt-2 text-muted">Belum dikerjakan.</p>
            )}
          </section>

          <section>
            <h2 className="text-2xl">Writing</h2>
            {test.writing.tasks.map((task, i) => (
              <div key={task.title} className="mt-4 rounded-2xl border border-line bg-white p-5">
                <h3 className="text-lg">{task.title}, {countWords(writing[i] ?? "")} kata</h3>
                <p lang="en" className="mt-1 text-muted">{task.prompt}</p>
                {writing[i] ? <p lang="en" className="mt-4 max-w-[75ch] break-words whitespace-pre-wrap">{writing[i]}</p> : <p className="mt-4">Belum ada jawaban.</p>}
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-2xl">Speaking</h2>
            {test.speaking.tasks.map((task, i) => (
              <div key={task.title} className="mt-4 rounded-2xl border border-line bg-white p-5">
                <h3 lang="en" className="text-lg">{task.title}: {task.prompt}</h3>
                {recordings[i] ? <audio controls preload="none" src={`/api/admin/rekaman/${attempt.code}/${i}`} className="mt-4 w-full" /> : <p className="mt-3">Belum ada rekaman.</p>}
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-2xl">Penilaian tutor</h2>
            <GradeForm code={attempt.code} saved={saved} />
          </section>
        </div>
      )}
    </AdminShell>
  );
}
