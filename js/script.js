/*
====================================================================================================
                  NEXUS — Semillero de Programación Competitiva
                              Jerson Chaguala
====================================================================================================
*/

// ===== AOS Init =====
AOS.init({
  duration: 700,
  once: true,
  offset: 60
});

// ===== Navbar scroll effect =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-item-custom');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== Smooth close mobile menu on nav link click =====
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('navbarNav');
    if (navCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) bsCollapse.hide();
    }
  });
});

// ===== Galería con Modal =====
document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const galleryModal = new bootstrap.Modal(document.getElementById('galleryModal'));

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      modalImg.src = img.src;
      modalCaption.textContent = img.dataset.caption || '';
      galleryModal.show();
    });
  });
});

// ===== Formulario de contacto =====
function enviarFormulario() {
  const nombre = document.getElementById('contactNombre').value.trim();
  const correo = document.getElementById('contactCorreo').value.trim();
  const mensaje = document.getElementById('contactMensaje').value.trim();

  if (!nombre || !correo || !mensaje) {
    // Marcar campos vacíos
    ['contactNombre', 'contactCorreo', 'contactMensaje'].forEach(id => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.style.borderColor = '#e85555';
        el.addEventListener('input', () => {
          el.style.borderColor = '';
        }, { once: true });
      }
    });
    return;
  }

  // Simular envío
  document.getElementById('contactFormFields').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'flex';
}

// ===== Contador animado en Stats (cuando entra en vista) =====
const statNums = document.querySelectorAll('.stat-num');

const animateCounter = (el) => {
  const text = el.textContent;
  const num = parseInt(text.replace(/\D/g, ''));
  if (isNaN(num)) return;
  const suffix = text.replace(/[\d,]/g, '');
  let count = 0;
  const step = Math.max(1, Math.floor(num / 50));
  const interval = setInterval(() => {
    count = Math.min(count + step, num);
    el.textContent = count + suffix;
    if (count >= num) clearInterval(interval);
  }, 30);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => observer.observe(el));
