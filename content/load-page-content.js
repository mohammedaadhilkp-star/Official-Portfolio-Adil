import { usesSupabase } from "./supabase";
import { readContent } from "./admin-store";
import publishedSnapshot from "./published.json";

export async function loadPageContent(page) {
  const content = process.env.VERCEL && !usesSupabase() ? {} : await readContent();
  return { props: { content: content[page]?.published ?? publishedSnapshot[page] ?? null }, revalidate: 1 };
}
