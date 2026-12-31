"use client";
import { useEffect, useRef, useState } from "react";
import { play } from "@/app/tes/actions";
import { clock } from "./test-bar";

type State = "ready" | "loading" | "playing" | "ended";

/** A recording that plays once, without pause or rewind. It is fully loaded first, so a weak connection cannot interrupt it. */
export function AudioOnce({
  part,
  title,
  hidden,
  wasStarted,
  busyWith,
  onPlaying,
}: {
  part: number;
  title: string;
  hidden: boolean;
  wasStarted: boolean;
  busyWith: string | null;
  onPlaying: (on: boolean) => void;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const url = useRef("");
  const [state, setState] = useState<State>("ready");
  const [started, setStarted] = useState(wasStarted);
  const [left, setLeft] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => () => void (url.current && URL.revokeObjectURL(url.current)), []);

  const begin = async () => {
    const player = audio.current!;
    setError("");
    setState("loading");
    onPlaying(true);
    try {
      if (!url.current) {
        const response = await fetch(`/api/listening/${part}`);
        if (!response.ok) throw new Error(String(response.status));
        url.current = URL.createObjectURL(await response.blob());
        player.src = url.current;
        await new Promise((resolve, reject) => {
          player.onloadedmetadata = resolve;
          player.onerror = reject;
          player.load();
        });
      }
      const elapsed = await play(part);
      if (elapsed === null) throw new Error("closed");
      setStarted(true);
      if (elapsed / 1000 >= player.duration) {
        setState("ended");
        onPlaying(false);
        return;
      }
      // Under two seconds is only the delay of this first request.
      player.currentTime = elapsed < 2000 ? 0 : elapsed / 1000;
      await player.play();
      setState("playing");
    } catch {
      setState("ready");
      onPlaying(false);
      setError("Audio belum bisa diputar. Cek internetmu, lalu tekan lagi.");
    }
  };

  return (
    <div hidden={hidden}>
      <audio
        ref={audio}
        onTimeUpdate={(e) => setLeft(Math.ceil(e.currentTarget.duration - e.currentTarget.currentTime))}
        // Headset buttons can pause a recording; it then continues at once.
        onPause={(e) => void (!e.currentTarget.ended && e.currentTarget.play().catch(() => setState("ready")))}
        onEnded={() => {
          setState("ended");
          onPlaying(false);
        }}
      />
      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1">
        {state === "playing" ? (
          <p className="font-bold tabular-nums">Audio {title} sedang diputar, sisa {clock(left)}</p>
        ) : state === "ended" ? (
          <p className="font-bold">Audio {title} sudah selesai.</p>
        ) : busyWith ? (
          <p>Audio {title} bisa diputar setelah audio {busyWith} selesai.</p>
        ) : (
          <>
            <button className="btn" disabled={state === "loading"} onClick={begin}>
              {state === "loading" ? "Memuat audio…" : started ? `Lanjutkan audio ${title}` : `Putar audio ${title}`}
            </button>
            <p className="text-sm text-muted">{started ? "Audio berlanjut sesuai waktu sejak pertama diputar." : "Hanya bisa diputar sekali, tanpa jeda."}</p>
          </>
        )}
      </div>
      {error && <p role="alert" className="font-semibold text-bad">{error}</p>}
    </div>
  );
}
