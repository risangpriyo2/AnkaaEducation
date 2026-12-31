"use client";
import { useRef, useState } from "react";
import type { OpenPassage } from "@/lib/test-format";
import { NumberNav, QuestionGroups, focusQuestion, isFilled } from "./questions";
import { TestBar } from "./test-bar";
import { useTimedAnswers, type TimedProps } from "./use-timed-answers";

export function Reading({ passages, ...timed }: { passages: OpenPassage[] } & TimedProps) {
  const { answers, setAnswer, ...bar } = useTimedAnswers("reading", timed);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<"text" | "questions">("text");
  const textPane = useRef<HTMLElement>(null);
  const questionPane = useRef<HTMLElement>(null);

  const passage = passages[index];
  const numbers = passages.map((p) => p.groups.flatMap((g) => g.questions.map((q) => q.number)));
  const empty = numbers.flat().filter((n) => !isFilled(answers, n)).length;

  const openPassage = (next: number) => {
    setIndex(next);
    setView("text");
    textPane.current?.scrollTo(0, 0);
    questionPane.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  };
  const openQuestion = (part: number, number: number) => {
    setIndex(part);
    setView("questions");
    focusQuestion(number);
  };

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <TestBar title="Reading" warning={empty ? `Masih ada ${empty} soal kosong.` : "Semua soal sudah diisi."} {...bar}>
        <div role="group" aria-label="Tampilan" className="flex border-b border-line bg-white text-navy lg:hidden">
          {(["text", "questions"] as const).map((v) => (
            <button key={v} aria-pressed={view === v} onClick={() => setView(v)} className={`min-h-11 flex-1 font-bold ${view === v ? "shadow-[inset_0_-3px_0_var(--color-gold)]" : "text-muted"}`}>
              {v === "text" ? "Teks" : "Soal"}
            </button>
          ))}
        </div>
      </TestBar>
      <main className="grow lg:grid lg:min-h-0 lg:grid-cols-2">
        <article ref={textPane} lang="en" tabIndex={0} aria-label="Teks bacaan" className={`bg-white px-4 py-6 lg:block lg:overflow-y-auto lg:border-r lg:border-line lg:px-10 lg:py-8 ${view === "text" ? "" : "hidden"}`}>
          <p className="text-sm font-semibold text-muted">
            Reading Passage {index + 1}
            {passage.suggestedMinutes && `, about ${passage.suggestedMinutes} minutes`}
          </p>
          <h2 className="mt-1 text-2xl">{passage.title}</h2>
          {passage.paragraphs.map((p) => (
            <p key={p.text} className="mt-5 max-w-[70ch] text-[1.0625rem] leading-relaxed">
              {p.label && <strong className="mr-2">{p.label}</strong>}
              {p.text}
            </p>
          ))}
        </article>
        <section ref={questionPane} lang="en" aria-label="Soal" className={`px-4 py-6 lg:block lg:overflow-y-auto lg:px-10 lg:py-8 ${view === "questions" ? "" : "hidden"}`}>
          <QuestionGroups groups={passage.groups} answers={answers} setAnswer={setAnswer} />
          {index < passages.length - 1 && (
            <button lang="id" className="btn-quiet" onClick={() => openPassage(index + 1)}>Lanjut ke teks {index + 2}</button>
          )}
        </section>
      </main>
      <NumberNav label="Teks" parts={numbers} current={index} answers={answers} openPart={openPassage} openQuestion={openQuestion} />
    </div>
  );
}
