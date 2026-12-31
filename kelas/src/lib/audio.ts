/** Netlify accepts about 4.5 MB of binary data per request. */
export const maxAudioBytes = 4_000_000;
export const audioTypes = ["audio/webm", "audio/mp4", "audio/x-m4a", "audio/m4a", "audio/aac", "audio/mpeg", "audio/ogg", "audio/wav", "audio/x-wav"];

export const audioTypeOf = (request: Request) => {
  const type = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  return audioTypes.includes(type) ? type : null;
};

/** Reads an upload, or returns the HTTP status that explains why it was refused. */
export async function readAudio(request: Request): Promise<ArrayBuffer | 400 | 413> {
  if (Number(request.headers.get("content-length")) > maxAudioBytes) return 413;
  const audio = await request.arrayBuffer();
  if (!audio.byteLength) return 400;
  return audio.byteLength > maxAudioBytes ? 413 : audio;
}

export function audioResponse(request: Request, type: string, audio: ArrayBuffer) {
  const headers = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "private, no-store" };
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
