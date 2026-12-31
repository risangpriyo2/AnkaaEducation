import { canSave, saveAnswers, testFor, type Answers } from "@/lib/attempts";
import { currentAttempt } from "@/lib/auth";
import { isMarked, questionsOf, sections, type Section } from "@/lib/test-format";

/** Autosave for Listening, Reading and Writing. 409 means the section is closed. */
export async function PUT(request: Request) {
  const attempt = await currentAttempt();
  if (!attempt) return new Response(null, { status: 401 });
  const body = await request.text();
  if (body.length > 200_000) return new Response(null, { status: 413 });

  let data: { section?: unknown; answers?: unknown } | null;
  try {
    data = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const section = data?.section as Section;
  if (!sections.includes(section) || section === "speaking" || !data?.answers || typeof data.answers !== "object")
    return new Response(null, { status: 400 });

  const current = await testFor(attempt);
  if (!current || !canSave(attempt, current.test, section)) return new Response(null, { status: 409 });

  const allowed =
    isMarked(section)
      ? questionsOf(current.test, section).map((q) => String(q.number))
      : current.test.writing.tasks.map((_, i) => String(i));
  const answers: Answers = {};
  for (const id of allowed) {
    const value = (data.answers as Record<string, unknown>)[id];
    if (typeof value === "string" && value) answers[id] = value.slice(0, isMarked(section) ? 300 : 30_000);
  }
  await saveAnswers(attempt.code, section, answers);
  return new Response(null, { status: 204 });
}
