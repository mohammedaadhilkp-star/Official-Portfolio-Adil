import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const source = process.env.PORTFOLIO_DATA_DIR || join(process.cwd(), "data");
const output = join(process.cwd(), "content", "published.json");
const uploadPattern = /^\/api\/admin\/media\/([a-f0-9-]{36}\.(?:jpg|png|webp|gif))$/;

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

async function exportImage(url) {
  const filename = uploadPattern.exec(url ?? "")?.[1];
  if (!filename) return url;
  const directory = join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await copyFile(join(source, "media", filename), join(directory, filename));
  return `/uploads/${filename}`;
}

const sourcePages = await readJson(join(source, "content.json"));
const published = await readJson(output);
let total = 0;
for (const [key, record] of Object.entries(sourcePages)) {
  if (!record.published) continue;
  const page = structuredClone(record.published);
  for (const section of Object.values(page.images ?? {})) {
    for (const image of Object.values(section)) {
      if (image.url) image.url = await exportImage(image.url);
    }
  }
  if (page.seo?.socialImage) page.seo.socialImage = await exportImage(page.seo.socialImage);
  published[key] = page;
  total++;
}
await writeFile(output, JSON.stringify(published, null, 2) + "\n");
console.log(`Exported published edits for ${total} page(s).`);
