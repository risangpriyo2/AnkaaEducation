import { canSave, saveRecording, testFor } from "@/lib/attempts";
import { audioTypeOf, readAudio } from "@/lib/audio";
import { currentAttempt } from "@/lib/auth";

export async function PUT(request: Request) {
  const attempt = await currentAttempt();
  if (!attempt) return new Response(null, { status: 401 });
  const current = await testFor(attempt);
  if (!current || !canSave(attempt, current.test, "speaking")) return new Response(null, { status: 409 });

  const task = Number(new URL(request.url).searchParams.get("task") ?? NaN);
  if (!Number.isInteger(task) || !current.test.speaking.tasks[task]) return new Response(null, { status: 400 });
  const type = audioTypeOf(request);
  if (!type) return new Response(null, { status: 415 });
  const audio = await readAudio(request);
  if (typeof audio === "number") return new Response(null, { status: audio });

  await saveRecording(attempt.code, task, type, audio);
  return new Response(null, { status: 204 });
}
