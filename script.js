/* ==========================================
   NOIR CAFÉ — Main JavaScript
   ========================================== */

/* ===== CUSTOM CURSOR ===== */
const cursor = document.createElement('div');
cursor.style.cssText = `
  position: fixed;
  width: 12px; height: 12px;
  background: #c9a84c;
  border-radius: 50%;
  pointer-events: none;
  z-index: 99999;
  transition: transform 0.15s ease;
  transform: translate(-50%, -50%);
  top: 0; left: 0;
`;
document.body.appendChild(cursor);

const cursorFollower = document.createElement('div');
cursorFollower.style.cssText = `
  position: fixed;
  width: 36px; height: 36px;
  border: 1px solid rgba(201,168,76,0.4);
  border-radius: 50%;
  pointer-events: none;
  z-index: 99998;
  transition: all 0.35s ease;
  transform: translate(-50%, -50%);
  top: 0; left: 0;
`;
document.body.appendChild(cursorFollower);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorFollower.style.left = e.clientX + 'px';
  cursorFollower.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(0.6)';
  cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.4)';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
});

document.querySelectorAll('a, button, .tab, .menu-item, .gal-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.8)';
    cursorFollower.style.borderColor = 'rgba(201,168,76,0.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.borderColor = 'rgba(201,168,76,0.4)';
  });
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ===== BURGER MENU ===== */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  burger.querySelectorAll('span').forEach((s, i) => {
    if (menuOpen) {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (i === 1) s.style.opacity = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      s.style.transform = '';
      s.style.opacity = '';
    }
  });
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

/* ===== MENU DATA ===== */
const menuData = {
  breakfast: [
    { name: 'Avocado Toast Supreme', desc: 'Yangi avokado, pomidor, quritilgan tomat, ricotta pishloq', price: '45,000', badge: 'Chef\'s pick' },
    { name: 'Eggs Benedict NOIR', desc: 'Yumshoq tuxum, hollandaise sous, qo\'ziqorin, trüffel yog\'i', price: '65,000', badge: 'Bestseller' },
    { name: 'French Crêpes', desc: 'Lyonnaise usulida, tarvuz mevasi bilan, vanilya kremi', price: '38,000', badge: '' },
    { name: 'Classic Omelette', desc: 'Uchta tuxum, feta pishloq, yashil o\'t, pomidor', price: '42,000', badge: '' },
    { name: 'Granola Bowl', desc: 'Qovoq granola, qo\'ng\'ir shakar, meva va joghurt', price: '35,000', badge: 'Vegan' },
    { name: 'NOIR Pancakes', desc: 'Amerika usuli, lavanda bal, gilmoya yog\'i, yangi meva', price: '48,000', badge: '' },
  ],
  lunch: [
    { name: 'Truffle Risotto', desc: 'Arborio guruch, qora trüffel, parmezano, oq shaob', price: '120,000', badge: 'Premium' },
    { name: 'Caesar Salad', desc: 'Romaine salatasi, anchousi, parmezano, uy krutoni', price: '55,000', badge: 'Classic' },
    { name: 'Wagyu Burger', desc: 'Wagyu mol go\'shti, brioche non, truffle mayyonez, istalgan pishloq', price: '145,000', badge: 'New' },
    { name: 'Grilled Salmon', desc: 'Atlantik qizil baliq, limon-dill sous, asparagus', price: '130,000', badge: 'Chef\'s pick' },
    { name: 'Mushroom Pasta', desc: 'Tagliatelle, yovvoyi qo\'ziqorin, Parmesan, trüffel yog\'i', price: '85,000', badge: '' },
    { name: 'Beef Carpaccio', desc: 'Yupqa mol go\'shti, rucola, kappar, limon vinegret', price: '95,000', badge: '' },
  ],
  dinner: [
    { name: 'Filet Mignon', desc: '200g marbli mol go\'shti, Béarnaise sous, trüffel tort', price: '280,000', badge: 'Signature' },
    { name: 'Rack of Lamb', desc: 'Yangi qo\'ziqorin bilan, yashil piyoz püresi, jus roti', price: '240,000', badge: 'Premium' },
    { name: 'Lobster Thermidor', desc: 'Klassik fransuz usuli, Gruyère pishloq, yangi o\'t', price: '350,000', badge: 'Luxury' },
    { name: 'Duck Confit', desc: 'Fransuzchasiga, o\'rik jam, lavanda bal, orange', price: '195,000', badge: 'Chef\'s pick' },
    { name: 'Sea Bass Fillet', desc: 'Dengiz baliqi, kapar-olcha relish, safran sousida', price: '165,000', badge: '' },
    { name: 'Tasting Menu', desc: '7 taomdan iborat chef\'s tasting, shaob paring bilan', price: '650,000', badge: '7-course' },
  ],
  drinks: [
    { name: 'NOIR Espresso', desc: 'Maxsus aralashma, ikki qavatli extraction', price: '18,000', badge: 'Signature' },
    { name: 'Matcha Latte', desc: 'Yapon matcha, bug\'langan sut, lavanda sirobi', price: '28,000', badge: '' },
    { name: 'NOIR Mocktail', desc: 'Qizil olma, zanjabil, limon, zafaron', price: '35,000', badge: 'Alcohol-free' },
    { name: 'Fresh Smoothie', desc: 'Mango, ananas, kokos suvi, chia urughi', price: '32,000', badge: 'Healthy' },
    { name: 'Cold Brew', desc: '18 soat sovuq infuziya, Kolumbiya arabika', price: '25,000', badge: '' },
    { name: 'Masala Chai', desc: 'Hint ziravorlari, sut, bal, darchini', price: '22,000', badge: 'Warm' },
  ]
};

/* ===== RENDER MENU ===== */
function renderMenu(tab) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[tab];

  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';

  setTimeout(() => {
    grid.innerHTML = items.map(item => `
      <div class="menu-item">
        <div class="menu-item-left">
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-desc">${item.desc}</div>
          ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
        </div>
        <div class="menu-item-price">${item.price}</div>
      </div>
    `).join('');

    grid.style.transition = 'all 0.4s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 150);
}

/* Tab switching */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.tab);
  });
});

// Initial render
renderMenu('breakfast');

/* ===== TESTIMONIAL SLIDER ===== */
const slider = document.getElementById('testimonialSlider');
const dotsContainer = document.getElementById('testimonialDots');
let currentSlide = 0;
let totalSlides = 4;
let slideInterval;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function getVisibleCards() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

function goToSlide(index) {
  const visible = getVisibleCards();
  const maxSlide = totalSlides - visible;
  currentSlide = Math.max(0, Math.min(index, maxSlide));

  const cardWidth = slider.children[0].offsetWidth + 2; // gap
  slider.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  const visible = getVisibleCards();
  const maxSlide = totalSlides - visible;
  goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
}

slideInterval = setInterval(nextSlide, 4000);

slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
slider.addEventListener('mouseleave', () => {
  slideInterval = setInterval(nextSlide, 4000);
});

// Touch support
let touchStart = 0;
slider.addEventListener('touchstart', e => { touchStart = e.touches[0].clientX; }, { passive: true });
slider.addEventListener('touchend', e => {
  const diff = touchStart - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) nextSlide();
});

/* ===== RESERVATION FORM ===== */
const form = document.getElementById('reservationForm');

// Set min date to today
const dateInput = form.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Yuborilmoqda...';
  btn.style.opacity = '0.7';

  setTimeout(() => {
    btn.textContent = '✓ Bron qilindi!';
    btn.style.background = '#4caf50';
    btn.style.borderColor = '#4caf50';
    btn.style.opacity = '1';
    showToast('✓ Broningiz qabul qilindi! Tez orada aloqa qilamiz.');

    setTimeout(() => {
      form.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
      btn.textContent = 'Bron qilish ✓';
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 3000);
  }, 1500);
});

/* ===== SCROLL TO TOP ===== */
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== INTERSECTION OBSERVER — Animate on scroll ===== */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elements to observe
const animateElements = document.querySelectorAll(
  '.stat-item, .menu-item, .feature, .gal-item, .contact-item, .footer-links, .footer-contact'
);

animateElements.forEach((el, index) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
  observer.observe(el);
});

/* ===== SMOOTH NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== PARALLAX HERO CIRCLES ===== */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const circles = document.querySelectorAll('.circle');
  circles.forEach((circle, i) => {
    const speed = (i + 1) * 0.08;
    circle.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'rgba(255,255,255,1)'
      : 'rgba(255,255,255,0.7)';
  });
}, { passive: true });

/* ===== PAGE LOAD ANIMATION ===== */
document.body.style.opacity = '0';
window.addEventListener('load', () => {
  document.body.style.transition = 'opacity 0.5s ease';
  document.body.style.opacity = '1';
});

console.log('%c NOIR CAFÉ 🖤 ', 'background:#c9a84c;color:#000;font-size:16px;font-weight:bold;padding:8px 16px;');
console.log('%c Yaratuvchi: Claude Sonnet', 'color:#c9a84c;font-size:12px;');
