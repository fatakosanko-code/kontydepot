/* KontyDepot — main.js */

// ===== Navbar scroll =====
const navbar = document.getElementById('navbar');
function handleNavScroll() {
  if (!navbar) return;
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ===== Mobile nav =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const overlay = document.getElementById('mobileOverlay');

function openNav() {
  if (!navLinks) return;
  navLinks.classList.add('mobile-open');
  if (overlay) overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  if (!navLinks) return;
  navLinks.classList.remove('mobile-open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (navToggle) navToggle.addEventListener('click', () => {
  navLinks.classList.contains('mobile-open') ? closeNav() : openNav();
});
if (overlay) overlay.addEventListener('click', closeNav);
if (navLinks) navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

// ===== Fade-in on scroll =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== Catalogue filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const catSections = document.querySelectorAll('.cat-section');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    catSections.forEach(sec => {
      if (filter === 'all' || sec.dataset.cat === filter) {
        sec.style.display = '';
      } else {
        sec.style.display = 'none';
      }
    });
  });
});

// ===== FAQ accordion =====
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ===== Devis form =====
const devisForm = document.getElementById('devisForm');
const formSuccess = document.getElementById('formSuccess');

if (devisForm) {
  devisForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const required = devisForm.querySelectorAll('[required]');
    required.forEach(field => {
      const err = document.getElementById(field.id + '-error');
      if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
        if (err) { err.textContent = 'Ce champ est requis.'; err.classList.add('show'); }
        field.style.borderColor = '#e53e3e';
        valid = false;
      } else {
        if (err) err.classList.remove('show');
        field.style.borderColor = '';
      }
    });
    if (!valid) return;

    // Check products
    const checked = devisForm.querySelectorAll('input[name="produits"]:checked');
    if (checked.length === 0) {
      valid = false;
      const prodErr = document.getElementById('produits-error');
      if (prodErr) { prodErr.textContent = 'Sélectionnez au moins un produit.'; prodErr.classList.add('show'); }
    }
    if (!valid) return;

    const btn = document.getElementById('submitBtn');
    if (btn) {
      btn.disabled = true;
      btn.querySelector('.btn-text').textContent = 'Envoi en cours…';
    }
    // Simulate async
    setTimeout(() => {
      if (devisForm) devisForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';
    }, 1200);
  });

  // Live validation
  devisForm.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(field => {
    field.addEventListener('blur', () => {
      const err = document.getElementById(field.id + '-error');
      if (field.required && !field.value.trim()) {
        if (err) { err.textContent = 'Ce champ est requis.'; err.classList.add('show'); }
        field.style.borderColor = '#e53e3e';
      } else {
        if (err) err.classList.remove('show');
        field.style.borderColor = '';
      }
    });
  });
}

// ===== File upload preview =====
const fileInput = document.getElementById('fichier');
const filePreview = document.getElementById('filePreview');
if (fileInput && filePreview) {
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) { filePreview.textContent = ''; return; }
    filePreview.textContent = `Fichier sélectionné : ${file.name} (${(file.size/1024).toFixed(1)} Ko)`;
    filePreview.style.cssText = 'margin-top:10px;font-size:.8rem;color:var(--fg-2)';
  });
}

// ===== Devis URL pre-fill =====
const urlParams = new URLSearchParams(window.location.search);
const produit = urlParams.get('produit');
if (produit) {
  const map = {
    'totebag': 'tote-bag', 'tote-bag': 'tote-bag',
    'tablier': 'tablier',
    'tshirt': 'tshirt', 'polo': 'polo'
  };
  const val = map[produit] || produit;
  const cb = document.querySelector(`input[name="produits"][value="${val}"]`);
  if (cb) cb.checked = true;
}
