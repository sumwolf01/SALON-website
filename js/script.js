/* =========================================================
   LUXE GLOW SALON & SPA — script.js
   Vanilla JS only. No frameworks.
   ========================================================= */

/* ---------------------------------------------------------
   Data
   --------------------------------------------------------- */
const SERVICES = [
  { name: "Hair Cut", cat: "hair", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=80", desc: "Precision cuts tailored to your face shape and lifestyle.", duration: "45 min", price: "₹399" },
  { name: "Hair Styling", cat: "hair", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80", desc: "Blowouts, curls and updos for every occasion.", duration: "40 min", price: "₹499" },
  { name: "Hair Coloring", cat: "hair", img: "https://images.unsplash.com/photo-1522336284037-91f7da073525?w=500&q=80", desc: "Global color, balayage and highlights with premium tones.", duration: "90 min", price: "₹1,999" },
  { name: "Bridal Makeup", cat: "makeup", img: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=500&q=80", desc: "HD bridal looks that photograph flawlessly all day.", duration: "120 min", price: "₹8,999" },
  { name: "Party Makeup", cat: "makeup", img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80", desc: "Glam, dewy or smoky looks for your next big night.", duration: "60 min", price: "₹1,499" },
  { name: "Facial Treatment", cat: "skin", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&q=80", desc: "Deep-cleansing facials for a radiant, even complexion.", duration: "50 min", price: "₹1,199" },
  { name: "Skin Care", cat: "skin", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500&q=80", desc: "Customised skin therapy targeting your specific concerns.", duration: "45 min", price: "₹1,399" },
  { name: "Nail Art", cat: "skin", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80", desc: "Hand-painted designs, gems and gel finishes.", duration: "50 min", price: "₹699" },
  { name: "Manicure", cat: "skin", img: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=500&q=80", desc: "Nail shaping, cuticle care and a polished finish.", duration: "35 min", price: "₹499" },
  { name: "Pedicure", cat: "skin", img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=80", desc: "Relaxing soak, scrub and foot massage.", duration: "45 min", price: "₹599" },
  { name: "Spa Therapy", cat: "spa", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80", desc: "Full-body rituals designed to melt away stress.", duration: "75 min", price: "₹2,499" },
  { name: "Massage Therapy", cat: "spa", img: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=500&q=80", desc: "Deep tissue, Swedish and aromatherapy massages.", duration: "60 min", price: "₹1,799" },
  { name: "Eyebrow Threading", cat: "makeup", img: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=500&q=80", desc: "Precise, clean shaping for perfectly framed eyes.", duration: "15 min", price: "₹149" },
  { name: "Waxing", cat: "skin", img: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=500&q=80", desc: "Smooth, long-lasting hair removal, full body options.", duration: "30 min", price: "₹399" },
  { name: "Hair Spa", cat: "hair", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&q=80", desc: "Deep conditioning therapy for damaged, dry hair.", duration: "50 min", price: "₹899" },
];

const TEAM = [
  { name: "Ananya Sen", role: "Senior Hair Stylist", exp: "12 yrs experience", spec: "Color & Balayage", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
  { name: "Rhea Kapoor", role: "Makeup Artist", exp: "9 yrs experience", spec: "Bridal & HD Makeup", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80" },
  { name: "Dr. Meera Iyer", role: "Skin Specialist", exp: "11 yrs experience", spec: "Clinical Facials", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80" },
  { name: "Priya Das", role: "Nail Artist", exp: "6 yrs experience", spec: "Gel & Nail Art", img: "https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?w=400&q=80" },
  { name: "Sana Sheikh", role: "Spa Therapist", exp: "8 yrs experience", spec: "Deep Tissue Massage", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
];

const GALLERY = [
  { cat: "hairstyles", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80" },
  { cat: "makeup", img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80" },
  { cat: "nailart", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80" },
  { cat: "bridal", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80" },
  { cat: "spa", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80" },
  { cat: "interior", img: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=80" },
  { cat: "hairstyles", img: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80" },
  { cat: "makeup", img: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80" },
  { cat: "bridal", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=601&q=80" },
  { cat: "spa", img: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80" },
  { cat: "interior", img: "https://images.unsplash.com/photo-1470259078422-826894b933aa?w=600&q=80" },
  { cat: "nailart", img: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&q=80" },
];

const BEFORE_AFTER = [
  { title: "Hair Makeover", before: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&q=80", after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500&q=80" },
  { title: "Bridal Makeup", before: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80", after: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80" },
  { title: "Skin Treatment", before: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=500&q=80", after: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&q=80" },
  { title: "Hair Coloring", before: "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=500&q=80", after: "https://images.unsplash.com/photo-1522336284037-91f7da073525?w=500&q=80" },
];

const TESTIMONIALS = [
  { name: "Ishita Roy", service: "Bridal Makeup", img: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&q=80", quote: "My bridal look lasted the entire wedding without a single touch-up. Rhea understood exactly what I wanted." },
  { name: "Kabir Malhotra", service: "Hair Styling", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80", quote: "Best haircut I've had in years. The whole place feels calm the moment you walk in." },
  { name: "Sneha Ghosh", service: "Spa Therapy", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80", quote: "The spa therapy was pure bliss. I left feeling like a completely different, more relaxed person." },
  { name: "Arjun Verma", service: "Facial Treatment", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", quote: "My skin has never looked this good. Dr. Iyer really knows how to read what your skin needs." },
];

const BLOG = [
  { cat: "Hair Care", title: "5 Best Hair Care Tips For Monsoon", excerpt: "Keep frizz and hair fall at bay with these simple seasonal habits.", img: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500&q=80", date: "Jul 10, 2026", read: "4 min read" },
  { cat: "Skin Care", title: "Summer Skin Care Routine That Works", excerpt: "A five-step routine to keep your skin cool, clear and hydrated.", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80", date: "Jul 3, 2026", read: "5 min read" },
  { cat: "Bridal", title: "2026 Bridal Makeup Trends To Know", excerpt: "From soft glam to bold lips — this season's biggest bridal looks.", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80", date: "Jun 24, 2026", read: "6 min read" },
  { cat: "Nail Care", title: "The Ultimate Nail Care Guide", excerpt: "How to keep your manicure looking salon-fresh for longer.", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80", date: "Jun 15, 2026", read: "3 min read" },
  { cat: "Wellness", title: "Why A Monthly Spa Day Matters", excerpt: "The real benefits of regular spa therapy, beyond relaxation.", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80", date: "Jun 8, 2026", read: "4 min read" },
  { cat: "Hair Color", title: "Hair Color Trends We Love This Year", excerpt: "Warm balayage, copper tones and glossy finishes are having a moment.", img: "https://images.unsplash.com/photo-1522336284037-91f7da073525?w=500&q=80", date: "May 29, 2026", read: "5 min read" },
];

/* ---------------------------------------------------------
   Utilities
   --------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initYear();
  initThemeToggle();
  initMobileNav();
  initScrollProgress();
  initHeaderScroll();
  initActiveNavHighlight();
  initSmoothAnchors();
  initRevealOnScroll();
  initCounters();

  renderServices();
  initServiceFilter();

  renderTeam();

  initAppointmentForm();

  renderGallery();
  initGalleryFilter();
  initLightbox();

  renderBeforeAfter();

  renderTestimonials();
  initTestimonialSlider();

  renderBlog();

  initFaqAccordion();

  initBackToTop();
  initNewsletterPopup();
  initFooterNewsletter();
});

/* ---------------------------------------------------------
   Loading screen
   --------------------------------------------------------- */
function initLoader() {
  const loader = $('#loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

function initYear() {
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   Dark / light mode toggle
   --------------------------------------------------------- */
function initThemeToggle() {
  const btn = $('#themeToggle');
  const saved = localStorageSafeGet('luxeglow-theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorageSafeSet('luxeglow-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorageSafeSet('luxeglow-theme', 'dark');
    }
  });
}
// Guard localStorage access (works in normal browser, no-ops safely otherwise)
function localStorageSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (e) { return null; }
}
function localStorageSafeSet(key, val) {
  try { window.localStorage.setItem(key, val); } catch (e) { /* ignore */ }
}

/* ---------------------------------------------------------
   Mobile nav
   --------------------------------------------------------- */
function initMobileNav() {
  const hamburger = $('#hamburger');
  const nav = $('#mainNav');
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link', nav).forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   Scroll progress bar + sticky header
   --------------------------------------------------------- */
function initScrollProgress() {
  const bar = $('#scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  }, { passive: true });
}

function initHeaderScroll() {
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------
   Active nav link highlight on scroll
   --------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = $$('section[id]');
  const links = $$('.nav-link');
  const map = new Map(links.map(l => [l.getAttribute('href').replace('#', ''), l]));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = map.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(sec => observer.observe(sec));
}

/* ---------------------------------------------------------
   Smooth scroll for anchor links
   --------------------------------------------------------- */
function initSmoothAnchors() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const headerOffset = 84;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ---------------------------------------------------------
   Reveal-on-scroll animation
   --------------------------------------------------------- */
function initRevealOnScroll() {
  const items = $$('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------
   Animated statistic counters
   --------------------------------------------------------- */
function initCounters() {
  const counters = $$('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString('en-IN');
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString('en-IN');
  }
  requestAnimationFrame(tick);
}

/* ---------------------------------------------------------
   Services: render + filter
   --------------------------------------------------------- */
function renderServices(filter = 'all') {
  const grid = $('#servicesGrid');
  const list = filter === 'all' ? SERVICES : SERVICES.filter(s => s.cat === filter);
  grid.innerHTML = list.map(s => `
    <article class="service-card">
      <div class="thumb">
        <img src="${s.img}" alt="${s.name} at Luxe Glow Salon & Spa" loading="lazy">
        <span class="duration-badge">${s.duration}</span>
      </div>
      <div class="service-body">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="service-foot">
          <span class="service-price">${s.price}</span>
          <a href="#appointment" class="service-book">Book Now →</a>
        </div>
      </div>
    </article>
  `).join('');
}

function initServiceFilter() {
  const chips = $$('.services-filter .filter-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderServices(chip.dataset.filter);
    });
  });
}

/* ---------------------------------------------------------
   Team
   --------------------------------------------------------- */
function renderTeam() {
  const grid = $('#teamGrid');
  grid.innerHTML = TEAM.map(m => `
    <article class="team-card">
      <div class="team-photo"><img src="${m.img}" alt="${m.name}, ${m.role} at Luxe Glow" loading="lazy"></div>
      <div class="team-info">
        <h3>${m.name}</h3>
        <p class="team-role">${m.role}</p>
        <p class="team-meta">${m.exp} · ${m.spec}</p>
        <div class="team-social">
          <a href="#" aria-label="${m.name} on Instagram">IG</a>
          <a href="#" aria-label="${m.name} on Facebook">FB</a>
          <a href="#" aria-label="${m.name} on LinkedIn">Ln</a>
        </div>
      </div>
    </article>
  `).join('');
}

/* ---------------------------------------------------------
   Appointment form validation + confirmation modal
   --------------------------------------------------------- */
function initAppointmentForm() {
  const form = $('#appointmentForm');
  const modal = $('#confirmModal');

  const validators = {
    fullName: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    phone: v => /^[0-9+\-\s]{10,15}$/.test(v) || 'Enter a valid phone number.',
    service: v => v !== '' || 'Please select a service.',
    date: v => v !== '' || 'Please choose a date.',
    time: v => v !== '' || 'Please choose a time.',
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(validators).forEach(name => {
      const field = form.elements[name];
      const errorEl = $('#err-' + name);
      const result = validators[name](field.value);
      const wrap = field.closest('.form-field');
      if (result !== true) {
        valid = false;
        wrap.classList.add('invalid');
        if (errorEl) errorEl.textContent = result;
      } else {
        wrap.classList.remove('invalid');
        if (errorEl) errorEl.textContent = '';
      }
    });

    if (!valid) {
      const firstInvalid = form.querySelector('.invalid input, .invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    openModal(modal);
    form.reset();
  });

  $('#confirmClose').addEventListener('click', () => closeModal(modal));
  $('#confirmOk').addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(modal); });
}

function openModal(modal) {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(modal) {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------------------------------------------------------
   Gallery: render, filter, lightbox
   --------------------------------------------------------- */
const CATEGORY_LABELS = {
  hairstyles: 'Hairstyles', makeup: 'Makeup', nailart: 'Nail Art',
  bridal: 'Bridal', spa: 'Spa', interior: 'Interior'
};
let currentGalleryImages = GALLERY.map(g => g.img);
let lightboxIndex = 0;

function renderGallery() {
  const grid = $('#galleryGrid');
  grid.innerHTML = GALLERY.map((g, i) => `
    <div class="gallery-item" data-cat="${g.cat}" data-index="${i}">
      <img src="${g.img}" alt="${CATEGORY_LABELS[g.cat]} at Luxe Glow Salon" loading="lazy">
      <div class="g-overlay"><span>${CATEGORY_LABELS[g.cat]}</span></div>
    </div>
  `).join('');
}

function initGalleryFilter() {
  const chips = $$('.gallery-filter .filter-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.gfilter;
      $$('.gallery-item').forEach(item => {
        item.classList.toggle('hide', filter !== 'all' && item.dataset.cat !== filter);
      });
      currentGalleryImages = GALLERY.filter(g => filter === 'all' || g.cat === filter).map(g => g.img);
    });
  });
}

function initLightbox() {
  const lightbox = $('#lightbox');
  const img = $('#lightboxImg');

  document.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item, .blog-card .thumb');
    if (item && item.classList.contains('gallery-item') && !item.classList.contains('hide')) {
      const visible = $$('.gallery-item:not(.hide)');
      lightboxIndex = visible.indexOf(item);
      currentGalleryImages = visible.map(el => el.querySelector('img').src);
      showLightboxImage();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });

  function showLightboxImage() {
    img.src = currentGalleryImages[lightboxIndex];
  }

  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  $('#lightboxNext').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % currentGalleryImages.length;
    showLightboxImage();
  });
  $('#lightboxPrev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
    showLightboxImage();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') $('#lightboxNext').click();
    if (e.key === 'ArrowLeft') $('#lightboxPrev').click();
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ---------------------------------------------------------
   Before / After sliders
   --------------------------------------------------------- */
function renderBeforeAfter() {
  const grid = $('#baGrid');
  grid.innerHTML = BEFORE_AFTER.map((b, i) => `
    <div class="ba-card">
      <div class="ba-slider" id="ba-${i}">
        <img class="ba-before" src="${b.before}" alt="${b.title} before treatment">
        <img class="ba-after" src="${b.after}" alt="${b.title} after treatment">
        <span class="tag before">Before</span>
        <span class="tag after">After</span>
        <div class="ba-handle" style="left:50%"></div>
      </div>
      <p class="ba-label">${b.title}</p>
    </div>
  `).join('');

  BEFORE_AFTER.forEach((_, i) => initBaSlider($('#ba-' + i)));
}

function initBaSlider(container) {
  const after = container.querySelector('.ba-after');
  const handle = container.querySelector('.ba-handle');
  let dragging = false;

  const setPos = (clientX) => {
    const rect = container.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = pct + '%';
  };

  handle.addEventListener('mousedown', () => dragging = true);
  window.addEventListener('mouseup', () => dragging = false);
  window.addEventListener('mousemove', (e) => { if (dragging) setPos(e.clientX); });

  handle.addEventListener('touchstart', () => dragging = true, { passive: true });
  window.addEventListener('touchend', () => dragging = false);
  window.addEventListener('touchmove', (e) => {
    if (dragging && e.touches[0]) setPos(e.touches[0].clientX);
  }, { passive: true });

  container.addEventListener('click', (e) => {
    if (e.target === handle) return;
    setPos(e.clientX);
  });
}

/* ---------------------------------------------------------
   Testimonials slider
   --------------------------------------------------------- */
let tIndex = 0;
function renderTestimonials() {
  const track = $('#testimonialTrack');
  const dots = $('#tDots');
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="t-card">
      <img src="${t.img}" alt="${t.name}" loading="lazy">
      <div class="t-stars" aria-label="5 star rating">★★★★★</div>
      <p class="quote">"${t.quote}"</p>
      <p class="t-name">${t.name}</p>
      <p class="t-service">${t.service}</p>
    </div>
  `).join('');
  dots.innerHTML = TESTIMONIALS.map((_, i) => `<button data-i="${i}" aria-label="Go to testimonial ${i + 1}" class="${i === 0 ? 'active' : ''}"></button>`).join('');
}

function initTestimonialSlider() {
  const track = $('#testimonialTrack');
  const dots = $$('#tDots button');

  function goTo(i) {
    tIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    track.style.transform = `translateX(-${tIndex * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === tIndex));
  }

  $('#tNext').addEventListener('click', () => goTo(tIndex + 1));
  $('#tPrev').addEventListener('click', () => goTo(tIndex - 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.i, 10))));

  let auto = setInterval(() => goTo(tIndex + 1), 6000);
  const slider = $('.testimonial-slider');
  slider.addEventListener('mouseenter', () => clearInterval(auto));
  slider.addEventListener('mouseleave', () => auto = setInterval(() => goTo(tIndex + 1), 6000));
}

/* ---------------------------------------------------------
   Blog
   --------------------------------------------------------- */
function renderBlog() {
  const grid = $('#blogGrid');
  grid.innerHTML = BLOG.map(b => `
    <article class="blog-card">
      <div class="thumb"><img src="${b.img}" alt="${b.title}" loading="lazy"></div>
      <div class="blog-body">
        <span class="blog-cat">${b.cat}</span>
        <h3>${b.title}</h3>
        <p>${b.excerpt}</p>
        <div class="blog-meta"><span>${b.date}</span><span>${b.read}</span></div>
      </div>
    </article>
  `).join('');
}

/* ---------------------------------------------------------
   FAQ accordion
   --------------------------------------------------------- */
function initFaqAccordion() {
  $$('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ---------------------------------------------------------
   Back to top
   --------------------------------------------------------- */
function initBackToTop() {
  const btn = $('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------------------------------------------------
   Newsletter popup (auto after delay, once per session)
   --------------------------------------------------------- */
function initNewsletterPopup() {
  const popup = $('#newsletterPopup');
  const alreadyShown = sessionStorageSafeGet('luxeglow-newsletter-shown');

  if (!alreadyShown) {
    setTimeout(() => {
      popup.classList.add('open');
      sessionStorageSafeSet('luxeglow-newsletter-shown', '1');
    }, 12000);
  }

  const close = () => popup.classList.remove('open');
  $('#npClose').addEventListener('click', close);
  $('#npSkip').addEventListener('click', close);
  popup.addEventListener('click', (e) => { if (e.target === popup) close(); });

  $('#npForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    input.value = '';
    e.target.insertAdjacentHTML('afterend', '<p style="color:var(--rose-gold);font-size:.85rem;margin-top:.8rem;">Thank you for subscribing! ✿</p>');
    setTimeout(close, 1800);
  });
}
function sessionStorageSafeGet(key) {
  try { return window.sessionStorage.getItem(key); } catch (e) { return null; }
}
function sessionStorageSafeSet(key, val) {
  try { window.sessionStorage.setItem(key, val); } catch (e) { /* ignore */ }
}

function initFooterNewsletter() {
  const form = $('#footerNewsletterForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    input.value = '';
    input.placeholder = 'Thanks for subscribing! ✿';
  });
}
