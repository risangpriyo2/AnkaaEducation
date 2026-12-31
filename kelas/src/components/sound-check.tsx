"use client";
import { useState } from "react";

export function SoundCheck() {
  const [played, setPlayed] = useState(false);
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        className="btn-quiet"
        onClick={() => {
          const context = new AudioContext();
          [523, 659, 784].forEach((frequency, i) => {
            const tone = context.createOscillator();
            const volume = context.createGain();
            const from = context.currentTime + i * 0.3;
            tone.frequency.value = frequency;
            volume.gain.setValueAtTime(0.15, from);
            volume.gain.exponentialRampToValueAtTime(0.001, from + 0.28);
            tone.connect(volume).connect(context.destination);
            tone.start(from);
            tone.stop(from + 0.3);
          });
          setTimeout(() => void context.close(), 1500);
          setPlayed(true);
        }}
      >
        Tes suara
      </button>
      <p role="status">{played ? "Terdengar tiga nada? Kalau tidak, periksa volume atau earphone-mu." : "Pastikan suara terdengar jelas sebelum mulai."}</p>
    </div>
  );
}
