const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 40));

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Review cards reveal
const reviewObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.review-card').forEach(el => reviewObserver.observe(el));

// ── MENU TABS ──
const items = Array.from(document.querySelectorAll('.menu-item'));
let currentCat = 'all', currentSort = 'default', maxPrice = 12;

function renderMenu() {
  items.forEach(item => {
    const match = (currentCat === 'all' || item.dataset.cat === currentCat)
                  && parseFloat(item.dataset.price) <= maxPrice;
    item.classList.toggle('visible', match);
  });
  if (currentSort === 'price') {
    const grid = document.getElementById('menuGrid');
    items.filter(i => i.classList.contains('visible'))
         .sort((a,b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price))
         .forEach(i => grid.appendChild(i));
  }
}

document.querySelectorAll('.tab[data-cat]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab[data-cat]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderMenu();
  });
});

document.querySelectorAll('.tab[data-sort]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab[data-sort]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentSort = btn.dataset.sort;
    renderMenu();
  });
});

// ── PRICE SLIDER ──
const slider = document.getElementById('priceRange');
const display = document.getElementById('priceDisplay');

function updateSlider() {
  const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(to right, var(--amber) 0%, var(--amber) ${pct}%, rgba(154,128,112,.2) ${pct}%)`;
}
slider.addEventListener('input', () => {
  maxPrice = parseFloat(slider.value);
  display.textContent = `up to €${parseFloat(slider.value).toFixed(2)}`;
  updateSlider(); renderMenu();
});
updateSlider();

// ── DARK MODE ──
document.getElementById('darkToggle').addEventListener('change', e => {
  document.body.classList.toggle('dark', e.target.checked);
});

// ── SLIDER ──
const track = document.getElementById('sliderTrack');
const slides = track.querySelectorAll('.slide');
const dotsEl = document.getElementById('dots');
let current = 0;

slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => goTo(i));
  dotsEl.appendChild(d);
});

function goTo(n) {
  current = (n + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dotsEl.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i === current));
}
document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));
setInterval(() => goTo(current + 1), 5500);

// ── FAQ ──
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  });
});