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

  const booking = document.getElementById('consultation-request');
  const date = document.getElementById('booking-date');
  const time = document.getElementById('booking-time');
  const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  date.min = todayIST();
  const clearDateError = () => { date.setCustomValidity(''); time.setCustomValidity(''); };
  date.addEventListener('input', clearDateError); time.addEventListener('change', clearDateError);
  booking.addEventListener('submit', event => {
    event.preventDefault(); clearDateError(); date.min = todayIST();
    const [clock, meridiem] = time.value.split(' ');
    if (date.value && clock && meridiem) {
      let [hours, minutes] = clock.split(':').map(Number); hours = hours % 12 + (meridiem === 'PM' ? 12 : 0);
      const requested = new Date(`${date.value}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00+05:30`);
      if (requested <= new Date()) time.setCustomValidity('Please choose a future date and time in IST.');
    }
    if (!booking.reportValidity()) return;
    const data = new FormData(booking);
    const message = ['Hi Adil, I’d like to request a 30-minute consultation.', '', `Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Preferred date: ${data.get('date')}`, `Preferred time: ${data.get('time')} IST (UTC+05:30)`, `Topic: ${data.get('topic') || 'Discuss my project and goals'}`, '', 'Please confirm whether this time is available and share the call details.'].join('\n');
    showDraft('booking-feedback', `https://wa.me/917736735421?text=${encodeURIComponent(message)}`, 'WhatsApp');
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
