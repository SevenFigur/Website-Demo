document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const footerText = document.querySelector('.site-footer p');
  if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML = `&copy; ${currentYear} Jonathan. Built with clean code &amp; business intent.`;
  }

  // 2. Active Navigation Link Highlighting on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--accent)';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // 3. Subtle Scroll Reveal Animation (respects reduced-motion)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('.card, .project-card, .about-box');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.55s ease, transform 0.55s ease, border-color 0.3s ease';
      observer.observe(el);
    });
  }

  // 4. Contact Form Handling
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    const statusMessage = contactForm.querySelector('#form-status');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();
      const contactMethod = contactForm.querySelector('#contact-method').value;

      if (!name || !email || !message) {
        statusMessage.textContent = 'Please fill in all fields before sending.';
        statusMessage.hidden = false;
        return;
      }

      const body = `New portfolio inquiry\n\nName: ${name}\nEmail: ${email}\n\nProject details:\n${message}`;
      const destination = contactMethod === 'whatsapp'
        ? `https://wa.me/233256651742?text=${encodeURIComponent(body)}`
        : `mailto:dottjonathansenanu@gmail.com?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
      const destinationName = contactMethod === 'whatsapp' ? 'WhatsApp' : 'your email app';
      const openLink = document.createElement('a');

      openLink.href = destination;
      openLink.textContent = contactMethod === 'whatsapp' ? 'Open WhatsApp to send your message' : 'Open an email draft to send your message';
      if (contactMethod === 'whatsapp') {
        openLink.target = '_blank';
        openLink.rel = 'noopener noreferrer';
      }

      statusMessage.replaceChildren(
        document.createTextNode(`Thanks, ${name}! Your message is ready. Open ${destinationName} and confirm sending it.`),
        document.createElement('br'),
        openLink
      );
      statusMessage.hidden = false;
    });
  }
});