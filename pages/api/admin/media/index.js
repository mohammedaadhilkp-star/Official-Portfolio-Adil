import { saveHostedMedia, usesSupabase } from "../../../../content/supabase";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { canEdit } from "../../../../content/admin-access";
import { mediaDirectory } from "../../../../content/admin-store";

const signatures = [
  ["png", (bytes) => bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))],
  ["jpg", (bytes) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff],
  ["webp", (bytes) => bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP"],
  ["gif", (bytes) => ["GIF87a", "GIF89a"].includes(bytes.toString("ascii", 0, 6))],
];
const types = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
export const config = { api: { bodyParser: { sizeLimit: "7mb" } } };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (!(await canEdit(req))) return res.status(403).json({ error: "Sign in to make changes." });
  } catch {
    return res.status(503).json({ error: "Admin sign-in could not be verified." });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (typeof req.body?.image !== "string") return res.status(400).json({ error: "Select an image first." });
  const bytes = Buffer.from(req.body.image, "base64");
  const extension = signatures.find(([, test]) => test(bytes))?.[0];
  const maxSizeMB = usesSupabase() ? 3 : 5;
  if (!extension || bytes.length > maxSizeMB * 1024 * 1024) {
    return res.status(400).json({ error: `Choose a JPG, PNG, WebP, or GIF up to ${maxSizeMB} MB.` });
  }
  try {
    const name = `${randomUUID()}.${extension}`;
    if (usesSupabase()) {
      await saveHostedMedia(name, bytes, types[extension]);
    } else {
      await mkdir(mediaDirectory, { recursive: true, mode: 0o700 });
      await writeFile(join(/* turbopackIgnore: true */ mediaDirectory, name), bytes, { mode: 0o600, flag: "wx" });
    }
    return res.status(201).json({ url: `/api/admin/media/${name}` });
  } catch {
    return res.status(500).json({ error: "Couldn’t save the image." });
  }
}
