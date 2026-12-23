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
