/* ============================
   CUSTOMWEAR — MAIN JAVASCRIPT
   ============================ */

/* ---- LOADER ---- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1800);
});

/* ---- CUSTOM CURSOR ---- */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

if (cursor && follower) {
  let fx = 0, fy = 0, lx = 0, ly = 0;
  document.addEventListener('mousemove', e => {
    fx = e.clientX; fy = e.clientY;
    cursor.style.left = fx + 'px';
    cursor.style.top = fy + 'px';
  });
  function animFollower() {
    lx += (fx - lx) * 0.12;
    ly += (fy - ly) * 0.12;
    follower.style.left = lx + 'px';
    follower.style.top = ly + 'px';
    requestAnimationFrame(animFollower);
  }
  animFollower();
  document.querySelectorAll('a, button, .swatch, .cdot, .size-opt, .font-opt').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
      follower.style.opacity = '0.2';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.opacity = '0.5';
    });
  });
}

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    scrollTopBtn?.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    scrollTopBtn?.classList.remove('visible');
  }
});
scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- HAMBURGER / MOBILE MENU ---- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger?.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
});
function closeMobileMenu() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
}

/* ---- HERO T-SHIRT COLOR SWITCHER ---- */
const heroDots = document.querySelectorAll('.cdot');
const tshirtBodyEl = document.querySelector('.tshirt-body');
const tshirtTextEl = document.querySelector('.tshirt-text');
const tshirtCardEl = document.querySelector('.tshirt-card p');

heroDots.forEach(dot => {
  dot.addEventListener('click', () => {
    heroDots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    const color = dot.dataset.color;
    const stroke = dot.dataset.stroke;
    const textColor = dot.dataset.text;
    if (tshirtBodyEl) {
      tshirtBodyEl.setAttribute('fill', color);
      tshirtBodyEl.setAttribute('stroke', stroke);
    }
    if (tshirtTextEl) {
      tshirtTextEl.querySelectorAll('tspan').forEach(t => t.setAttribute('fill', textColor));
      tshirtTextEl.setAttribute('fill', textColor);
    }
  });
});

/* ---- CUSTOMIZER ---- */
const custBody = document.getElementById('tshirtBody');
const custLine1 = document.getElementById('custLine1');
const custLine2 = document.getElementById('custLine2');
const textLine1 = document.getElementById('textLine1');
const textLine2 = document.getElementById('textLine2');
const charCount1 = document.getElementById('charCount1');
const charCount2 = document.getElementById('charCount2');
const qtySlider = document.getElementById('qtySlider');
const qtyDisplay = document.getElementById('qtyDisplay');
const qtyNote = document.getElementById('qtyNote');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');

let currentTextColor = '#FF3D4A';
let currentFont = 'Syne';
let selectedSize = 'M';
let selectedQty = 1;

// Text updates
textLine1?.addEventListener('input', () => {
  const val = textLine1.value;
  charCount1.textContent = `${val.length}/20`;
  custLine1.textContent = val || 'YOUR TEXT';
});
textLine2?.addEventListener('input', () => {
  const val = textLine2.value;
  charCount2.textContent = `${val.length}/28`;
  custLine2.textContent = val || 'Subtitle here';
});

// T-shirt color swatches
document.querySelectorAll('#tshirtColorSwatches .swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('#tshirtColorSwatches .swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
    custBody?.setAttribute('fill', sw.dataset.color);
    custBody?.setAttribute('stroke', sw.dataset.stroke);
  });
});

// Text color swatches
document.querySelectorAll('#textColorSwatches .swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('#textColorSwatches .swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
    currentTextColor = sw.dataset.tcolor;
    custLine1?.setAttribute('fill', currentTextColor);
    custLine2?.setAttribute('fill', currentTextColor);
  });
});

// Font options
document.querySelectorAll('#fontOptions .font-opt').forEach(fo => {
  fo.addEventListener('click', () => {
    document.querySelectorAll('#fontOptions .font-opt').forEach(f => f.classList.remove('active'));
    fo.classList.add('active');
    currentFont = fo.dataset.font;
    custLine1?.setAttribute('font-family', currentFont);
    custLine2?.setAttribute('font-family', currentFont);
  });
});

// Size options
document.querySelectorAll('#sizeOptions .size-opt').forEach(so => {
  so.addEventListener('click', () => {
    document.querySelectorAll('#sizeOptions .size-opt').forEach(s => s.classList.remove('active'));
    so.classList.add('active');
    selectedSize = so.dataset.size;
  });
});

// Quantity slider
function updateQty(val) {
  val = Math.max(1, Math.min(200, parseInt(val) || 1));
  selectedQty = val;
  if (qtySlider) qtySlider.value = val;
  if (qtyDisplay) qtyDisplay.textContent = val;
  if (qtyNote) {
    if (val >= 100) qtyNote.textContent = '🎉 Great! 100+ pieces — max bulk discount applies!';
    else if (val >= 50) qtyNote.textContent = '👍 50+ pieces — 20% bulk discount available!';
    else if (val >= 25) qtyNote.textContent = '✅ 25+ pieces — 10% bulk discount applies!';
    else qtyNote.textContent = 'Min. 1 piece · Bulk discount on 25+ orders';
  }
}
qtySlider?.addEventListener('input', () => updateQty(qtySlider.value));
qtyMinus?.addEventListener('click', () => updateQty(selectedQty - 1));
qtyPlus?.addEventListener('click', () => updateQty(selectedQty + 1));

function resetCustomizer() {
  if (textLine1) textLine1.value = '';
  if (textLine2) textLine2.value = '';
  if (custLine1) custLine1.textContent = 'YOUR TEXT';
  if (custLine2) custLine2.textContent = 'Subtitle here';
  if (charCount1) charCount1.textContent = '0/20';
  if (charCount2) charCount2.textContent = '0/28';
  custBody?.setAttribute('fill', '#FFFFFF');
  custBody?.setAttribute('stroke', '#e0e0e0');
  custLine1?.setAttribute('fill', '#FF3D4A');
  custLine2?.setAttribute('fill', '#FF3D4A');
  document.querySelectorAll('#tshirtColorSwatches .swatch').forEach((s, i) => s.classList.toggle('active', i === 0));
  document.querySelectorAll('#textColorSwatches .swatch').forEach((s, i) => s.classList.toggle('active', i === 0));
  document.querySelectorAll('#fontOptions .font-opt').forEach((s, i) => s.classList.toggle('active', i === 0));
  document.querySelectorAll('#sizeOptions .size-opt').forEach((s, i) => s.classList.toggle('active', i === 1));
  updateQty(1);
  showToast('Design reset! Start fresh 🎨');
}

function openEnquireFromCustomizer() {
  const line1 = textLine1?.value || 'YOUR TEXT';
  const line2 = textLine2?.value || '';
  const tColor = custBody?.getAttribute('fill') || '#FFFFFF';
  const details = `Custom Tee | Size: ${selectedSize} | Qty: ${selectedQty} | Text: "${line1}${line2 ? ' / ' + line2 : ''}" | Color: ${tColor}`;
  openEnquire(details);
}

/* ---- ENQUIRY MODAL ---- */
const enquiryModal = document.getElementById('enquiryModal');
const modalProductName = document.getElementById('modalProductName');

function openEnquire(productName) {
  if (modalProductName) modalProductName.textContent = `Product: ${productName}`;
  enquiryModal?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  enquiryModal?.classList.remove('open');
  document.body.style.overflow = '';
}
enquiryModal?.addEventListener('click', e => {
  if (e.target === enquiryModal) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

function submitModal() {
  const name = document.getElementById('modalName')?.value.trim();
  const phone = document.getElementById('modalPhone')?.value.trim();
  const msg = document.getElementById('modalMsg')?.value.trim();
  const product = modalProductName?.textContent || '';
  if (!name || !phone) {
    showToast('⚠️ Please fill name and phone!');
    return;
  }
  const waMsg = encodeURIComponent(
    `Hi CustomWear! 👋\n\nName: ${name}\nPhone: ${phone}\n${product}\n${msg ? 'Note: ' + msg : ''}\n\nI'd like to enquire about custom T-shirts.`
  );
  window.open(`https://wa.me/919005211336?text=${waMsg}`, '_blank');
  closeModal();
  showToast('✅ Opening WhatsApp for you!');
}

/* ---- CONTACT FORM SUBMIT ---- */
function submitEnquiry(e) {
  e.preventDefault();
  const name = document.getElementById('formName')?.value.trim();
  const phone = document.getElementById('formPhone')?.value.trim();
  const email = document.getElementById('formEmail')?.value.trim();
  const product = document.getElementById('formProduct')?.value.trim();
  const qty = document.getElementById('formQty')?.value.trim();
  const message = document.getElementById('formMessage')?.value.trim();

  if (!name || !phone || !message) {
    showToast('⚠️ Please fill all required fields!');
    return;
  }
  const waMsg = encodeURIComponent(
    `Hi CustomWear! 👋\n\nName: ${name}\nPhone: ${phone}${email ? '\nEmail: ' + email : ''}${product ? '\nProduct: ' + product : ''}${qty ? '\nQuantity: ' + qty : ''}\n\nMessage: ${message}`
  );
  window.open(`https://wa.me/919005211336?text=${waMsg}`, '_blank');
  e.target.reset();
  showToast('✅ Enquiry sent via WhatsApp!');
}

/* ---- TOAST ---- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ---- TESTIMONIALS SLIDER ---- */
const testimonials = document.querySelectorAll('.testimonial-card');
const testiDotsContainer = document.getElementById('testiDots');
let currentTesti = 0;
let testiTimer;

function buildTestiDots() {
  if (!testiDotsContainer) return;
  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Review ${i + 1}`);
    dot.addEventListener('click', () => goToTesti(i));
    testiDotsContainer.appendChild(dot);
  });
}

function goToTesti(idx) {
  testimonials[currentTesti]?.classList.remove('active');
  document.querySelectorAll('.testi-dot')[currentTesti]?.classList.remove('active');
  currentTesti = (idx + testimonials.length) % testimonials.length;
  testimonials[currentTesti]?.classList.add('active');
  document.querySelectorAll('.testi-dot')[currentTesti]?.classList.add('active');
  resetTestiTimer();
}

function resetTestiTimer() {
  clearInterval(testiTimer);
  testiTimer = setInterval(() => goToTesti(currentTesti + 1), 5000);
}

document.getElementById('testiPrev')?.addEventListener('click', () => goToTesti(currentTesti - 1));
document.getElementById('testiNext')?.addEventListener('click', () => goToTesti(currentTesti + 1));
buildTestiDots();
resetTestiTimer();

/* ---- SCROLL ANIMATIONS (IntersectionObserver) ---- */
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-aos]').forEach(el => animObserver.observe(el));

/* ---- SMOOTH ACTIVE NAV on scroll ---- */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinksAll.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? '#111' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });
sections.forEach(s => navObserver.observe(s));

/* ---- HERO T-SHIRT SUBTLE FLOAT ---- */
const heroSvg = document.querySelector('.tshirt-svg-wrap');
if (heroSvg) {
  let offset = 0;
  function floatHero() {
    offset += 0.02;
    heroSvg.style.transform = `translateY(${Math.sin(offset) * 6}px)`;
    requestAnimationFrame(floatHero);
  }
  floatHero();
}

/* ---- NUMBERS COUNTER ANIMATION ---- */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1600;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat strong');
      stats[0] && animateCounter(stats[0], 5000, '+');
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ---- KEYBOARD ACCESSIBILITY ---- */
document.querySelectorAll('.swatch, .cdot, .size-opt, .font-opt').forEach(el => {
  el.setAttribute('tabindex', '0');
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});
