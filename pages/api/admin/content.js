import { isLocalAdmin } from "../../../content/admin-access";
import { saveContent } from "../../../content/admin-store";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!isLocalAdmin(req, req.method === "POST")) return res.status(404).end();
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  const { key, content, action, revision } = req.body ?? {};
  if (!["draft", "publish"].includes(action)) return res.status(400).json({ error: "Choose Save draft or Publish." });
  let saved;
  try {
    saved = await saveContent(key, content, action === "publish", revision);
  } catch (error) {
    const status = error.statusCode ?? (error.code ? 500 : 400);
    return res.status(status).json({ error: status === 500 ? "Couldn’t save to local storage." : error.message });
  }
  if (action === "publish" && process.env.NODE_ENV === "production") {
    const paths = saved.path === "/" ? ["/", "/about"] : [saved.path.replace(/\/$/, "")];
    await Promise.allSettled(paths.map((path) => res.revalidate(path)));
  }
  return res.status(200).json(saved.record);
}
