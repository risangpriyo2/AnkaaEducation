"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { finish } from "@/app/tes/actions";
import { audioTypes, maxAudioBytes } from "@/lib/audio";
import type { SpeakingTask } from "@/lib/test-format";
import { clock } from "./test-bar";

export function Speaking({ tasks, sent }: { tasks: SpeakingTask[]; sent: boolean[] }) {
  const router = useRouter();
  const [done, setDone] = useState(sent);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Only one task may use the microphone at a time.
  const [active, setActive] = useState<number | null>(null);
  const complete = done.every(Boolean);

  return (
    <div className="shell max-w-3xl py-10 sm:py-14">
      <h1 className="text-3xl sm:text-4xl">Speaking</h1>
      <p className="mt-3 text-muted">Rekam, dengarkan kembali, lalu kirim. Kamu bisa merekam ulang sebelum menekan Selesaikan tes.</p>
      {tasks.map((task, i) => (
        <Recorder
          key={task.title}
          task={task}
          index={i}
          sent={done[i]}
          blocked={active !== null && active !== i}
          onActive={(on) => setActive(on ? i : null)}
          onSent={() => setDone((d) => d.map((v, n) => v || n === i))}
        />
      ))}
      <div className="mt-10 border-t border-line pt-6">
        <button
          className="btn"
          disabled={!complete || busy || active !== null}
          onClick={async () => {
            setBusy(true);
            setError("");
            try {
              await finish("speaking");
              router.refresh();
            } catch {
              setError("Belum terkirim. Cek internetmu, lalu tekan lagi.");
              setBusy(false);
            }
          }}
        >
          {busy ? "Mengirim…" : "Selesaikan tes"}
        </button>
        {!complete && <p className="mt-2 text-muted">Tombol ini aktif setelah semua rekaman terkirim.</p>}
        {error && <p role="alert" className="mt-2 font-semibold text-bad">{error}</p>}
      </div>
    </div>
  );
}

type Phase = "idle" | "preparing" | "recording" | "review" | "sending";

function Recorder({
  task,
  index,
  sent,
  blocked,
  onActive,
  onSent,
}: {
  task: SpeakingTask;
  index: number;
  sent: boolean;
  blocked: boolean;
  onActive: (on: boolean) => void;
  onSent: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);
  const [clip, setClip] = useState<{ blob: Blob; url: string } | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const release = () => {
    clearInterval(timer.current);
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
  };
  useEffect(() => release, []);
  useEffect(() => () => void (clip && URL.revokeObjectURL(clip.url)), [clip]);

  const countdown = (from: number, end: () => void) => {
    clearInterval(timer.current);
    const endsAt = Date.now() + from * 1000;
    setSeconds(from);
    timer.current = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSeconds(left);
      if (!left) {
        clearInterval(timer.current);
        end();
      }
    }, 250);
  };

  const record = () => {
    const chunks: Blob[] = [];
    const media = new MediaRecorder(stream.current!, { audioBitsPerSecond: 32_000 });
    recorder.current = media;
    media.ondataavailable = (e) => void (e.data.size && chunks.push(e.data));
    media.onstop = () => {
      release();
      const blob = new Blob(chunks, { type: media.mimeType.split(";")[0] || "audio/webm" });
      setClip({ blob, url: URL.createObjectURL(blob) });
      setPhase("review");
      onActive(false);
    };
    media.start(1000);
    setPhase("recording");
    countdown(task.maxSeconds, stop);
  };
  const stop = () => void (recorder.current?.state === "recording" && recorder.current.stop());

  const begin = async () => {
    setError("");
    onActive(true);
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      if (task.prepSeconds) {
        setPhase("preparing");
        countdown(task.prepSeconds, record);
      } else record();
    } catch {
      release();
      onActive(false);
      setPhase("idle");
      setError("Mikrofon tidak bisa dipakai. Izinkan mikrofon di pengaturan browser, atau unggah rekaman dari HP.");
    }
  };

  const send = async (blob: Blob, from: Phase) => {
    setError("");
    const type = blob.type.split(";")[0];
    if (!audioTypes.includes(type)) return setError("Format file ini belum didukung. Pakai MP3, M4A, WAV, OGG, atau WebM.");
    if (blob.size > maxAudioBytes) return setError("Rekaman ini lebih dari 4 MB. Rekam langsung di halaman ini, atau pakai file MP3 atau M4A.");
    setPhase("sending");
    try {
      const response = await fetch(`/api/rekaman?task=${index}`, { method: "PUT", headers: { "Content-Type": type }, body: blob });
      if (!response.ok) throw new Error(String(response.status));
      setClip(null);
      setPhase("idle");
      onSent();
    } catch {
      setPhase(from);
      setError("Rekaman belum terkirim. Cek internetmu, lalu coba lagi.");
    }
  };

  return (
    <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-7">
      <div lang="en">
        <h2 className="text-xl">{task.title}</h2>
        <p className="mt-2 text-lg font-semibold">{task.prompt}</p>
        <ol className="mt-3 list-decimal space-y-1 pl-6">{task.points.map((p) => <li key={p}>{p}</li>)}</ol>
      </div>
      <p className="mt-4 text-sm text-muted">
        {task.prepSeconds > 0 && `Persiapan ${clock(task.prepSeconds)} menit, lalu rekaman dimulai otomatis. `}
        Rekaman paling lama {clock(task.maxSeconds)} menit.
      </p>
      {sent && phase === "idle" && <p role="status" className="mt-4 font-bold text-good">Rekaman sudah terkirim.</p>}

      {phase === "idle" && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className={sent ? "btn-quiet" : "btn"} disabled={blocked} onClick={begin}>
            {sent ? "Rekam ulang" : task.prepSeconds ? "Mulai persiapan" : "Mulai rekam"}
          </button>
          <label className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4 has-focus-visible:outline-2">
            Unggah file rekaman
            <input
              type="file"
              accept="audio/*,.m4a"
              className="sr-only"
              disabled={blocked}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void send(file, "idle");
              }}
            />
          </label>
        </div>
      )}
      {phase === "preparing" && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <p className="text-lg font-bold tabular-nums">Persiapan {clock(seconds)}</p>
          <button className="btn" onClick={record}>Mulai bicara sekarang</button>
        </div>
      )}
      {phase === "recording" && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <p className="flex items-center gap-2 text-lg font-bold text-bad tabular-nums">
            <span aria-hidden="true" className="size-3 rounded-full bg-bad motion-safe:animate-pulse" />
            Merekam, sisa {clock(seconds)}
          </p>
          <button className="btn" onClick={stop}>Berhenti</button>
        </div>
      )}
      {(phase === "review" || phase === "sending") && (
        <div className="mt-4">
          {clip && <audio controls src={clip.url} className="w-full" />}
          <div className="mt-3 flex flex-wrap gap-3">
            <button className="btn" disabled={phase === "sending"} onClick={() => clip && send(clip.blob, "review")}>
              {phase === "sending" ? "Mengirim…" : "Kirim rekaman"}
            </button>
            {phase === "review" && <button className="btn-quiet" disabled={blocked} onClick={begin}>Rekam ulang</button>}
          </div>
        </div>
      )}
      {error && <p role="alert" className="mt-3 font-semibold text-bad">{error}</p>}
    </section>
  );
}
