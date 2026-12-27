const localHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;
const localAddresses = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

export function isLocalAdmin(req, write = false) {
  const host = req.headers.host ?? "";
  if (process.env.VERCEL || !localHost.test(host) || !localAddresses.has(req.socket.remoteAddress)) return false;
  if (req.headers["x-forwarded-host"] && req.headers["x-forwarded-host"] !== host) return false;
  if (!write) return true;
  return req.headers.origin === `http://${host}` || req.headers.origin === `https://${host}`;
}
