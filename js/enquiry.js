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
          status.textContent = 'Your enquiry has been submitted successfully.';
          showConfirmation(button);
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
