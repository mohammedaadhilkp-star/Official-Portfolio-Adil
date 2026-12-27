import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { managedPages, seoFields } from "./pages";
import { isCanonicalUrl } from "./canonical";

export const dataDirectory = process.env.PORTFOLIO_DATA_DIR || join(process.cwd(), "data");
export const mediaDirectory = join(dataDirectory, "media");
export const mediaPattern = /^[a-f0-9-]{36}\.(?:jpg|png|webp|gif)$/;
const file = join(dataDirectory, "content.json");
let writes = Promise.resolve();

export async function readContent() {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

function cleanText(value, max = 16000) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const text = value.trim();
  if (text.length > max) throw new Error("A field exceeds its maximum length.");
  return text;
}

function cleanImage(value) {
  const filename = value?.split("/").at(-1);
  if (!filename || !mediaPattern.test(filename) || ![`/api/admin/media/${filename}`, `/uploads/${filename}`].includes(value)) {
    throw new Error("Choose an image uploaded through the dashboard.");
  }
  return value;
}

function cleanOverrides(page, input) {
  const copy = {};
  const images = {};
  const links = {};
  const seo = {};
  for (const [section, fields] of Object.entries(page.defaults.sections)) {
    for (const field of Object.keys(fields.text)) {
      const value = cleanText(input.copy?.[section]?.[field]);
      if (value) (copy[section] ??= {})[field] = value;
    }
    for (const [field, item] of Object.entries(fields.links ?? {})) {
      const value = cleanText(input.links?.[section]?.[field], 2048);
      if (!value) continue;
      const valid = /^(?:https?:\/\/[^/]|mailto:[^ ]+|tel:[^ ]+|\/(?![\/\\])|#[^#])/i.test(value) && !/[\\\x00-\x20\x7f]/.test(value);
      if (!valid) throw new Error(`Enter a valid destination for “${item.label}”.`);
      (links[section] ??= {})[field] = value;
    }
    for (const field of Object.keys(fields.images)) {
      const image = input.images?.[section]?.[field];
      const alt = typeof image?.alt === "string" ? image.alt.trim().slice(0, 1000) : undefined;
      const url = image?.url ? cleanImage(image.url) : undefined;
      if (alt !== undefined || url) (images[section] ??= {})[field] = { alt, url };
    }
  }
  for (const key of Object.keys(seoFields)) {
    const value = cleanText(input.seo?.[key]);
    if (!value) continue;
    if (key === "canonical" && !isCanonicalUrl(value)) throw new Error("Enter a complete canonical URL starting with http:// or https://, without a #fragment.");
    if (key === "robots" && !["index, follow", "noindex, follow", "noindex, nofollow"].includes(value)) throw new Error("Invalid indexing setting.");
    if (key === "snippet" && !["nosnippet", "max-snippet:160", "max-snippet:300"].includes(value)) throw new Error("Invalid snippet setting.");
    if (key === "structuredData") {
      let parsed;
      try { parsed = JSON.parse(value); } catch { throw new Error("Structured data must be valid JSON."); }
      if (!parsed || typeof parsed !== "object") throw new Error("Structured data must be a JSON object or array.");
    }
    seo[key] = value;
  }
  if (input.seo?.socialImage) seo.socialImage = cleanImage(input.seo.socialImage);
  return { copy, images, links, seo };
}

export async function saveContent(key, input, publish, expectedRevision) {
  const page = managedPages.find((item) => item.key === key);
  if (!page || !input || typeof input !== "object" || !Number.isInteger(expectedRevision)) {
    throw new Error("Invalid page or edit.");
  }
  const overrides = cleanOverrides(page, input);
  const operation = writes.then(async () => {
    const current = await readContent();
    const previous = current[key] ?? {};
    if ((previous.revision ?? 0) !== expectedRevision) {
      const error = new Error("This page changed in another tab. Open it again before saving.");
      error.statusCode = 409;
      throw error;
    }
    const updatedAt = new Date().toISOString();
    const record = publish
      ? { published: overrides, publishedAt: updatedAt }
      : { ...previous, draft: overrides, draftAt: updatedAt };
    record.revision = expectedRevision + 1;
    current[key] = record;
    await mkdir(dataDirectory, { recursive: true, mode: 0o700 });
    const temporary = join(dataDirectory, `content-${randomUUID()}.tmp`);
    await writeFile(temporary, JSON.stringify(current, null, 2), { mode: 0o600 });
    await rename(temporary, file);
    return { record, path: page.path };
  });
  writes = operation.catch(() => {});
  return operation;
}
