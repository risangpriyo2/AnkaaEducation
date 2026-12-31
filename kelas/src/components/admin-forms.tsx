"use client";
import { useRouter } from "next/navigation";
import { useActionState, useRef, useState } from "react";
import { addStudent, grade, removeStudent, signIn, uploadTest } from "@/app/admin/actions";
import type { Grade } from "@/lib/attempts";
import { audioTypes, maxAudioBytes } from "@/lib/audio";

const Failure = ({ children }: { children: string }) =>
  children ? <p role="alert" className="mt-2 font-semibold text-bad">{children}</p> : null;

export function SignInForm() {
  const [error, action, pending] = useActionState(signIn, "");
  return (
    <form action={action} className="mt-6 max-w-sm">
      <label htmlFor="password" className="font-bold">Kata sandi</label>
      <input id="password" name="password" type="password" required autoComplete="current-password" className="field mt-2" />
      <Failure>{error}</Failure>
      <button className="btn mt-4" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}</button>
    </form>
  );
}

export function AddStudentForm() {
  const [error, action, pending] = useActionState(addStudent, "");
  return (
    <form action={action} className="mt-4">
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor="name" className="font-semibold">Nama siswa</label>
          <input id="name" name="name" required maxLength={80} autoComplete="off" className="field mt-1" />
        </div>
        <div>
          <label htmlFor="whatsapp" className="font-semibold">WhatsApp (boleh kosong)</label>
          <input id="whatsapp" name="whatsapp" type="tel" maxLength={30} autoComplete="off" placeholder="0812…" className="field mt-1" />
        </div>
        <button className="btn" disabled={pending}>{pending ? "Membuat…" : "Buat kode"}</button>
      </div>
      <Failure>{error}</Failure>
    </form>
  );
}

export function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Salin pesan");
  return (
    <button
      className="min-h-11 font-semibold underline underline-offset-4"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setLabel("Tersalin");
        } catch {
          setLabel("Gagal menyalin");
        }
        setTimeout(() => setLabel("Salin pesan"), 2000);
      }}
    >
      {label}
    </button>
  );
}

const bandOptions = Array.from({ length: 19 }, (_, i) => String(9 - i / 2));

export function GradeForm({ code, saved }: { code: string; saved: Grade | null }) {
  const [result, action, pending] = useActionState(grade, null);
  return (
    // The key shows the stored values again after saving.
    <form key={JSON.stringify(saved)} action={action} className="mt-4">
      <input type="hidden" name="code" value={code} />
      <div className="grid gap-4 sm:grid-cols-2">
        {(["writing", "speaking"] as const).map((section) => (
          <div key={section}>
            <label htmlFor={section} className="font-semibold">Band {section === "writing" ? "Writing" : "Speaking"}</label>
            <select id={section} name={section} defaultValue={saved?.[section] ?? ""} className="field mt-1">
              <option value="">Belum dinilai</option>
              {bandOptions.map((b) => <option key={b} value={b}>{Number(b).toFixed(1)}</option>)}
            </select>
          </div>
        ))}
      </div>
      <label htmlFor="notes" className="mt-4 block font-semibold">Catatan tutor</label>
      <textarea id="notes" name="notes" rows={5} maxLength={5000} defaultValue={saved?.notes ?? ""} className="field mt-1" />
      <button className="btn mt-4" disabled={pending}>{pending ? "Menyimpan…" : "Simpan penilaian"}</button>
      {result && <p role="status" className={`mt-2 font-semibold ${result.ok ? "text-good" : "text-bad"}`}>{result.message}</p>}
    </form>
  );
}

export function DeleteForm({ code, name }: { code: string; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="btn-quiet text-bad" onClick={() => dialog.current?.showModal()}>Hapus data siswa</button>
      <dialog ref={dialog} aria-labelledby="delete-title" className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl p-6 text-navy backdrop:bg-navy/60">
        <h2 id="delete-title" className="text-xl">Hapus data {name}?</h2>
        <p className="mt-3">Jawaban, rekaman, dan penilaiannya hilang permanen. Kode aksesnya juga tidak berlaku lagi.</p>
        <form action={removeStudent} className="mt-6 flex flex-wrap justify-end gap-3">
          <input type="hidden" name="code" value={code} />
          <button type="button" className="btn-quiet" onClick={() => dialog.current?.close()}>Batal</button>
          <button className="btn bg-bad!">Hapus permanen</button>
        </form>
      </dialog>
    </>
  );
}

export function UploadTestForm() {
  const [result, action, pending] = useActionState(uploadTest, null);
  return (
    <form action={action} className="mt-4">
      <label htmlFor="file" className="font-semibold">File soal (.json)</label>
      <input id="file" name="file" type="file" accept=".json,application/json" required className="field mt-1 max-w-lg" />
      <button className="btn mt-4" disabled={pending}>{pending ? "Memeriksa…" : "Unggah dan aktifkan"}</button>
      {result && <p role="status" className={`mt-3 font-semibold ${result.ok ? "text-good" : "text-bad"}`}>{result.message}</p>}
    </form>
  );
}

export function AudioUpload({ name, title, size }: { name: string; title: string; size: number | null }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  // Makes the player load the new file after a replacement.
  const [version, setVersion] = useState(0);

  const send = async (file: File) => {
    setError("");
    const type = file.type.split(";")[0];
    if (!audioTypes.includes(type)) return setError("Format ini belum didukung. Pakai MP3 atau M4A.");
    if (file.size > maxAudioBytes) return setError("File ini lebih dari 4 MB. Kecilkan dulu, misalnya MP3 mono 64 kbps.");
    setState("sending");
    try {
      const response = await fetch(`/api/admin/listening/${name}`, { method: "PUT", headers: { "Content-Type": type }, body: file });
      if (!response.ok) throw new Error(String(response.status));
      setState("sent");
      setVersion((v) => v + 1);
      router.refresh();
    } catch {
      setState("idle");
      setError("Audio belum terunggah. Cek internetmu, lalu coba lagi.");
    }
  };

  return (
    <div className="py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p>
          <strong>{title}</strong>{" "}
          <span role="status" className={size ? "text-good" : "font-semibold text-bad"}>
            {state === "sending" ? "Mengunggah…" : size ? `Sudah ada, ${(size / 1_000_000).toFixed(1)} MB` : "Belum ada audio"}
          </span>
        </p>
        <label className="btn-quiet cursor-pointer has-focus-visible:outline-2">
          {size ? "Ganti audio" : "Pilih audio"} <span className="sr-only">{title}</span>
          <input
            type="file"
            accept="audio/*,.mp3,.m4a"
            className="sr-only"
            disabled={state === "sending"}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void send(file);
            }}
          />
        </label>
      </div>
      {size && <audio key={version} controls preload="none" src={`/api/admin/listening/${name}?v=${version}`} className="mt-3 w-full" />}
      <Failure>{error}</Failure>
    </div>
  );
}
