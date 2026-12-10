export type VideoCanal = { id: string; title: string; youtubeId: string; thumbnailUrl: string; videoUrl: string };

export function extrairYoutubeId(link: string, guid: string): string | null {
  const fromGuid = /^yt:video:([\w-]{11})$/.exec(guid)?.[1];
  if (fromGuid) return fromGuid;
  try {
    const url = new URL(link);
    const host = url.hostname.replace(/^www\./, "");
    const id = host === "youtu.be" ? url.pathname.slice(1) : host === "youtube.com" ? url.searchParams.get("v") : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

export function lerVideosCanal(payload: unknown): VideoCanal[] {
  if (!payload || typeof payload !== "object" || !("status" in payload) || payload.status !== "ok" || !("items" in payload) || !Array.isArray(payload.items)) throw new Error("Feed do YouTube indisponível");
  const videos: VideoCanal[] = [];
  for (const item of payload.items) {
    if (!item || typeof item !== "object") continue;
    const id = extrairYoutubeId(typeof item.link === "string" ? item.link : "", typeof item.guid === "string" ? item.guid : "");
    if (!id || typeof item.title !== "string" || !item.title.trim() || videos.some((v) => v.id === id)) continue;
    videos.push({ id, youtubeId: id, title: item.title, thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, videoUrl: `https://www.youtube.com/watch?v=${id}` });
    if (videos.length === 8) break;
  }
  if (!videos.length) throw new Error("Feed do YouTube sem vídeos válidos");
  return videos;
}