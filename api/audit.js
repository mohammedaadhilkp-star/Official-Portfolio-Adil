// Vercel server-side endpoint. The visitor can never choose the recipient or sender.
module.exports = async function audit(req, res) {
  const fail = status => res.status(status).json({ success: false });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405);
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  const data = req.body || {};
  const fields = ['name', 'email', 'company', 'website', 'message'];
  if (data._honey || fields.some(key => typeof data[key] !== 'string')) return fail(400);
  const [name, email, company, website, message] = fields.map(key => data[key].trim());
  if (!name || !company || !message || name.length > 100 || company.length > 150 ||
      email.length > 160 || website.length > 2048 || message.length > 3000 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      [name, company, website].some(value => /[\r\n]/.test(value))) return fail(400);
  try {
    if (!['http:', 'https:'].includes(new URL(website).protocol)) return fail(400);
  } catch {
    return fail(400);
  }

  const { BREVO_API_KEY, BREVO_SENDER_EMAIL } = process.env;
  if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL) return fail(503);
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        sender: { email: BREVO_SENDER_EMAIL, name: 'Adil KP Portfolio' },
        to: [{ email: 'mohammedaadhilkp@gmail.com' }],
        replyTo: { email },
        subject: 'Free business audit request',
        textContent: [
          'Name: ' + name, 'Email: ' + email, 'Business: ' + company,
          'Website: ' + website, '', 'Business goals:', message
        ].join('\n')
      })
    });
    if (!response.ok || !(await response.json()).messageId) return fail(502);
    return res.status(200).json({ success: true });
  } catch {
    return fail(502);
  }
};
