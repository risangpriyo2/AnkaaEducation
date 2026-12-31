"use client";
import { useState } from "react";
import { countWords, type WritingTask } from "@/lib/test-format";
import { Chart } from "./chart";
import { TestBar } from "./test-bar";
import { useTimedAnswers, type TimedProps } from "./use-timed-answers";

export function Writing({ tasks, ...timed }: { tasks: WritingTask[] } & TimedProps) {
  const { answers, setAnswer, ...bar } = useTimedAnswers("writing", timed);
  const [index, setIndex] = useState(0);
  const task = tasks[index];
  const words = tasks.map((_, i) => countWords(answers[i] ?? ""));
  const short = tasks.flatMap((t, i) => (words[i] < t.minWords ? [`${t.title} baru ${words[i]} dari minimal ${t.minWords} kata.`] : []));

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <TestBar title="Writing" warning={short.join(" ") || "Kedua tugas sudah memenuhi jumlah kata."} {...bar} />
      <div role="group" aria-label="Pilih tugas" className="flex border-b border-line bg-white px-2 lg:px-6">
        {tasks.map((t, i) => (
          <button key={t.title} aria-pressed={i === index} onClick={() => setIndex(i)} className={`min-h-12 px-4 font-bold ${i === index ? "shadow-[inset_0_-3px_0_var(--color-gold)]" : "text-muted"}`}>
            {t.title}
          </button>
        ))}
      </div>
      <main className="grow lg:grid lg:min-h-0 lg:grid-cols-2">
        <section lang="en" tabIndex={0} aria-label="Soal" className="bg-white px-4 py-6 lg:overflow-y-auto lg:border-r lg:border-line lg:px-10 lg:py-8">
          <p className="text-muted">
            You should spend about {task.suggestedMinutes} minutes on this task. Write at least {task.minWords} words.
          </p>
          <h2 className="mt-4 text-xl leading-snug">{task.prompt}</h2>
          <p className="mt-3">{task.instruction}</p>
          {task.chart && <Chart chart={task.chart} />}
        </section>
        <section aria-label="Jawaban" className="flex flex-col px-4 py-6 lg:px-10 lg:py-8">
          <label htmlFor="essay" className="font-bold">Jawaban {task.title}</label>
          <textarea
            key={index}
            id="essay"
            lang="en"
            value={answers[index] ?? ""}
            onChange={(e) => setAnswer(String(index), e.target.value)}
            maxLength={30_000}
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            aria-describedby="words"
            className="field mt-2 min-h-[24rem] grow resize-none p-4 text-[1.0625rem] leading-relaxed"
          />
          <p id="words" className="mt-2 font-semibold tabular-nums">{words[index]} kata <span className="font-normal text-muted">(minimal {task.minWords})</span></p>
        </section>
      </main>
    </div>
  );
}
