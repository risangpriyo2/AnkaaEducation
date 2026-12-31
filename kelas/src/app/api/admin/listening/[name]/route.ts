import { getListeningAudio, getListeningInfo, saveListeningAudio, testFor } from "@/lib/attempts";
import { audioResponse, audioTypeOf, readAudio } from "@/lib/audio";
import { isAdmin } from "@/lib/auth";

type Context = { params: Promise<{ name: string }> };

/** Only names used by the active question file are accepted. */
const known = async (name: string) => (await testFor())?.test.listening?.parts.some((part) => part.audio === name);

export async function GET(request: Request, { params }: Context) {
  if (!(await isAdmin())) return new Response(null, { status: 401 });
  const { name } = await params;
  if (!(await known(name))) return new Response(null, { status: 404 });
  const [info, audio] = await Promise.all([getListeningInfo(name), getListeningAudio(name)]);
  return info && audio ? audioResponse(request, info.type, audio) : new Response(null, { status: 404 });
}

export async function PUT(request: Request, { params }: Context) {
  if (!(await isAdmin())) return new Response(null, { status: 401 });
  const { name } = await params;
  if (!(await known(name))) return new Response(null, { status: 404 });
  const type = audioTypeOf(request);
  if (!type) return new Response(null, { status: 415 });
  const audio = await readAudio(request);
  if (typeof audio === "number") return new Response(null, { status: audio });
  await saveListeningAudio(name, type, audio);
  return new Response(null, { status: 204 });
}
