import { isAdminOrigin, sessionCookie } from "../../../content/admin-access";
import { supabaseRequest, usesSupabase } from "../../../content/supabase";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!usesSupabase() || !isAdminOrigin(req)) return res.status(404).end();
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (req.body?.action === "logout") {
    res.setHeader("Set-Cookie", sessionCookie("", 0));
    return res.redirect(303, "/site-admin");
  }
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || email.length > 254 || password.length > 1024) {
    return res.status(400).json({ error: "Enter your email and password." });
  }
  try {
    const response = await supabaseRequest("/auth/v1/token?grant_type=password", {
      auth: true,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
    });
    if (response.status === 429) return res.status(429).json({ error: "Too many attempts. Try again later." });
    if (response.status >= 500) throw new Error("Auth unavailable.");
    if (response.ok) {
      const session = await response.json();
      if (session.user.id === process.env.SUPABASE_ADMIN_USER_ID) {
        res.setHeader("Set-Cookie", sessionCookie(session.access_token, session.expires_in));
        return res.status(204).end();
      }
    }
    return res.status(401).json({ error: "Sign-in failed. Check your admin email and password." });
  } catch {
    return res.status(503).json({ error: "Sign-in is temporarily unavailable." });
  }
}
