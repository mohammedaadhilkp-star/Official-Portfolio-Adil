const limits = { name: 100, email: 160, message: 3000, company: 150, website: 2048,
  phone: 40, service: 160, interest: 160, budget: 100 };

function parseLead(body, audit) {
  if (!body || body._honey) return;
  const lead = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = body[key] ?? '';
    if (typeof value !== 'string' || value.length > limit) return;
    if (key !== 'message' && /[\r\n]/.test(value)) return;
    lead[key] = value.trim();
  }
  if (!lead.name || !lead.message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(lead.email)) return;
  if (audit) {
    if (!lead.company || !/^https?:\/\//i.test(lead.website)) return;
    try { new URL(lead.website); } catch { return; }
  } else if (!lead.service && !lead.interest) return;
  return lead;
}

function brevo(path, payload) {
  return fetch('https://api.brevo.com/v3/' + path, {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify(payload)
  });
}

async function saveContact(lead, audit) {
  const list = Number(audit ? process.env.BREVO_AUDIT_LIST_ID : process.env.BREVO_PROJECT_LIST_ID);
  // Email is the only identifier. Never overwrite existing names or subscription settings.
  const contact = { email: lead.email, updateEnabled: true };
  if (Number.isSafeInteger(list) && list > 0) contact.listIds = [list];
  try {
    const result = await brevo('contacts', contact);
    if (result.ok) return true;
    console.error('Brevo contact sync failed', result.status);
  } catch {
    console.error('Brevo contact sync unavailable');
  }
  return false;
}

module.exports = function leadHandler(audit) {
  return async (req, res) => {
    const fail = status => res.status(status).json({ success: false });
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return fail(405);
    }
    if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
    const lead = parseLead(req.body, audit);
    if (!lead) return fail(400);
    if (!process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL) return fail(503);

    const saved = await saveContact(lead, audit);
    const details = audit
      ? ['Business: ' + lead.company, 'Website: ' + lead.website]
      : ['Service: ' + (lead.service || lead.interest), 'Budget: ' + (lead.budget || 'Unspecified'),
         lead.company && 'Company: ' + lead.company, lead.phone && 'Phone: ' + lead.phone];
    const subject = audit ? 'Free business audit request' : 'New project enquiry';
    try {
      const result = await brevo('smtp/email', {
        sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Adil KP Portfolio' },
        to: [{ email: 'mohammedaadhilkp@gmail.com' }],
        replyTo: { email: lead.email },
        subject: subject + ' — ' + lead.name,
        tags: [audit ? 'business-audit' : 'project-enquiry'],
        textContent: [
          ...(saved ? [] : ['Brevo contact sync failed. Save this lead manually.', '']),
          'Name: ' + lead.name, 'Email: ' + lead.email, ...details.filter(Boolean),
          '', audit ? 'Business goals:' : 'Project details:', lead.message
        ].join('\n')
      });
      if (!result.ok || !(await result.json()).messageId) return fail(502);
      return res.status(200).json({ success: true });
    } catch {
      return fail(502);
    }
  };
};
