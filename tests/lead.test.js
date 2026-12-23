const test = require('node:test');
const assert = require('node:assert/strict');
const audit = require('../api/audit');
const project = require('../api/enquiry');
const base = { name: 'Test', email: 'test@example.com', message: 'More leads' };
const business = { ...base, company: 'Example', website: 'https://example.com' };

async function submit(t, handler, body, { contact = 201, email = 201 } = {}) {
  process.env.BREVO_API_KEY = 'mock';
  process.env.BREVO_SENDER_EMAIL = 'sender@example.com';
  process.env.BREVO_AUDIT_LIST_ID = '12';
  delete process.env.BREVO_PROJECT_LIST_ID;
  const calls = [];
  t.mock.method(global, 'fetch', async (url, options) => {
    calls.push({ url, ...JSON.parse(options.body) });
    const status = url.endsWith('/contacts') ? contact : email;
    return { status, ok: status < 300, json: async () => ({ messageId: 'mock' }) };
  });
  const result = await handler({ method: 'POST', headers: {}, body }, {
    setHeader() {},
    status(code) { return { json: data => ({ code, ...data }) }; }
  });
  return { ...result, calls };
}

test('audit saves contact to configured list and notifies only owner', async t => {
  const { success, calls: [contact, mail] } = await submit(t, audit, business);
  assert.ok(success);
  assert.deepEqual(contact, { url: 'https://api.brevo.com/v3/contacts', email: base.email, updateEnabled: true, listIds: [12] });
  assert.deepEqual(mail.to, [{ email: 'mohammedaadhilkp@gmail.com' }]);
  assert.equal(mail.replyTo.email, base.email);
  assert.ok(mail.textContent.includes(business.website));
});
for (const key of ['interest', 'service']) {
  test('existing project lead via ' + key, async t => {
    const { success, calls: [contact, mail] } = await submit(t, project,
      { ...base, [key]: 'SEO', budget: 'Small', phone: '123' }, { contact: 204 });
    assert.ok(success);
    assert.equal(contact.listIds, undefined);
    assert.match(mail.textContent, /Service: SEO\nBudget: Small\nPhone: 123/);
  });
}
test('contact failure still sends complete notification', async t => {
  const { success, calls } = await submit(t, audit, business, { contact: 403 });
  assert.ok(success);
  assert.match(calls[1].textContent, /sync failed/);
  assert.ok(calls[1].textContent.includes(base.message));
});
test('mail failure does not confirm success', async t => {
  const result = await submit(t, audit, business, { email: 401 });
  assert.equal(result.code, 502);
  assert.equal(result.success, false);
});
test('invalid data never reaches Brevo', async t => {
  const result = await submit(t, audit, { ...business, _honey: 'bot' });
  assert.equal(result.code, 400);
  assert.equal(result.calls.length, 0);
});

test('audit HTML escapes visitor content and keeps a plain text version', async t => {
  const { calls: [, mail] } = await submit(t, audit, {
    ...business, name: 'A & B', message: '<img src=x>\n{{contact.EMAIL}}'
  });
  assert.match(mail.htmlContent, /A &amp; B/);
  assert.match(mail.htmlContent, /&lt;img src=x&gt;<br>/);
  assert.doesNotMatch(mail.htmlContent, /<img|\{\{/);
  assert.match(mail.htmlContent, /mailto:test@example.com\?subject=Your%20business%20audit/);
  assert.ok(mail.textContent.includes('<img src=x>'));
});

test('project HTML includes service, budget, contact details and sync warning', async t => {
  const { calls: [, mail] } = await submit(t, project,
    { ...base, service: 'Ads', budget: 'Small', phone: '123' }, { contact: 403 });
  for (const value of ['Ads', 'Small', '123', 'Project details', 'sync failed', base.message])
    assert.ok(mail.htmlContent.includes(value));
});
