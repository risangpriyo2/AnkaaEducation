import { getAttempt, getAudio, getRecording } from "@/lib/attempts";
import { isAdmin } from "@/lib/auth";

export async function GET(request: Request, { params }: { params: Promise<{ code: string; task: string }> }) {
  if (!(await isAdmin())) return new Response(null, { status: 401 });
  const { code, task } = await params;
  if (!/^\d$/.test(task) || !(await getAttempt(code))) return new Response(null, { status: 404 });
  const [info, audio] = await Promise.all([getRecording(code, Number(task)), getAudio(code, Number(task))]);
  if (!info || !audio) return new Response(null, { status: 404 });

  const headers = { "Content-Type": info.type, "Accept-Ranges": "bytes", "Cache-Control": "private, no-store" };
  // Safari only plays audio that is served in ranges.
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range) return new Response(audio, { headers });
  const from = Number(range[1]);
  const to = Math.min(range[2] ? Number(range[2]) : Infinity, audio.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${audio.byteLength}` } });
  return new Response(audio.slice(from, to + 1), {
    status: 206,
    headers: { ...headers, "Content-Range": `bytes ${from}-${to}/${audio.byteLength}` },
  });
}
