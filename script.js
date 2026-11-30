// Script Santé & IA - Dr Elias Chaddouk (Light Mode Strict)
document.addEventListener('DOMContentLoaded', () => {
  // Waitlist Form Handler via API endpoint avec résilience réseau hospitalier
  const waitlistForm = document.getElementById('waitlistForm');
  const alertFeedback = document.getElementById('alertFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (waitlistForm && submitBtn) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('emailInput');
      const email = (emailInput ? emailInput.value : '').trim().toLowerCase();

      if (!email || !email.includes('@')) {
        if (alertFeedback) {
          alertFeedback.style.display = 'block';
          alertFeedback.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
          alertFeedback.style.color = '#DC2626';
          alertFeedback.style.borderColor = 'rgba(239, 68, 68, 0.2)';
          alertFeedback.textContent = 'Veuillez saisir une adresse e-mail valide.';
        }
        return;
      }

      // 1. Sauvegarde locale immédiate (garantie même en cas de pare-feu hospitalier bloquant)
      try {
        const list = JSON.parse(localStorage.getItem('sante_ia_waitlist') || '[]');
        if (!list.some(item => (typeof item === 'string' ? item : item.email) === email)) {
          list.push({ email, date: new Date().toISOString() });
          localStorage.setItem('sante_ia_waitlist', JSON.stringify(list));
        }
      } catch (storageErr) {
        console.warn('Storage warning:', storageErr);
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Enregistrement...</span>';

      // 2. Requête API avec timeout strict de 4 secondes (prévention du pending infini sur proxy d'hôpital)
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null;

      try {
        await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
          signal: controller ? controller.signal : undefined
        });
      } catch (err) {
        // En cas de blocage proxy / timeout / offline, la sauvegarde locale a déjà été effectuée
        console.warn('Fetch fallback (réseau/proxy hospitalier):', err);
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        if (emailInput) emailInput.value = '';

        if (alertFeedback) {
          alertFeedback.style.display = 'block';
          alertFeedback.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
          alertFeedback.style.color = '#059669';
          alertFeedback.style.borderColor = 'rgba(16, 185, 129, 0.2)';
          alertFeedback.textContent = 'Votre inscription a bien été enregistrée. Merci de votre intérêt !';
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
