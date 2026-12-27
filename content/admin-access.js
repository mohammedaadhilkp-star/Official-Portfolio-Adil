import { supabaseRequest, usesSupabase } from "./supabase";

const localHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;
const localAddresses = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

export function isLocalAdmin(req, write = false) {
  const host = req.headers.host ?? "";
  if (process.env.VERCEL || !localHost.test(host) || !localAddresses.has(req.socket.remoteAddress)) return false;
  if (req.headers["x-forwarded-host"] && req.headers["x-forwarded-host"] !== host) return false;
  if (!write) return true;
  return req.headers.origin === `http://${host}` || req.headers.origin === `https://${host}`;
}

export const adminCookie = "portfolio_admin_session";

export function isAdminOrigin(req) {
  return Boolean(process.env.PORTFOLIO_ADMIN_ORIGIN && req.headers.origin === process.env.PORTFOLIO_ADMIN_ORIGIN);
}

export function sessionCookie(token, lifetime) {
  const secure = process.env.PORTFOLIO_ADMIN_ORIGIN?.startsWith("https:") ? "; Secure" : "";
  return `${adminCookie}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${lifetime}${secure}`;
}

export async function getHostedAdmin(token) {
  if (!token || !process.env.SUPABASE_ADMIN_USER_ID) return false;
  const response = await supabaseRequest("/auth/v1/user", { auth: true, token });
  return response.ok && (await response.json()).id === process.env.SUPABASE_ADMIN_USER_ID.trim();
}

export async function canEdit(req) {
  if (!usesSupabase()) return isLocalAdmin(req, true);
  return isAdminOrigin(req) && getHostedAdmin(req.cookies[adminCookie]);
}
