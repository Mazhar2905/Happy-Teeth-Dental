/* ═══════════════════════════════════
   script.js – Happy Teeth Dental Clinic
═══════════════════════════════════ */

'use strict';

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

// ── Hamburger / mobile menu ──
const hamburger = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translateY(7px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ── Active nav link on scroll ──
function updateActiveNav() {
  const sections = ['home','about','services','gallery','testimonials','contact'];
  const navIds = ['nav-home','nav-about','nav-services','nav-gallery','nav-testimonials','nav-contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  navIds.forEach((navId, i) => {
    const link = document.getElementById(navId);
    if (link) {
      link.classList.toggle('active', sections[i] === current);
    }
  });
}

// ── Animated floating particles ──
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#0ea5e9','#38bdf8','#06d6a0','#ffd166'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 5 + 2;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}
createParticles();

// ── Animated counter ──
function animateCounters() {
  const nums = document.querySelectorAll('.stat-num');
  nums.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const isFloat = String(target).includes('.');
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ── Intersection Observer for scroll reveals ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Trigger counters when hero stats come into view
      if (entry.target.id === 'hero-stats') {
        animateCounters();
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Add reveal class to elements
const revealEls = [
  'hero-badge','hero-title','hero-subtitle','hero-cta','hero-stats',
  'about-img-col','about-content',
  'about-highlights',
  'services-grid',
  'gallery-grid',
  'why-content','why-img-col',
  'testimonials-grid',
  'contact-grid',
  'appt-wrapper',
  'footer-grid',
];
revealEls.forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('reveal');
    observer.observe(el);
  }
});

// Also reveal service cards and testi cards with stagger
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.classList.add('reveal');
  card.style.transitionDelay = `${i * 0.07}s`;
  observer.observe(card);
});
document.querySelectorAll('.testi-card').forEach((card, i) => {
  card.classList.add('reveal');
  card.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(card);
});
document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.classList.add('reveal');
  item.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(item);
});
document.querySelectorAll('.contact-card').forEach((card, i) => {
  card.classList.add('reveal');
  card.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(card);
});

// ── Announcement strip duplicate for seamless loop ──
const stripInner = document.querySelector('.strip-inner');
if (stripInner) {
  stripInner.innerHTML += stripInner.innerHTML;
}

// ── Appointment form submission ──
function handleFormSubmit(event) {
  event.preventDefault();
  const btn = document.getElementById('btn-form-submit');
  const success = document.getElementById('form-success');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  // Simulate form submission
  setTimeout(() => {
    success.classList.remove('hidden');
    btn.textContent = '✅ Request Sent!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    event.target.reset();
  }, 1500);
}

// ── Smooth scroll for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Hero title typing effect subtle glow ──
const heroTitle = document.getElementById('hero-title');
if (heroTitle) {
  setTimeout(() => {
    heroTitle.style.textShadow = '0 0 60px rgba(14,165,233,0.3)';
  }, 800);
}

// ── Service cards hover sound effect (optional visual feedback) ──
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.zIndex = '2';
  });
  card.addEventListener('mouseleave', () => {
    card.style.zIndex = '';
  });
});

console.log('%c🦷 Happy Teeth Dental Clinic', 'color: #0ea5e9; font-size: 18px; font-weight: bold;');
console.log('%cWebsite built with ❤️ | Dr. Mrunal Kale | +91 95270 35789', 'color: #06d6a0; font-size: 12px;');
