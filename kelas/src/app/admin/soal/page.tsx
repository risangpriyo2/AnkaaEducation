import type { Metadata } from "next";
import { AudioUpload, UploadTestForm } from "@/components/admin-forms";
import { AdminShell } from "@/components/admin-shell";
import { currentTestInfo, getListeningInfo, testFor } from "@/lib/attempts";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/date";
import { questionsOf, sectionNames } from "@/lib/test-format";

export const metadata: Metadata = { title: "Soal" };
export const dynamic = "force-dynamic";

export default async function TestAdminPage() {
  await requireAdmin();
  const [info, current] = await Promise.all([currentTestInfo(), testFor()]);
  const parts = current?.test.listening?.parts ?? [];
  const audio = await Promise.all(parts.map((part) => getListeningInfo(part.audio)));
  return (
    <AdminShell>
      <h1 className="text-3xl">Soal</h1>
      {info && current ? (
        <>
          <p className="mt-4"><strong>{current.test.name}</strong>, diunggah {formatDate(info.uploadedAt)}</p>
          {parts.length > 0 && (
            <section className="mt-8">
              <h2 className="text-xl">Audio Listening</h2>
              <p className="mt-2 max-w-[65ch] text-muted">Unggah satu file untuk setiap bagian, paling besar 4 MB. MP3 paling aman untuk semua perangkat.</p>
              <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white px-5">
                {parts.map((part, i) => (
                  <li key={part.audio}><AudioUpload name={part.audio} title={part.title} size={audio[i]?.size ?? null} /></li>
                ))}
              </ul>
            </section>
          )}
          {(["listening", "reading"] as const).filter((section) => questionsOf(current.test, section).length).map((section) => (
          <details key={section} className="mt-4 rounded-2xl border border-line bg-white p-5">
            <summary className="cursor-pointer font-bold">Periksa kunci jawaban {sectionNames[section]}</summary>
            <ol className="mt-4 space-y-3">
              {questionsOf(current.test, section).map((q) => (
                <li key={q.number}><span lang="en">{q.number}. {q.text}</span> <strong className="block text-good" lang="en">{q.answers.join(" / ")}</strong></li>
              ))}
            </ol>
          </details>
          ))}
        </>
      ) : (
        <p className="mt-4 text-muted">Belum ada soal.</p>
      )}
      <section className="mt-8">
        <h2 className="text-xl">{current ? "Ganti soal" : "Unggah soal"}</h2>
        <p className="mt-2 max-w-[65ch] text-muted">Siswa yang sudah mulai tetap mengerjakan soal lama. Siswa lain mendapat soal baru.</p>
        <UploadTestForm />
      </section>
    </AdminShell>
  );
}
