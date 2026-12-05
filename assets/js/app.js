/**
 * Bergmair.Digital - Formular, Mobile-Menue, Paket-Vorauswahl, Jahreszahl.
 * Animationen: siehe motion.js / motion.css.
 */

// ═══════════════════════════════════════════════════════════════════════════════
// CONTACT FORM HANDLING
// ═══════════════════════════════════════════════════════════════════════════════

(function() {
  'use strict';

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (!contactForm || !submitBtn) return;

  // Form submission handler
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const originalBtnText = submitBtn.innerText;
    
    // Button loading state
    submitBtn.innerText = 'Wird gesendet...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';


    const formData = new FormData(contactForm);

    try {
      const response = await fetch('https://formspree.io/f/mlgeozzr', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        contactForm.reset();
        window.location.href = './pages/success.html';
      } else {
        // Error handling
        alert('Hoppla! Da gab es ein Problem. Bitte versuchen Sie es erneut oder schreiben Sie direkt an kontakt@bergmair-digital.at.');
        resetButton();
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung oder schreiben Sie direkt an kontakt@bergmair-digital.at.');
      resetButton();
    }

    function resetButton() {
      submitBtn.innerText = originalBtnText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      
    }
  });

  // Input focus animations
  const formInputs = contactForm.querySelectorAll('input, textarea, select');
  
  formInputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.style.borderColor = '#f97316';
    });
    
    input.addEventListener('blur', function() {
      if (!this.value) this.style.borderColor = '';
    });
  });

})();


// ═══════════════════════════════════════════════════════════════════════════════
// NAVIGATION & ANFRAGE-HELFER
// ═══════════════════════════════════════════════════════════════════════════════

(function() {
  'use strict';

  // Mobiles Menü
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    const label = toggle.querySelector('.sr-only');

    const setOpen = (open) => {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Menü schließen' : 'Menü öffnen';
    };

    toggle.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Paket-Buttons wählen das passende Anliegen im Formular vor
  const select = document.getElementById('kategorie');

  if (select) {
    document.querySelectorAll('[data-package]').forEach(link => {
      link.addEventListener('click', () => {
        const option = Array.from(select.options).find(o => o.value === link.dataset.package);
        if (option) select.value = option.value;
      });
    });
  }

  // Aktuelles Jahr im Footer
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

})();
