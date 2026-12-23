/* Shared inline email submission: keep client details until acceptance is confirmed. */
(() => {
  'use strict';
  let confirmation;
  function showConfirmation(trigger, message) {
    if (!confirmation) {
      confirmation = document.createElement('dialog');
      confirmation.className = 'enquiry-confirmation';
      confirmation.setAttribute('aria-labelledby', 'enquiry-confirmation-title');
      confirmation.setAttribute('aria-describedby', 'enquiry-confirmation-description');
      confirmation.innerHTML = `<div class="enquiry-confirmation-content">
        <span class="enquiry-confirmation-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></span>
        <h2 id="enquiry-confirmation-title">Thank you!</h2>
        <p id="enquiry-confirmation-description" aria-live="polite"></p>
        <button type="button" class="enquiry-confirmation-close" autofocus>Done</button>
      </div>`;
      document.body.append(confirmation);
      confirmation.querySelector('button').addEventListener('click', () => confirmation.close());
      confirmation.addEventListener('click', event => {
        const bounds = confirmation.getBoundingClientRect();
        if (event.target === confirmation && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) confirmation.close();
      });
      confirmation.addEventListener('close', () => {
        document.body.classList.remove('enquiry-confirmation-open');
        confirmation.returnTarget?.focus({ preventScroll: true });
      });
    }
    confirmation.querySelector('p').textContent = message;
    confirmation.returnTarget = trigger;
    document.body.classList.add('enquiry-confirmation-open');
    confirmation.showModal();
  }
  function leadEmail(data) {
    const lead = new FormData();
    const service = data.get('service') || data.get('interest') || 'Project enquiry';
    const client = data.get('name').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 70);
    lead.set('_subject', `New lead · ${service} · ${client}`);
    lead.set('_template', data.get('_template'));
    lead.set('_honey', data.get('_honey') || '');
    // FormSubmit uses the lowercase email field for Gmail replies.
    const details = [
      ['Client', data.get('name')],
      ['Company', data.get('company')],
      ['Website', data.get('website')],
      ['email', data.get('email')],
      ['Phone', data.get('phone')],
      ['Service', service],
      ['Budget', data.get('budget')],
      ['Message', data.get('message')]
    ];
    for (const [label, value] of details) {
      if (value?.trim()) lead.set(label, value.trim());
    }
    return lead;
  }

  function offerEmail(form, status) {
    const address = 'mohammedaadhilkp@gmail.com';
    const link = document.createElement('a');
    link.textContent = 'open an email draft';
    link.href = 'mailto:' + address;
    link.addEventListener('click', () => {
      const body = Array.from(new FormData(form))
        .filter(([name, value]) => !name.startsWith('_') && value)
        .map(([name, value]) => name[0].toUpperCase() + name.slice(1) + ': ' + value)
        .join('\r\n');
      link.href = 'mailto:' + address + '?subject=Portfolio%20enquiry&body=' + encodeURIComponent(body);
    });
    status.replaceChildren('Delivery is unconfirmed. Your message may already have arrived. If you need to follow up, ', link,
      ' and press Send, or email ' + address + ' directly.');
    status.style.overflowWrap = 'anywhere';
  }
  document.querySelectorAll('[data-email-enquiry]').forEach(form => {
    const counter = form.querySelector('.reach-count');
    if (counter) {
      const message = form.elements.message;
      const updateCount = () => { counter.textContent = message.value.length + '/' + message.maxLength; };
      message.addEventListener('input', updateCount);
      form.addEventListener('reset', () => requestAnimationFrame(updateCount));
      form.querySelector('[type="reset"]').addEventListener('click', () => {
        if (!sending) form.querySelector('[data-email-status]').replaceChildren();
      });
      updateCount();
    }
    let sending = false;
    form.addEventListener('submit', async event => {
      if (event.submitter?.value === 'whatsapp') return;
      event.preventDefault();
      if (sending || !form.reportValidity()) return;
      if (form.querySelector('[name="_honey"]')?.value) return;
      const button = event.submitter || form.querySelector('button[type="submit"]');
      const status = form.querySelector('[data-email-status]');
      const original = button.textContent;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 90000);
      sending = true;
      button.setAttribute('aria-disabled', 'true');
      button.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      const data = new FormData(form);
      status.textContent = 'Your enquiry is sending in the background.';
      if (typeof HTMLDialogElement !== 'undefined') showConfirmation(button, 'Your enquiry is sending in the background. You can keep browsing.');
      try {
        const isAudit = form.getAttribute('action') === '/api/audit';
        const endpoint = isAudit ? form.action : form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
        const response = await fetch(endpoint, {
          method: 'POST',
          body: isAudit ? new URLSearchParams(data) : leadEmail(data),
          keepalive: true,
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        const result = await response.json();
        if (!response.ok || ![true, 'true'].includes(result.success) ||
            /activat|confirm.*email/i.test(result.message || '')) {
          throw new Error('Delivery unconfirmed');
        }
        const current = new FormData(form);
        if (Array.from(data).every(([name, value]) => current.get(name) === value)) form.reset();
        status.textContent = 'Your enquiry has been submitted successfully.';
        if (confirmation?.open) confirmation.querySelector('p').textContent = 'Your enquiry was submitted. I’ll get back to you soon.';
      } catch {
        offerEmail(form, status);
        if (confirmation?.open) confirmation.close();
      } finally {
        clearTimeout(timeout);
        sending = false;
        button.removeAttribute('aria-disabled');
        button.textContent = original;
        form.removeAttribute('aria-busy');
      }
    });
  });
})();
