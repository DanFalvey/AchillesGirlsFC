// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Scroll fade-in observer
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// FA Full Time tabs (team pages)
const tabs = document.querySelectorAll('.fa-tab');
const panels = document.querySelectorAll('.fa-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.panel);
    if (target) target.classList.add('active');
  });
});

// Contact form (Formspree)
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const data = new FormData(contactForm);
    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
      } else {
        btn.textContent = 'Error — please try again';
        btn.disabled = false;
      }
    } catch {
      btn.textContent = 'Error — please try again';
      btn.disabled = false;
    }
  });
}

// Active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === currentPage) a.classList.add('active');
});


// Pre-select the enquiry topic from ?team=... (e.g. index.html?team=girls-united#contact)
const teamSelect = document.getElementById('team');
const teamParam = new URLSearchParams(window.location.search).get('team');
if (teamSelect && teamParam) teamSelect.value = teamParam;

// Promo video: autoplay muted, pause when off-screen, optional sound
document.querySelectorAll('.promo-video').forEach(video => {
  const btn = video.parentElement.querySelector('.promo-sound');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    // Don't autoplay for people who ask their device to reduce motion
    video.removeAttribute('autoplay');
    video.pause();
    video.controls = true;
    if (btn) btn.hidden = true;
    return;
  }

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.25 }).observe(video);

  if (btn) {
    btn.addEventListener('click', () => {
      video.muted = !video.muted;
      btn.textContent = video.muted ? 'Tap for sound' : 'Mute';
      btn.setAttribute('aria-pressed', String(!video.muted));
    });
  }
});
