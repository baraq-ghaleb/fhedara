// ---- mobile nav ----
const toggle = document.querySelector('.nav-toggle');
const links  = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// ---- scroll reveal ----
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---- hero bar animation ----
const bars = document.querySelectorAll('.hero-bar');
if (bars.length) {
  const heights = [35, 52, 44, 68, 58, 82, 70];
  const animate = () => {
    bars.forEach((b, i) => {
      const h = heights[Math.floor(Math.random() * heights.length)];
      b.style.height = h + '%';
      b.classList.toggle('active', h > 65);
    });
  };
  // stagger initial
  bars.forEach((b, i) => {
    b.style.height = heights[i % heights.length] + '%';
    b.classList.toggle('active', heights[i % heights.length] > 65);
  });
  setInterval(animate, 2200);
}

// ---- footer year ----
document.querySelectorAll('[data-year]').forEach(el =>
  el.textContent = new Date().getFullYear()
);