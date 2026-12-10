// Planificador de feed de Gea: lee una base de datos de Notion y la devuelve como posts
// para la página /feed (widget incrustable en Notion con /embed).
//
// Variables de entorno en Vercel:
//   NOTION_TOKEN    token de la integración interna de Notion (secret_… / ntn_…)
//   FEED_EDIT_KEY   clave para poder reordenar, fijar y preparar la base de datos desde el widget
//
// GET  /api/feed?db=<id>                → { title, bio, avatar, posts: [...] }
// POST /api/feed  { db, key, action:"update", changes:[{id, date?, pinned?}] }
// POST /api/feed  { db, key, action:"setup" }   → crea las propiedades que falten

const NOTION = "https://api.notion.com/v1";
const VERSION = "2022-06-28";
const MAX_POSTS = 60;

// Nombres que reconocemos para cada propiedad (en minúsculas y sin tildes).
const NAMES = {
  date: ["fecha", "date", "fecha de publicacion", "publicacion", "publish date"],
  files: ["imagenes", "imagen", "archivos", "attachment", "attachments", "media", "fotos", "portada"],
  link: ["enlace", "enlaces", "link", "links", "url", "canva"],
  format: ["formato", "tipo", "format", "type"],
  pinned: ["fijado", "fijada", "fijar", "pinned", "pin"],
  hidden: ["ocultar", "oculto", "hide", "hidden"],
  status: ["estado", "status"],
  caption: ["texto", "caption", "copy", "descripcion", "pie"],
};

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

function notion(path, opts = {}) {
  return fetch(NOTION + path, {
    ...opts,
    headers: {
      Authorization: "Bearer " + process.env.NOTION_TOKEN,
      "Notion-Version": VERSION,
      "Content-Type": "application/json",
    },
  }).then(async (r) => {
    const body = await r.json().catch(() => ({}));
    if (!r.ok) {
      const e = new Error(body.message || "Notion " + r.status);
      e.status = r.status;
      e.code = body.code;
      throw e;
    }
    return body;
  });
}

// Busca la propiedad por nombre conocido y tipo; si no, la primera del tipo.
function findProp(props, kind, types, fallback = true) {
  const entries = Object.entries(props);
  const byName = entries.find(([n, p]) => NAMES[kind].includes(norm(n)) && types.includes(p.type));
  if (byName) return byName[0];
  if (!fallback) return null;
  const byType = entries.find(([, p]) => types.includes(p.type));
  return byType ? byType[0] : null;
}

function mapSchema(props) {
  return {
    title: Object.keys(props).find((n) => props[n].type === "title"),
    date: findProp(props, "date", ["date"]),
    files: findProp(props, "files", ["files"]),
    link: findProp(props, "link", ["url", "rich_text"], false),
    format: findProp(props, "format", ["select", "multi_select"], false),
    pinned: findProp(props, "pinned", ["checkbox"], false),
    hidden: findProp(props, "hidden", ["checkbox"], false),
    status: findProp(props, "status", ["status", "select"], false),
    caption: findProp(props, "caption", ["rich_text"], false),
  };
}

const plain = (rt) => (rt || []).map((t) => t.plain_text).join("");
const VIDEO = /\.(mp4|mov|webm|m4v)(\?|#|$)/i;
const IMAGE = /\.(jpe?g|png|gif|webp|avif)(\?|#|$)/i;

// Caché en memoria mientras la función siga caliente (los enlaces de Canva no cambian a menudo).
const linkCache = new Map();

async function timedFetch(url, ms = 6000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    return await fetch(url, { signal: ctl.signal, redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (compatible; GeaFeedPlanner/1.0)" } });
  } finally {
    clearTimeout(t);
  }
}

async function oembedThumb(endpoint, url) {
  const r = await timedFetch(endpoint + encodeURIComponent(url));
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  return j && j.thumbnail_url ? j.thumbnail_url : null;
}

async function ogImage(url) {
  const r = await timedFetch(url);
  if (!r.ok) return null;
  const type = r.headers.get("content-type") || "";
  if (type.startsWith("image/")) return { type: "image", url: r.url };
  if (type.startsWith("video/")) return { type: "video", url: r.url };
  const html = (await r.text()).slice(0, 300000);
  const m =
    html.match(/<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image/i) ||
    html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)/i);
  return m ? { type: "image", url: new URL(m[1].replace(/&amp;/g, "&"), r.url).href } : null;
}

// Convierte un enlace (Canva, Pinterest, Dropbox, Drive o cualquier web) en una imagen o vídeo.
async function resolveLink(raw) {
  let url;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  const key = url.href;
  if (linkCache.has(key)) return linkCache.get(key);
  let out = null;
  try {
    const host = url.hostname.replace(/^www\./, "");
    if (VIDEO.test(url.pathname)) out = { type: "video", url: url.href };
    else if (IMAGE.test(url.pathname) && !host.includes("dropbox")) out = { type: "image", url: url.href };
    else if (host.endsWith("dropbox.com")) {
      url.searchParams.delete("dl");
      url.searchParams.set("raw", "1");
      out = { type: VIDEO.test(url.pathname) ? "video" : "image", url: url.href };
    } else if (host === "drive.google.com") {
      const id = (url.pathname.match(/\/d\/([^/]+)/) || [])[1] || url.searchParams.get("id");
      if (id) out = { type: "image", url: "https://drive.google.com/thumbnail?id=" + id + "&sz=w1200" };
    } else if (host.endsWith("canva.com") || host === "canva.link") {
      const t = await oembedThumb("https://www.canva.com/_oembed?url=", url.href).catch(() => null);
      out = t ? { type: "image", url: t } : await ogImage(url.href);
    } else if (host.includes("pinterest.") || host === "pin.it") {
      const t = await oembedThumb("https://www.pinterest.com/oembed.json?url=", url.href).catch(() => null);
      out = t ? { type: "image", url: t } : await ogImage(url.href);
    } else out = await ogImage(url.href);
  } catch {
    out = null;
  }
  if (out) out.source = raw.trim();
  linkCache.set(key, out);
  return out;
}

function linksOf(prop) {
  if (!prop) return [];
  if (prop.type === "url") return prop.url ? [prop.url] : [];
  if (prop.type === "rich_text") {
    const text = plain(prop.rich_text) + " " + prop.rich_text.map((t) => t.href || "").join(" ");
    return [...new Set(text.match(/https?:\/\/[^\s<>"']+/g) || [])];
  }
  return [];
}

async function toPost(page, s) {
  const p = page.properties;
  const media = [];
  for (const f of (s.files && p[s.files] && p[s.files].files) || []) {
    const url = f.type === "file" ? f.file.url : f.external && f.external.url;
    if (!url) continue;
    if (f.type === "external" && !IMAGE.test(url) && !VIDEO.test(url)) {
      const r = await resolveLink(url);
      if (r) media.push(r);
    } else media.push({ type: VIDEO.test(f.name || url) ? "video" : "image", url });
  }
  for (const l of linksOf(s.link && p[s.link])) {
    const r = await resolveLink(l);
    if (r) media.push(r);
  }
  const fmtProp = s.format && p[s.format];
  let format = fmtProp ? (fmtProp.type === "select" ? fmtProp.select && fmtProp.select.name : (fmtProp.multi_select[0] || {}).name) : "";
  const f = norm(format);
  if (/reel|video/.test(f)) format = "reel";
  else if (/carr|carou/.test(f)) format = "carrusel";
  else if (f) format = "foto";
  else format = media[0] && media[0].type === "video" ? "reel" : media.length > 1 ? "carrusel" : "foto";
  const st = s.status && p[s.status];
  return {
    id: page.id,
    title: s.title ? plain(p[s.title].title) : "",
    date: (s.date && p[s.date].date && p[s.date].date.start) || "",
    pinned: !!(s.pinned && p[s.pinned].checkbox),
    format,
    status: st ? (st.type === "status" ? st.status && st.status.name : st.select && st.select.name) || "" : "",
    caption: s.caption ? plain(p[s.caption].rich_text) : "",
    media,
    url: page.url,
  };
}

const cleanId = (id) => String(id || "").replace(/-/g, "").match(/[0-9a-f]{32}/i)?.[0] || "";

async function read(db) {
  const meta = await notion("/databases/" + db);
  const s = mapSchema(meta.properties);
  const pages = [];
  let cursor;
  do {
    const body = { page_size: 100, start_cursor: cursor };
    if (s.date) body.sorts = [{ property: s.date, direction: "descending" }];
    if (s.hidden) body.filter = { property: s.hidden, checkbox: { equals: false } };
    const res = await notion("/databases/" + db + "/query", { method: "POST", body: JSON.stringify(body) });
    pages.push(...res.results);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor && pages.length < 200);
  // Fijados + con fecha (los 60 más recientes) + ideas sin fecha.
  const pinned = pages.filter((pg) => s.pinned && pg.properties[s.pinned].checkbox);
  const rest = pages.filter((pg) => !pinned.includes(pg));
  const dated = rest.filter((pg) => s.date && pg.properties[s.date].date).slice(0, MAX_POSTS);
  const undated = rest.filter((pg) => !(s.date && pg.properties[s.date].date)).slice(0, 30);
  const posts = [];
  const list = [...pinned.slice(0, 3), ...dated, ...undated];
  // De 6 en 6 para no saturar Notion ni Canva.
  for (let i = 0; i < list.length; i += 6) posts.push(...(await Promise.all(list.slice(i, i + 6).map((pg) => toPost(pg, s)))));
  const icon = meta.icon;
  return {
    title: plain(meta.title),
    bio: plain(meta.description),
    avatar: icon ? (icon.type === "file" ? icon.file.url : icon.type === "external" ? icon.external.url : "") : "",
    emoji: icon && icon.type === "emoji" ? icon.emoji : "",
    schema: Object.fromEntries(Object.entries(s).map(([k, v]) => [k, !!v])),
    posts,
  };
}

async function update(db, changes) {
  const meta = await notion("/databases/" + db);
  const s = mapSchema(meta.properties);
  const done = [];
  for (const c of changes.slice(0, 80)) {
    const page = await notion("/pages/" + cleanId(c.id));
    if (cleanId(page.parent && page.parent.database_id) !== db) continue; // solo páginas de esta base
    const properties = {};
    if ("date" in c && s.date) properties[s.date] = { date: c.date ? { start: String(c.date).slice(0, 25) } : null };
    if ("pinned" in c && s.pinned) properties[s.pinned] = { checkbox: !!c.pinned };
    if (!Object.keys(properties).length) continue;
    await notion("/pages/" + page.id, { method: "PATCH", body: JSON.stringify({ properties }) });
    done.push(page.id);
  }
  return { updated: done.length };
}

// Crea las propiedades que le falten a la base de datos para funcionar como planificador.
async function setup(db) {
  const meta = await notion("/databases/" + db);
  const s = mapSchema(meta.properties);
  const add = {};
  if (!s.date) add["Fecha"] = { date: {} };
  if (!s.files) add["Imágenes"] = { files: {} };
  if (!s.link) add["Enlace"] = { url: {} };
  if (!s.format) add["Formato"] = { select: { options: [{ name: "Foto", color: "default" }, { name: "Carrusel", color: "brown" }, { name: "Reel", color: "orange" }] } };
  if (!s.pinned) add["Fijado"] = { checkbox: {} };
  if (!s.status) add["Estado"] = { select: { options: [{ name: "Idea", color: "gray" }, { name: "Preparando", color: "yellow" }, { name: "Listo", color: "green" }, { name: "Programado", color: "blue" }, { name: "Publicado", color: "brown" }] } };
  if (!s.caption) add["Texto"] = { rich_text: {} };
  if (!s.hidden) add["Ocultar"] = { checkbox: {} };
  if (Object.keys(add).length) await notion("/databases/" + db, { method: "PATCH", body: JSON.stringify({ properties: add }) });
  return { added: Object.keys(add) };
}

function send(res, status, data, cache = "no-store") {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", cache);
  res.end(JSON.stringify(data));
}

function explain(e) {
  if (e.code === "object_not_found") return "No encuentro esa base de datos. En Notion, abre la base de datos, pulsa ··· > Conexiones y añade la integración del planificador.";
  if (e.code === "unauthorized") return "El token de Notion no es válido. Revisa NOTION_TOKEN en Vercel.";
  if (e.code === "rate_limited") return "Notion pide un momento de pausa. Vuelve a intentarlo en unos segundos.";
  return e.message || "Algo ha fallado al hablar con Notion.";
}

async function readBody(req) {
  if (req.body) return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (!process.env.NOTION_TOKEN) return send(res, 500, { error: "Falta NOTION_TOKEN en las variables de entorno de Vercel." });
  try {
    if (req.method === "GET") {
      const db = cleanId(new URL(req.url, "http://x").searchParams.get("db"));
      if (!db) return send(res, 400, { error: "Falta el identificador de la base de datos (?db=…)." });
      return send(res, 200, await read(db), "s-maxage=20, stale-while-revalidate=60");
    }
    if (req.method === "POST") {
      const body = await readBody(req);
      const db = cleanId(body.db);
      if (!db) return send(res, 400, { error: "Falta la base de datos." });
      if (!process.env.FEED_EDIT_KEY || body.key !== process.env.FEED_EDIT_KEY) return send(res, 403, { error: "Clave de edición incorrecta." });
      if (body.action === "setup") return send(res, 200, await setup(db));
      if (body.action === "update" && Array.isArray(body.changes)) return send(res, 200, await update(db, body.changes));
      return send(res, 400, { error: "Acción desconocida." });
    }
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Método no permitido." });
  } catch (e) {
    return send(res, e.status && e.status < 500 ? e.status : 502, { error: explain(e) });
  }
}
