(() => {
  'use strict';
  document.querySelectorAll('[data-open-link]').forEach(button => {
    button.addEventListener('click', () => {
      window.location.assign(button.dataset.openLink);
    });
  });
  const draftForm = document.querySelector('#contact-draft');
  if (draftForm) {
    draftForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!draftForm.reportValidity()) return;
      const values = new FormData(draftForm);
      const name = String(values.get('user_name') || '').trim();
      const email = String(values.get('user_email') || '').trim();
      const message = String(values.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply email: ${email}`);
      document.querySelector('#contact-draft-status').textContent = 'Your email app should open with a draft. Review it and send it there. If it does not open, email mohammed.tamer06@gmail.com directly.';
      window.location.href = `mailto:mohammed.tamer06@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
