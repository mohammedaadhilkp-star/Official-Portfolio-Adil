/* Shared inline email submission: keep client details until acceptance is confirmed. */
(() => {
  'use strict';
  let confirmation;
  function showConfirmation(trigger) {
    if (!confirmation) {
      confirmation = document.createElement('dialog');
      confirmation.className = 'enquiry-confirmation';
      confirmation.setAttribute('aria-labelledby', 'enquiry-confirmation-title');
      confirmation.setAttribute('aria-describedby', 'enquiry-confirmation-description');
      confirmation.innerHTML = `<div class="enquiry-confirmation-content">
        <span class="enquiry-confirmation-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></span>
        <h2 id="enquiry-confirmation-title">Thank you!</h2>
        <p id="enquiry-confirmation-description">Your enquiry has been submitted successfully. I’ll get back to you soon.</p>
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
        confirmation.returnTarget?.focus();
      });
    }
    confirmation.returnTarget = trigger;
    document.body.classList.add('enquiry-confirmation-open');
    confirmation.showModal();
  }
  function offerEmail(form, status) {
    const address = 'mohammedaadhilkp@gmail.com';
    const link = document.createElement('a');
    link.textContent = 'open an email draft';
    link.style.textDecoration = 'underline';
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
      const pending = setTimeout(() => {
        button.textContent = 'Awaiting confirmation…';
        status.textContent = 'You can keep browsing. We’re waiting for confirmation. Please don’t send the same enquiry again.';
      }, 3500);
      const timeout = setTimeout(() => controller.abort(), 90000);
      sending = true;
      button.disabled = true;
      button.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      const data = new FormData(form);
      status.textContent = 'Sending your enquiry…';
      try {
        const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          body: data,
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
        if (form.getBoundingClientRect().bottom > 0 && form.getBoundingClientRect().top < innerHeight &&
            !document.hidden && !document.querySelector('dialog[open]')) showConfirmation(button);
      } catch {
        offerEmail(form, status);
      } finally {
        clearTimeout(pending);
        clearTimeout(timeout);
        sending = false;
        button.disabled = false;
        button.textContent = original;
        form.removeAttribute('aria-busy');
      }
    });
  });
})();
