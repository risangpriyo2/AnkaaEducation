import { canSave, getListeningAudio, getListeningInfo, testFor } from "@/lib/attempts";
import { audioResponse } from "@/lib/audio";
import { currentAttempt } from "@/lib/auth";

/** The recording, only while the student's Listening section is open. */
export async function GET(request: Request, { params }: { params: Promise<{ part: string }> }) {
  const attempt = await currentAttempt();
  if (!attempt) return new Response(null, { status: 401 });
  const test = (await testFor(attempt))?.test;
  const part = test?.listening?.parts[Number((await params).part)];
  if (!test || !part) return new Response(null, { status: 404 });
  if (!canSave(attempt, test, "listening")) return new Response(null, { status: 409 });
  const [info, audio] = await Promise.all([getListeningInfo(part.audio), getListeningAudio(part.audio)]);
  return info && audio ? audioResponse(request, info.type, audio) : new Response(null, { status: 404 });
}
