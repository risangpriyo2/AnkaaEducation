import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { AddStudentForm, CopyButton, SignInForm } from "@/components/admin-forms";
import { AdminShell } from "@/components/admin-shell";
import { Shell } from "@/components/shell";
import { currentTestInfo, formatCode, listAttempts, missingAudio, position, testFor, type Attempt } from "@/lib/attempts";
import { adminReady, isAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/date";
import { sectionNames } from "@/lib/test-format";

export const metadata: Metadata = { title: "Admin" };
export const dynamic = "force-dynamic";

async function statusOf(attempt: Attempt) {
  if (!attempt.testId) return "Belum mulai";
  const current = await testFor(attempt);
  const at = current && position(attempt, current.test);
  if (!at) return "Selesai";
  return at.running ? `Mengerjakan ${sectionNames[at.section]}` : `Lanjut ke ${sectionNames[at.section]}`;
}

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return (
      <Shell>
        <div className="shell py-16">
          <h1 className="text-3xl">Masuk admin</h1>
          {adminReady() ? <SignInForm /> : <p className="mt-4 max-w-[60ch]">Kata sandi admin belum dipasang. Isi <code>ADMIN_PASSWORD</code> dengan minimal 12 karakter di pengaturan hosting, lalu deploy ulang.</p>}
        </div>
      </Shell>
    );
  }

  const [attempts, test, from] = await Promise.all([listAttempts(), currentTestInfo(), headers()]);
  const current = test && (await testFor());
  const missing = current ? await missingAudio(current.test) : [];
  const host = from.get("x-forwarded-host") ?? from.get("host") ?? "";
  const link = `${host.startsWith("localhost") ? "http" : "https"}://${host}/tes`;
  const rows = await Promise.all(attempts.map(async (a) => ({ ...a, status: await statusOf(a) })));

  return (
    <AdminShell>
      <h1 className="text-3xl">Siswa tes diagnostik</h1>
      {!test && (
        <p className="mt-4 rounded-lg bg-sand p-4 font-semibold">
          Soal belum diunggah, jadi siswa belum bisa mulai. <Link href="/admin/soal" className="underline">Unggah soal</Link>
        </p>
      )}
      {missing.length > 0 && (
        <p className="mt-4 rounded-lg bg-sand p-4 font-semibold">
          Audio {missing.map((part) => part.title).join(", ")} belum diunggah, jadi siswa baru belum bisa mulai. <Link href="/admin/soal" className="underline">Unggah audio</Link>
        </p>
      )}
      <section className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="text-xl">Buat kode akses</h2>
        <AddStudentForm />
      </section>
      {rows.length === 0 ? (
        <p className="mt-10 text-muted">Belum ada siswa. Kode pertama yang kamu buat akan muncul di sini.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[46rem] text-left">
            <thead className="border-b border-line text-sm text-muted">
              <tr>{["Nama", "Kode", "Status", "Dibuat", "Kirim kode"].map((h) => <th key={h} scope="col" className="px-5 py-3">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((a) => {
                const message = `Halo ${a.name}, ini kode akses Tes Diagnostik IELTS Ankaa Education: ${formatCode(a.code)}\n\nBuka ${link} lalu masukkan kodenya. Siapkan waktu sekitar 3 jam, tempat yang tenang, earphone, dan mikrofon untuk Speaking.`;
                return (
                  <tr key={a.code}>
                    <th scope="row" className="px-5 py-2">
                      <Link href={`/admin/${a.code}`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{a.name}</Link>
                    </th>
                    <td className="px-5 font-semibold whitespace-nowrap tabular-nums">{formatCode(a.code)}</td>
                    <td className="px-5">{a.status}</td>
                    <td className="px-5 whitespace-nowrap">{formatDate(a.createdAt)}</td>
                    <td className="px-5">
                      <div className="flex items-center gap-5 whitespace-nowrap">
                        <CopyButton text={message} />
                        {a.whatsapp && (
                          <a href={`https://wa.me/${a.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">WhatsApp</a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}
