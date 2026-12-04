/* Shared inline email submission: keep client details until acceptance is confirmed. */
(() => {
  'use strict';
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
      const timeout = setTimeout(() => controller.abort(), 20000);
      sending = true;
      button.disabled = true;
      button.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      form.querySelectorAll('.form-status').forEach(el => { el.style.display = 'none'; });
      status.textContent = 'Sending your enquiry…';
      try {
        const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        const result = await response.json();
        if (/activat|confirm.*email/i.test(result.message || '')) {
          status.textContent = 'Email setup is awaiting activation. Please contact me on WhatsApp for now.';
        } else if (response.ok && (result.success === true || result.success === 'true')) {
          form.reset();
          status.textContent = 'Thank you! Your enquiry was accepted. I’ll get back to you soon.';
        } else {
          status.textContent = 'Your enquiry could not be sent. Your details are still here. Please try again or contact me on WhatsApp.';
        }
      } catch (error) {
        status.textContent = error.name === 'AbortError'
          ? 'Sending is taking longer than expected; delivery is unconfirmed. Your details are still here. Please contact me on WhatsApp.'
          : 'Connection problem. Your details are still here. Please try again or contact me on WhatsApp.';
      } finally {
        clearTimeout(timeout);
        sending = false;
        button.disabled = false;
        button.textContent = original;
        form.removeAttribute('aria-busy');
      }
    });
  });
})();
