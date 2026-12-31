"use client";
import { useRef, useState, type ReactNode } from "react";
import type { SaveStatus } from "./use-timed-answers";

const statusText: Record<SaveStatus, string> = {
  saved: "Jawaban tersimpan",
  saving: "Menyimpan…",
  offline: "Belum tersimpan. Cek internetmu, kami coba lagi otomatis.",
};
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function TestBar({
  title,
  secondsLeft,
  status,
  finishing,
  warning,
  submit,
  children,
}: {
  title: string;
  secondsLeft: number;
  status: SaveStatus;
  finishing: boolean;
  warning: string;
  submit: () => Promise<boolean>;
  children?: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const low = secondsLeft <= 300;
  return (
    <header className="sticky top-0 z-10 shrink-0 bg-navy text-white [&_:focus-visible]:outline-gold">
      <div className="flex min-h-16 flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 lg:px-6">
        <h1 className="text-lg">{title}</h1>
        <p role="timer" className={`rounded-md px-2.5 py-0.5 text-lg font-bold tabular-nums ${low ? "bg-gold text-navy" : ""}`}>
          <span className="sr-only">Sisa waktu </span>
          {clock(secondsLeft)}
        </p>
        <button className="btn ml-auto bg-gold! text-navy! sm:order-last sm:ml-0" disabled={finishing} onClick={() => dialog.current?.showModal()}>
          Selesai
        </button>
        <p role="status" className={`w-full text-sm sm:ml-auto sm:w-auto ${status === "offline" ? "font-bold text-gold" : "text-slate-200"}`}>
          {statusText[status]}
        </p>
      </div>
      {children}
      <p className="sr-only" role="status">{low && secondsLeft > 0 ? "Sisa waktu kurang dari lima menit" : ""}</p>
      <dialog ref={dialog} aria-labelledby="finish-title" className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl bg-white p-6 text-navy backdrop:bg-navy/60">
        <h2 id="finish-title" className="text-xl">Selesaikan {title}?</h2>
        <p className="mt-3">{warning} Setelah ini, jawabanmu tidak bisa diubah lagi.</p>
        {failed && (
          <p role="alert" className="mt-3 font-semibold text-bad">Jawaban belum terkirim. Cek internetmu, lalu tekan lagi.</p>
        )}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button className="btn-quiet" onClick={() => dialog.current?.close()}>Kembali</button>
          <button
            className="btn"
            disabled={finishing}
            onClick={async () => {
              setFailed(false);
              setFailed(!(await submit()));
            }}
          >
            {finishing ? "Mengirim…" : "Ya, selesai"}
          </button>
        </div>
      </dialog>
    </header>
  );
}
