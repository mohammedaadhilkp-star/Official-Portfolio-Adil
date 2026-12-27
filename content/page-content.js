import defaults from "./portfolio-defaults.json";
import catalog from "./portfolio-fields.json";
import { canonicalFor } from "./canonical";

function fieldAt(fields, key) {
  const [section, name] = key.split(".");
  return fields?.[section]?.[name];
}

export function structuredDataHtml(override, fallback) {
  let data = fallback;
  if (override) {
    try {
      const parsed = JSON.parse(override);
      if (parsed && typeof parsed === "object") data = parsed;
    } catch {
      // Keep the existing structured data if a manually imported value is invalid.
    }
  }
  return data ? JSON.stringify(data).replaceAll("<", "\\u003c") : null;
}

export function pageContent(content, page) {
  const sections = defaults[page]?.sections;
  const seo = { ...content?.seo, canonical: canonicalFor(content?.seo?.canonical, catalog[page]?.seo.canonical) };
  if (seo.socialImage?.startsWith("/") && catalog[page]) {
    seo.socialImage = new URL(seo.socialImage, catalog[page].seo.canonical).href;
  }
  return {
    text(key, fallback) {
      const [section, name] = key.split(".");
      fallback ??= sections?.[section]?.text?.[name]?.value ?? "";
      const copy = fieldAt(content?.copy, key);
      const value = typeof copy === "string" ? copy.trim() : "";
      if (!value) return fallback;
      return fallback.replace(/\S[\s\S]*\S|\S/, () => value);
    },
    image(key, fallback) {
      const [section, name] = key.split(".");
      fallback ??= sections?.[section]?.images?.[name]?.src;
      return fieldAt(content?.images, key)?.url ?? fallback;
    },
    imageAlt(key, fallback) {
      const [section, name] = key.split(".");
      fallback ??= sections?.[section]?.images?.[name]?.alt ?? "";
      return fieldAt(content?.images, key)?.alt ?? fallback;
    },
    link(key) {
      const [section, name] = key.split(".");
      return fieldAt(content?.links, key) ?? sections?.[section]?.links?.[name]?.value;
    },
    seo,
  };
}
