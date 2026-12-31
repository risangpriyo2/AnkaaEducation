import { canSave, saveRecording, testFor } from "@/lib/attempts";
import { audioTypes, maxAudioBytes } from "@/lib/audio";
import { currentAttempt } from "@/lib/auth";

export async function PUT(request: Request) {
  const attempt = await currentAttempt();
  if (!attempt) return new Response(null, { status: 401 });
  const current = await testFor(attempt);
  if (!current || !canSave(attempt, current.test, "speaking")) return new Response(null, { status: 409 });

  const task = Number(new URL(request.url).searchParams.get("task") ?? NaN);
  if (!Number.isInteger(task) || !current.test.speaking.tasks[task]) return new Response(null, { status: 400 });
  const type = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (!audioTypes.includes(type)) return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > maxAudioBytes) return new Response(null, { status: 413 });
  const audio = await request.arrayBuffer();
  if (!audio.byteLength) return new Response(null, { status: 400 });
  if (audio.byteLength > maxAudioBytes) return new Response(null, { status: 413 });

  await saveRecording(attempt.code, task, type, audio);
  return new Response(null, { status: 204 });
}
