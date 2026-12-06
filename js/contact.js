(() => {
  const config = window.APPNEXA_CONFIG || {};

  function getEmailjsSettings() {
    const base = config.emailjs || {};
    const local = window.APPNEXA_EMAILJS || {};
    return {
      publicKey: String(local.publicKey || base.publicKey || '').trim(),
      serviceId: String(local.serviceId || base.serviceId || '').trim(),
      templateId: String(local.templateId || base.templateId || '').trim(),
    };
  }

  function isEmailjsReady(settings) {
    return Boolean(settings.publicKey && settings.serviceId && settings.templateId);
  }

  function fillSelect(select, options, placeholderText) {
    if (!select) return;
    const current = select.value;
    select.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = placeholderText || 'Select an option';
    placeholder.disabled = true;
    placeholder.selected = !current;
    select.appendChild(placeholder);

    (options || []).forEach((value) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = value;
      select.appendChild(opt);
    });

    if (current) select.value = current;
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

  function setSubmitting(button, busy) {
    if (!button) return;
    button.disabled = busy;
    button.classList.toggle('is-loading', busy);
    button.setAttribute('aria-busy', busy ? 'true' : 'false');
    button.textContent = busy ? 'Sending inquiry…' : 'Send Inquiry';
  }

  function formatSubmittedAt(date) {
    try {
      return new Intl.DateTimeFormat('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Karachi',
      }).format(date);
    } catch (err) {
      return date.toISOString();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    fillSelect(document.getElementById('projectType'), config.projectTypes, 'Select project type');
    fillSelect(document.getElementById('budget'), config.budgetRanges, 'Select budget range (optional)');

    const note = document.getElementById('form-note');
    const submitBtn = form.querySelector('button[type="submit"]');
    let sending = false;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (sending) return;

      const name = form.fullName.value.trim();
      const email = form.email.value.trim();
      const phone = (form.phone && form.phone.value.trim()) || '';
      const projectType = form.projectType.value;
      const budget = form.budget.value || 'Not specified';
      const description = form.description.value.trim();

      if (!name || !email || !projectType || !description) {
        setNote(note, 'Please complete the required fields before sending.', 'is-error');
        return;
      }

      if (!isValidEmail(email)) {
        setNote(note, 'Please enter a valid email address.', 'is-error');
        return;
      }

      const settings = getEmailjsSettings();
      if (!isEmailjsReady(settings)) {
        setNote(
          note,
          'The inquiry form is not connected yet. Please chat with us on WhatsApp, or add your EmailJS Public Key, Service ID and Template ID in js/config.js.',
          'is-error'
        );
        return;
      }

      if (!window.emailjs || typeof window.emailjs.send !== 'function') {
        setNote(note, 'Email service could not load. Please try again or contact us on WhatsApp.', 'is-error');
        return;
      }

      sending = true;
      setSubmitting(submitBtn, true);
      setNote(note, 'Sending your inquiry…', '');

      const templateParams = {
        customer_name: name,
        customer_email: email,
        phone_number: phone || 'Not provided',
        project_type: projectType,
        budget_range: budget,
        project_description: description,
        submitted_at: formatSubmittedAt(new Date()),
        to_email: config.email || '',
      };

      try {
        window.emailjs.init({ publicKey: settings.publicKey });
        await window.emailjs.send(settings.serviceId, settings.templateId, templateParams);
        form.reset();
        fillSelect(document.getElementById('projectType'), config.projectTypes, 'Select project type');
        fillSelect(document.getElementById('budget'), config.budgetRanges, 'Select budget range (optional)');
        setNote(
          note,
          'Thank you. Your inquiry has been sent. We will get back to you shortly.',
          'is-success'
        );
      } catch (error) {
        const detail = error && (error.text || error.message);
        setNote(
          note,
          detail
            ? `We could not send your inquiry (${detail}). Please try again or chat with us on WhatsApp.`
            : 'We could not send your inquiry. Please try again or chat with us on WhatsApp.',
          'is-error'
        );
      } finally {
        sending = false;
        setSubmitting(submitBtn, false);
      }
    });
  });
})();
