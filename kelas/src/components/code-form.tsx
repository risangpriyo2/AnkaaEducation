"use client";
import { useActionState } from "react";
import { enterCode } from "@/app/tes/actions";

export function CodeForm() {
  const [error, action, pending] = useActionState(enterCode, "");
  return (
    <form action={action} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <label htmlFor="code" className="font-bold">Kode akses</label>
      <input
        id="code"
        name="code"
        required
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        placeholder="ABCD-2345"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "code-error" : undefined}
        className="field mt-2 text-xl font-bold tracking-widest uppercase placeholder:font-medium placeholder:text-slate-500"
      />
      {error && <p id="code-error" role="alert" className="mt-2 font-semibold text-bad">{error}</p>}
      <button className="btn mt-5 w-full" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}</button>
      <p className="mt-5 text-sm text-muted">
        Ankaa menyimpan nama, nomor WhatsApp, jawaban, dan rekaman suaramu untuk menilai tes ini dan menyusun hasilnya.
        Kamu bisa meminta datanya dihapus lewat WhatsApp Ankaa.
      </p>
    </form>
  );
}
