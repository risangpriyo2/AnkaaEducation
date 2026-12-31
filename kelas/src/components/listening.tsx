"use client";
import { useRef, useState } from "react";
import type { OpenListeningPart } from "@/lib/test-format";
import { AudioOnce } from "./audio-once";
import { NumberNav, QuestionGroups, focusQuestion, isFilled } from "./questions";
import { TestBar } from "./test-bar";
import { useTimedAnswers, type TimedProps } from "./use-timed-answers";

export function Listening({ parts, started, ...timed }: { parts: OpenListeningPart[]; started: number[] } & TimedProps) {
  const { answers, setAnswer, ...bar } = useTimedAnswers("listening", timed);
  // Reopen the part whose recording was started last.
  const [index, setIndex] = useState(() => Math.max(0, ...started));
  const [playing, setPlaying] = useState<number | null>(null);
  const pane = useRef<HTMLElement>(null);
  const numbers = parts.map((p) => p.groups.flatMap((g) => g.questions.map((q) => q.number)));
  const empty = numbers.flat().filter((n) => !isFilled(answers, n)).length;

  const openPart = (part: number) => {
    setIndex(part);
    pane.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <TestBar title="Listening" warning={empty ? `Masih ada ${empty} soal kosong.` : "Semua soal sudah diisi."} {...bar}>
        <div className="border-b border-line bg-white px-4 py-2 text-navy [&_:focus-visible]:outline-royal lg:px-6">
          {parts.map((part, i) => (
            <AudioOnce
              key={part.audio}
              part={i}
              title={part.title}
              hidden={i !== index}
              wasStarted={started.includes(i)}
              busyWith={playing !== null && playing !== i ? parts[playing].title : null}
              onPlaying={(on) => setPlaying((now) => (on ? i : now === i ? null : now))}
            />
          ))}
        </div>
      </TestBar>
      <main ref={pane} className="grow lg:min-h-0 lg:overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 py-6 lg:py-8">
          <h2 className="mb-6 text-2xl">{parts[index].title}</h2>
          <QuestionGroups groups={parts[index].groups} answers={answers} setAnswer={setAnswer} />
          {index < parts.length - 1 && <button className="btn-quiet" onClick={() => openPart(index + 1)}>Lanjut ke {parts[index + 1].title}</button>}
        </div>
      </main>
      <NumberNav
        label="Part"
        parts={numbers}
        current={index}
        answers={answers}
        openPart={openPart}
        openQuestion={(part, number) => {
          setIndex(part);
          focusQuestion(number);
        }}
      />
    </div>
  );
}
