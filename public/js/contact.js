/* Dedicated contact page: navigation, text reveal and email enquiries and reviewed WhatsApp drafts. */
(() => {
  'use strict';
  const header = document.querySelector('.floating-header');
  const toggle = document.querySelector('.mobile-toggle');
  const navigation = document.querySelector('.nav-pill-track');
  const updateHeader = () => header.classList.toggle('is-scrolled', scrollY > 20);
  addEventListener('scroll', updateHeader, { passive: true }); updateHeader();
  function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
  });
  document.querySelector('.menu-backdrop').addEventListener('click', closeMenu);
  navigation.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Scroll text entrances are shared through text-fx.js.

  const enquiry = document.getElementById('project-enquiry');
  document.getElementById('enquiry-whatsapp').hidden = false;
  enquiry.addEventListener('submit', event => {
    // Email uses a regular POST, including provider validation and confirmation.
    // Only the separate WhatsApp action opens a message draft.
    if (event.submitter?.value !== 'whatsapp') return;
    event.preventDefault();
    if (!enquiry.reportValidity()) return;
    const data = new FormData(enquiry);
    const message = ['Hi Adil, I’d like to discuss a project.', '',
      `Name: ${data.get('name')}`, `Email: ${data.get('email')}`,
      `Company: ${data.get('company') || 'Not specified'}`, `Phone: ${data.get('phone') || 'Not specified'}`,
      `Service: ${data.get('service')}`, `Budget: ${data.get('budget')}`, '', String(data.get('message'))].join('\n');
    showDraft('enquiry-feedback', `https://wa.me/917736735421?text=${encodeURIComponent(message)}`, 'WhatsApp');
  });

  function showDraft(id, url, destination) {
    const status = document.getElementById(id);
    status.replaceChildren(document.createTextNode(`Your draft is ready. Review and send it in ${destination}. `));
    const link = document.createElement('a'); link.href = url; link.textContent = `Open ${destination} again`;
    if (destination !== 'email app') { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    status.append(link);
    if (destination === 'email app') location.href = url;
    else window.open(url, '_blank', 'noopener,noreferrer');
  }
})();
