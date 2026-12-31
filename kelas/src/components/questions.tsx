"use client";
import { Fragment } from "react";
import type { OpenGroup, OpenQuestion } from "@/lib/test-format";

type FieldProps = { question: OpenQuestion; value: string; onChange: (value: string) => void };

export const isFilled = (answers: Record<string, string>, number: number) => Boolean(answers[number]?.trim());

/** Brings a question into view after its part has been drawn. */
export const focusQuestion = (number: number) =>
  setTimeout(() => {
    const target = document.getElementById(`q${number}`);
    target?.scrollIntoView({ block: "center" });
    target?.querySelector<HTMLElement>("input:checked, input")?.focus({ preventScroll: true });
  }, 50);

export function QuestionGroups({ groups, answers, setAnswer }: { groups: OpenGroup[]; answers: Record<string, string>; setAnswer: (id: string, value: string) => void }) {
  return groups.map((group) => (
    <div key={group.title} lang="en" className="mb-10">
      <h3 className="text-lg">{group.title}</h3>
      <p className="mt-1 whitespace-pre-line text-muted">{group.instruction}</p>
      {group.list && (
        <ul className="mt-4 space-y-1 border-l-3 border-gold bg-white px-4 py-3">
          {group.list.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {group.image && (
        // eslint-disable-next-line @next/next/no-img-element -- embedded in the question file
        <img src={group.image.src} alt={group.image.alt} className="mt-4 w-full max-w-2xl border border-line bg-white" />
      )}
      {group.questions.map((question) => (
        <Fragment key={question.number}>
          {question.heading && <h4 className="mt-7 font-extrabold">{question.heading}</h4>}
          <QuestionField question={question} value={answers[question.number] ?? ""} onChange={(v) => setAnswer(String(question.number), v)} />
        </Fragment>
      ))}
    </div>
  ));
}

function QuestionField({ question, value, onChange }: FieldProps) {
  const { number, text, options } = question;
  if (!options) {
    const [before, after] = text.split(/_{4,}/);
    const input = (
      <input
        value={value}
        maxLength={300}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label={`Question ${number}. ${text.replace(/_{4,}/, "blank")}`}
        className={`field ${after === undefined ? "mt-2 block max-w-sm" : "mx-1.5 my-1 inline-block w-32 sm:w-44"}`}
      />
    );
    return (
      <p id={`q${number}`} className="mt-3 leading-loose">
        <strong>{number}.</strong> {before}
        {input}
        {after}
      </p>
    );
  }
  const short = options.every((o) => o.length <= 4);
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

export function NumberNav({
  label,
  parts,
  current,
  answers,
  openPart,
  openQuestion,
}: {
  label: string;
  parts: number[][];
  current: number;
  answers: Record<string, string>;
  openPart: (part: number) => void;
  openQuestion: (part: number, number: number) => void;
}) {
  return (
    <nav aria-label="Nomor soal" className="sticky bottom-0 flex shrink-0 gap-x-5 overflow-x-auto border-t border-line bg-white px-4 py-2">
      {parts.map((numbers, part) => (
        <div key={numbers[0]} className="flex shrink-0 items-center gap-1 first:ml-auto last:mr-auto">
          <button onClick={() => openPart(part)} aria-current={part === current} className={`min-h-11 px-2 font-bold whitespace-nowrap ${part === current ? "underline decoration-gold decoration-3 underline-offset-6" : ""}`}>
            {label} {part + 1}
          </button>
          {/* Forty numbers do not fit, so only the open part shows its own. */}
          {part === current ? (
            numbers.map((n) => {
              const filled = isFilled(answers, n);
              return (
                <button key={n} onClick={() => openQuestion(part, n)} aria-label={`Soal ${n}, ${filled ? "sudah diisi" : "kosong"}`} className={`size-11 rounded-md border text-sm font-bold lg:size-9 ${filled ? "border-navy bg-navy text-white" : "border-slate-400 bg-white"}`}>
                  {n}
                </button>
              );
            })
          ) : (
            <span className="text-sm whitespace-nowrap text-muted">
              {numbers.filter((n) => isFilled(answers, n)).length} dari {numbers.length}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
