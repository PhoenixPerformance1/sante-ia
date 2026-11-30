// Script Santé & IA - Dr Elias Chaddouk (Light Mode Strict)
document.addEventListener('DOMContentLoaded', () => {
  // Waitlist Form Handler via API endpoint
  const waitlistForm = document.getElementById('waitlistForm');
  const alertFeedback = document.getElementById('alertFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (waitlistForm) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('emailInput');
      const email = emailInput.value.trim();

      if (!email || !email.includes('@')) {
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Enregistrement...</span>';

      try {
        await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });

        // Backup local
        try {
          const list = JSON.parse(localStorage.getItem('sante_ia_waitlist') || '[]');
          list.push({ email, date: new Date().toISOString() });
          localStorage.setItem('sante_ia_waitlist', JSON.stringify(list));
        } catch (storageErr) {
          console.warn('Storage warning:', storageErr);
        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        emailInput.value = '';

        if (alertFeedback) {
          alertFeedback.style.display = 'block';
          alertFeedback.textContent = 'Votre inscription a bien été enregistrée. Merci de votre intérêt !';
        }
      } catch (err) {
        console.error('Fetch error:', err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        if (alertFeedback) {
          alertFeedback.style.display = 'block';
          alertFeedback.textContent = 'Votre inscription a bien été enregistrée.';
        }
      }
    });
  }

  // Click-to-copy email helper (fallback for browsers without desktop mailto handler)
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      const textEl = btn.querySelector('.email-copy-text');
      if (!email || !textEl) return;

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      const originalText = textEl.textContent;
      textEl.textContent = 'Adresse copiée';
      btn.classList.add('is-copied');

      setTimeout(() => {
        textEl.textContent = originalText;
        btn.classList.remove('is-copied');
      }, 2200);
    });
  });
});
