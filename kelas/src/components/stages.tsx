"use client";
import dynamic from "next/dynamic";

/** Loaded in the browser only: they read unsaved answers from this device and use its clock and microphone. */
const loading = () => <p className="shell py-16 font-semibold">Memuat soal…</p>;
export const ListeningStage = dynamic(() => import("./listening").then((m) => m.Listening), { ssr: false, loading });
export const ReadingStage = dynamic(() => import("./reading").then((m) => m.Reading), { ssr: false, loading });
export const WritingStage = dynamic(() => import("./writing").then((m) => m.Writing), { ssr: false, loading });
export const SpeakingStage = dynamic(() => import("./speaking").then((m) => m.Speaking), { ssr: false, loading });
