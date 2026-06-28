const navbar = document.getElementById('navbar');
const progress = document.getElementById('scroll-progress');
const onScroll = () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = pct + '%';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
// ===== Mobile menu =====
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const openIcon = '<path d="M4 6h16M4 12h16M4 18h16"/>';
const closeIcon = '<path d="M18 6L6 18M6 6l12 12"/>';
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuIcon.innerHTML = open ? closeIcon : openIcon;
});
document.querySelectorAll('.mobile-link').forEach(l => {
  l.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.innerHTML = openIcon;
  });
});
// ===== Scroll reveal =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));
// ===== Service card spotlight =====
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
  });
});
// ===== Projects data =====
const projects = [
  {
    name: 'برج العليا التجاري',
    location: 'الرياض - حي العليا',
    year: '2024',
    tag: 'تجاري',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'مجمع الواحة السكني',
    location: 'جدة - حي الشاطئ',
    year: '2023',
    tag: 'سكني',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'مصنع الرواد الصناعي',
    location: 'الدمام - المنطقة الصناعية الثانية',
    year: '2023',
    tag: 'صناعي',
    img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'فندق الواجهة البحرية',
    location: 'الخبر - الكورنيش',
    year: '2022',
    tag: 'ضيافة',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'فلل الياسمين السكنية',
    location: 'الرياض - حي الياسمين',
    year: '2022',
    tag: 'سكني',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'مركز الأمل الطبي',
    location: 'مكة المكرمة - العزيزية',
    year: '2021',
    tag: 'صحي',
    img: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'مدارس النخبة العالمية',
    location: 'الرياض - حي الملقا',
    year: '2021',
    tag: 'تعليمي',
    img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'بلازا الزهراء التجاري',
    location: 'جدة - حي الزهراء',
    year: '2020',
    tag: 'تجاري',
    img: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&w=900&q=80'
  },
];
const grid = document.getElementById('projects-grid');
if (grid) {
  grid.innerHTML = projects.map(p => `
    <article class="project-card" data-animate>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="overlay"></div>
      <div class="info">
        <span class="badge">${p.tag}</span>
        <h3>${p.name}</h3>
        <div class="meta">
          <span>📍 ${p.location}</span>
          <span>📅 ${p.year}</span>
        </div>
      </div>
    </article>
  `).join('');
  // Re-observe the new cards
  document.querySelectorAll('#projects-grid [data-animate]').forEach(el => io.observe(el));
}
// ===== Smooth-scroll offset for sticky navbar =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});
// ===== Year =====
console.log('%c البنيان الذهبي للمقاولات ', 'background:#F59E0B;color:#0F172A;padding:6px 12px;border-radius:6px;font-weight:bold');
