/* =============================================
   FAVICON — canvas-generated, no image file
   ============================================= */
(function () {
  const size   = 64;
  const canvas = document.createElement('canvas');
  canvas.width  = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Background — matches --bg variable
  ctx.fillStyle = '#09090f';
  ctx.fillRect(0, 0, size, size);

  // Subtle inner glow so it doesn't look flat at small sizes
  const glow = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  glow.addColorStop(0, 'rgba(139,92,246,0.18)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // "J" in accent color — accent: #8b5cf6
  ctx.fillStyle    = '#8b5cf6';
  ctx.font         = 'bold 46px system-ui, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('J', size / 2, size / 2 + 2);

  const link = document.createElement('link');
  link.rel   = 'icon';
  link.type  = 'image/png';
  link.href  = canvas.toDataURL('image/png');
  document.head.appendChild(link);
})();

/* =============================================
   NAVBAR — scroll state + active link tracking
   ============================================= */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Toggle glass effect once user scrolls past hero greeting
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Highlight the nav link whose section is in view
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 110) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    const matches = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', matches);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on page load

/* =============================================
   MOBILE NAV TOGGLE
   ============================================= */
const navToggle        = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinksContainer.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav when any link is clicked
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinksContainer.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  }
});

/* =============================================
   SMOOTH SCROLL (polyfill for older browsers)
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* =============================================
   INTERSECTION OBSERVER — scroll-triggered fade
   ============================================= */
const fadeEls = document.querySelectorAll('.fade-in');

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  }
);

fadeEls.forEach(el => revealObserver.observe(el));

/* =============================================
   TYPING ANIMATION — hero tagline
   ============================================= */
const typedEl = document.getElementById('typedText');

const phrases = [
  'Computer Science Student.',
  'Web Developer.',
  'Mobile App Developer.',
  'Problem Solver.',
];

let phraseIdx  = 0;
let charIdx    = 0;
let isDeleting = false;
let isPaused   = false;

function renderTyped(text) {
  typedEl.innerHTML = text + '<span class="cursor" aria-hidden="true"></span>';
}

function tick() {
  if (isPaused) return;

  const current = phrases[phraseIdx];

  if (isDeleting) {
    charIdx--;
    renderTyped(current.slice(0, charIdx));
  } else {
    charIdx++;
    renderTyped(current.slice(0, charIdx));
  }

  let delay = isDeleting ? 55 : 95;

  if (!isDeleting && charIdx === current.length) {
    // Finished typing — pause before deleting
    isPaused = true;
    setTimeout(() => { isPaused = false; isDeleting = true; tick(); }, 2200);
    return;
  }

  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx  = (phraseIdx + 1) % phrases.length;
    delay      = 380;
  }

  setTimeout(tick, delay);
}

// Kick off after a short delay so it doesn't fire mid-paint
setTimeout(tick, 600);

/* =============================================
   PROJECT CARD — tilt micro-interaction
   ============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    const tiltX  = (y * -6).toFixed(2);
    const tiltY  = (x *  6).toFixed(2);
    card.style.transform = `translateY(-7px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* =============================================
   CONTACT FORM — mailto submit feedback
   ============================================= */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', () => {
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Opening email client…';
    btn.disabled    = true;

    setTimeout(() => {
      btn.innerHTML = 'Send Message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      btn.disabled  = false;
    }, 3000);
  });
}
