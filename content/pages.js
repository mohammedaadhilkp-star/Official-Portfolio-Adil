import catalog from "./portfolio-fields.json";
import defaults from "./portfolio-defaults.json";

export const routes = { index: "/", services: "/services/", work: "/work", blog: "/blog", contact: "/contact" };
export const managedPages = Object.keys(routes).map((key) => ({
  key,
  path: routes[key],
  ...catalog[key],
  defaults: defaults[key],
}));

export const seoFields = {
  title: "SEO title",
  description: "Meta description",
  canonical: "Canonical URL",
  socialTitle: "Social sharing title",
  socialDescription: "Social sharing description",
  socialImageAlt: "Sharing image alt text",
  robots: "Search indexing",
  snippet: "Google snippet setting",
  structuredData: "Structured data (JSON-LD)",
};
