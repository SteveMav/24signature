// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.page-loader')?.classList.add('hidden');
  }, 500);
});

// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== ACTIVE NAV LINK =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => revealObserver.observe(el));

// ===== TESTIMONIALS SLIDER =====
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.slider-dot');

function showTestimonial(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  if (testimonials[index]) {
    testimonials[index].classList.add('active');
    dots[index]?.classList.add('active');
    currentTestimonial = index;
  }
}

dots.forEach((dot, i) => dot.addEventListener('click', () => showTestimonial(i)));
if (testimonials.length > 0) {
  setInterval(() => {
    showTestimonial((currentTestimonial + 1) % testimonials.length);
  }, 5000);
}

// ===== MENU TABS =====
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const category = tab.dataset.category;
    document.querySelectorAll('.menu-card').forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.5s';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== RESERVATION FORM =====
const reservationForm = document.getElementById('reservationForm');
reservationForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(reservationForm);
  const data = Object.fromEntries(formData);
  
  // Build WhatsApp message
  const msg = `Bonjour 24 Signature! Je souhaite réserver:\n` +
    `📅 Date: ${data.date}\n⏰ Heure: ${data.time}\n` +
    `👥 Personnes: ${data.guests}\n👤 Nom: ${data.name}\n` +
    `📧 Email: ${data.email}\n📝 Notes: ${data.message || 'Aucune'}`;
  
  const whatsappUrl = `https://wa.me/243961030249?text=${encodeURIComponent(msg)}`;
  window.open(whatsappUrl, '_blank');
  
  // Show success
  const btn = reservationForm.querySelector('.btn-submit');
  const original = btn.textContent;
  btn.textContent = '✓ Redirection WhatsApp...';
  btn.style.background = '#4CAF50';
  setTimeout(() => { btn.textContent = original; btn.style.background = ''; }, 3000);
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  const msg = `Message depuis le site web 24 Signature:\n\n` +
    `De: ${data.name}\nEmail: ${data.email}\nTéléphone: ${data.phone}\n\n${data.message}`;
  
  const whatsappUrl = `https://wa.me/243961030249?text=${encodeURIComponent(msg)}`;
  window.open(whatsappUrl, '_blank');
});

// ===== SMOOTH SCROLL FOR ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { counter.textContent = target; clearInterval(timer); }
      else { counter.textContent = Math.floor(current); }
    }, 16);
  });
}

const counterSection = document.querySelector('.counters');
if (counterSection) {
  const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { animateCounters(); counterObserver.disconnect(); }
  }, { threshold: 0.5 });
  counterObserver.observe(counterSection);
}

// ===== GALLERY LIGHTBOX =====
const galleryItems = document.querySelectorAll('.gallery-item');
if (galleryItems.length > 0) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button>
    <img class="lightbox-img" src="" alt="">
    <div class="lightbox-caption"></div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
}
