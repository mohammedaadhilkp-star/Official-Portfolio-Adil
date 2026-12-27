export function usesSupabase() {
  return Boolean(process.env.SUPABASE_URL);
}

export function supabaseRequest(path, { auth = false, token, headers, ...options } = {}) {
  const key = auth ? process.env.SUPABASE_PUBLISHABLE_KEY : process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error("Supabase credentials are missing.");
  return fetch(new URL(path, process.env.SUPABASE_URL), {
    ...options,
    cache: "no-store",
    headers: { apikey: key, ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
    signal: AbortSignal.timeout(10000),
  });
}

export async function saveHostedMedia(name, bytes, type) {
  const response = await supabaseRequest(`/storage/v1/object/portfolio-media/${name}`, {
    method: "POST", body: bytes, headers: { "Content-Type": type },
  });
  if (!response.ok) throw new Error("Couldn’t upload to Supabase Storage.");
}
