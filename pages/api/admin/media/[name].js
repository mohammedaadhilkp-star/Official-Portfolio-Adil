import { usesSupabase } from "../../../../content/supabase";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { mediaDirectory, mediaPattern } from "../../../../content/admin-store";

const types = { ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" };
export const config = { api: { responseLimit: false } };

export default async function handler(req, res) {
  if (!["GET", "HEAD"].includes(req.method)) {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end();
  }
  const { name } = req.query;
  if (typeof name !== "string" || !mediaPattern.test(name)) return res.status(404).end();
  if (usesSupabase()) {
    return res.redirect(307, new URL(`/storage/v1/object/public/portfolio-media/${name}`, process.env.SUPABASE_URL).href);
  }
  let bytes;
  try {
    bytes = await readFile(join(mediaDirectory, name));
  } catch (error) {
    return res.status(error.code === "ENOENT" ? 404 : 500).end();
  }
  res.setHeader("Content-Type", types[extname(name)]);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.setHeader("Content-Length", bytes.length);
  return req.method === "HEAD" ? res.status(200).end() : res.status(200).send(bytes);
}
