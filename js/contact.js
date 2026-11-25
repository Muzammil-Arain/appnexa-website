(() => {
  const config = window.APPNEXA_CONFIG || {};

  function fillSelect(select, options) {
    if (!select) return;
    select.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select an option';
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);

    (options || []).forEach((value) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = value;
      select.appendChild(opt);
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setNote(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove('is-error', 'is-success');
    if (type) el.classList.add(type);
  }

  function buildMailto({ name, email, projectType, budget, description }) {
    const to = config.email || 'hello@example.com';
    const subject = encodeURIComponent(`Project inquiry from ${name} — APPNEXA`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        `Budget Range: ${budget}`,
        '',
        'Project Description:',
        description,
        '',
        '— Sent via APPNEXA website inquiry form',
      ].join('\n')
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    fillSelect(document.getElementById('projectType'), config.projectTypes);
    fillSelect(document.getElementById('budget'), config.budgetRanges);

    const note = document.getElementById('form-note');

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.fullName.value.trim();
      const email = form.email.value.trim();
      const projectType = form.projectType.value;
      const budget = form.budget.value;
      const description = form.description.value.trim();

      if (!name || !email || !projectType || !budget || !description) {
        setNote(note, 'Please complete all fields before sending.', 'is-error');
        return;
      }

      if (!isValidEmail(email)) {
        setNote(note, 'Please enter a valid email address.', 'is-error');
        return;
      }

      const mailto = buildMailto({ name, email, projectType, budget, description });
      setNote(
        note,
        'Opening your email app with a prefilled inquiry…',
        'is-success'
      );
      window.location.href = mailto;
    });
  });
})();
