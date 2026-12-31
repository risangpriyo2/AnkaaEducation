import { audioResponse } from "@/lib/audio";
import { getAttempt, getAudio, getRecording } from "@/lib/attempts";
import { isAdmin } from "@/lib/auth";

export async function GET(request: Request, { params }: { params: Promise<{ code: string; task: string }> }) {
  if (!(await isAdmin())) return new Response(null, { status: 401 });
  const { code, task } = await params;
  if (!/^\d$/.test(task) || !(await getAttempt(code))) return new Response(null, { status: 404 });
  const [info, audio] = await Promise.all([getRecording(code, Number(task)), getAudio(code, Number(task))]);
  if (!info || !audio) return new Response(null, { status: 404 });

  return audioResponse(request, info.type, audio);
}
