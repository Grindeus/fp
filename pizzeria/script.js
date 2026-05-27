// ── NAV SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ── CATEGORY TABS ──
const items = Array.from(document.querySelectorAll('.menu-item'));
let currentCat = 'all';
let currentSort = 'default';
let maxPrice = 25;

function renderMenu() {
    items.forEach(item => {
        const cat = item.dataset.cat;
        const price = parseFloat(item.dataset.price);
        const show = (currentCat === 'all' || cat === currentCat) && price <= maxPrice;
        item.classList.toggle('visible', show);
    });
    if (currentSort === 'price') {
        const grid = document.getElementById('menuGrid');
        const visible = items.filter(i => i.classList.contains('visible'));
        visible.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
        visible.forEach(i => grid.appendChild(i));
    }
}

document.querySelectorAll('.tabs .tab[data-cat]').forEach(btn => {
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

function updateSliderBg() {
    const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background = `linear-gradient(to right, var(--red) 0%, var(--red) ${pct}%, rgba(140,123,107,.25) ${pct}%)`;
}

slider.addEventListener('input', () => {
    maxPrice = parseFloat(slider.value);
    display.textContent = `up to €${slider.value}`;
    updateSliderBg();
    renderMenu();
});
updateSliderBg();

// ── TESTIMONIALS SLIDER ──
const track = document.getElementById('sliderTrack');
const slides = track.querySelectorAll('.slide');
const dotsContainer = document.getElementById('dots');
let current = 0;

slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(d);
});

function goTo(n) {
    current = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));
setInterval(() => goTo(current + 1), 5000);

// ── DARK MODE TOGGLE ──
document.getElementById('darkToggle').addEventListener('change', e => {
    document.body.classList.toggle('dark', e.target.checked);
});

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});