"use client";
import { useRef, useState } from "react";
import type { OpenPassage, OpenQuestion } from "@/lib/test-format";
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
  const empty = numbers.flat().filter((n) => !answers[n]?.trim()).length;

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
    // Wait until the chosen passage is on screen.
    setTimeout(() => {
      const target = document.getElementById(`q${number}`);
      target?.scrollIntoView({ block: "center" });
      target?.querySelector<HTMLElement>("input:checked, input")?.focus({ preventScroll: true });
    }, 50);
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
          {passage.groups.map((group) => (
            <div key={group.title} className="mb-10">
              <h3 className="text-lg">{group.title}</h3>
              <p className="mt-1 whitespace-pre-line text-muted">{group.instruction}</p>
              {group.questions.map((q) => (
                <QuestionField key={q.number} question={q} value={answers[q.number] ?? ""} onChange={(v) => setAnswer(String(q.number), v)} />
              ))}
            </div>
          ))}
          {index < passages.length - 1 && (
            <button lang="id" className="btn-quiet" onClick={() => openPassage(index + 1)}>Lanjut ke teks {index + 2}</button>
          )}
        </section>
      </main>
      <nav aria-label="Nomor soal" className="sticky bottom-0 flex shrink-0 gap-x-6 overflow-x-auto border-t border-line bg-white px-4 py-2 lg:justify-center">
        {passages.map((p, part) => (
          <div key={p.title} className="flex shrink-0 items-center gap-1">
            <button onClick={() => openPassage(part)} aria-current={part === index} className={`min-h-11 px-2 font-bold whitespace-nowrap ${part === index ? "underline decoration-gold decoration-3 underline-offset-6" : ""}`}>
              Teks {part + 1}
            </button>
            {numbers[part].map((n) => {
              const filled = Boolean(answers[n]?.trim());
              return (
                <button key={n} onClick={() => openQuestion(part, n)} aria-label={`Soal ${n}, ${filled ? "sudah diisi" : "kosong"}`} className={`size-11 rounded-md border text-sm font-bold lg:size-9 ${filled ? "border-navy bg-navy text-white" : "border-slate-400 bg-white"}`}>
                  {n}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </div>
  );
}

function QuestionField({ question, value, onChange }: { question: OpenQuestion; value: string; onChange: (value: string) => void }) {
  const { number, text, options } = question;
  if (!options) {
    return (
      <div id={`q${number}`} className="mt-6">
        <label htmlFor={`a${number}`} className="font-semibold">{number}. {text}</label>
        <input id={`a${number}`} value={value} maxLength={300} onChange={(e) => onChange(e.target.value)} autoComplete="off" autoCorrect="off" spellCheck={false} className="field mt-2 max-w-sm" />
      </div>
    );
  }
  const short = options.every((o) => o.length <= 2);
  return (
    <fieldset id={`q${number}`} className="mt-6">
      <legend className="font-semibold">{number}. {text}</legend>
      <div className={short ? "mt-2 flex flex-wrap gap-2" : "mt-2 space-y-1"}>
        {options.map((option) => (
          <label key={option} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-1.5 has-checked:border-navy has-checked:bg-white has-checked:font-semibold ${short ? "border-slate-400" : "border-transparent hover:bg-white"}`}>
            <input type="radio" name={`q${number}`} checked={value === option} onChange={() => onChange(option)} className="size-4 shrink-0 accent-navy" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
