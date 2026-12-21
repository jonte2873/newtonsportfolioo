/* ==========================================================
   JOHN NEWTON PORTFOLIO - shared script (runs on every page)

   1. Your links (edit this part)
   2. Social icons
   3. Theme button (dark / light)
   4. Mobile menu
   5. Header, progress bar and back-to-top button
   6. Typing text (home page)
   7. Fade-in on scroll and number counters
   8. Photo viewer (lightbox)
   9. Contact form
========================================================== */


/* ---------- 1. Your links (edit this part) ---------- */
// Put your own links here. They show up on every page automatically.
// TELEGRAM / FACEBOOK / INSTAGRAM: replace YOUR_USERNAME with your own username (no @),
// or paste the full profile link.
const MY_LINKS = {
  whatsapp: 'https://wa.me/254711293066',
  telegram: 'https://t.me/Lonelytraveiller',
  facebook: 'https://facebook.com/share/1FZbmgw5y6/',
  instagram: 'https://instagram.com/lonelytraveiller?cnvx=MWY4cm410XJKYlkbA==',
  github:   'https://github.com/jonte2873',
  linkedin: 'https://linkedin.com/in/john-owande-4259a23aa',
  email:    'mailto:johnnewton2873@gmail.com'
};

const MY_EMAIL = 'johnnewton2873@gmail.com';


/* ---------- 2. Social icons ---------- */
const ICONS = {
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.1.1-.3 0-.4l-.7-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3a2.6 2.6 0 0 0-.8 1.9c0 1.1.8 2.2 1 2.4.1.2 1.7 2.6 4.1 3.6.6.3 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.2-1.2l-.5-.3z"/>',
  telegram: '<path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>',
  facebook: '<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>',
  instagram: '<path fill-rule="evenodd" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
  github:   '<path d="M12 2A10 10 0 0 0 8.8 21.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
  linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z"/>',
  email:    '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/>'
};

const LABELS = {
  whatsapp: 'WhatsApp', telegram: 'Telegram', facebook: 'Facebook', instagram: 'Instagram', github: 'GitHub',
  linkedin: 'LinkedIn', email: 'Email'
};

document.querySelectorAll('.social').forEach(box => {
  box.innerHTML = Object.keys(MY_LINKS).map(name => `
    <a href="${MY_LINKS[name]}" data-brand="${name}" aria-label="${LABELS[name]}" title="${LABELS[name]}"
       ${name === 'email' ? '' : 'target="_blank" rel="noopener"'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>
    </a>`).join('');
});



/* ---------- 3. Theme button (dark / light) ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById('theme-btn');

const ICON_MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function showThemeIcon() {
  themeBtn.innerHTML = root.dataset.theme === 'light' ? ICON_SUN : ICON_MOON;
}
showThemeIcon();

themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('jn-theme', root.dataset.theme);
  showThemeIcon();
});


/* ---------- 4. Mobile menu (dropdown card) ---------- */
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

const backdrop = document.createElement('div');
backdrop.className = 'menu-backdrop';
document.body.appendChild(backdrop);

function setMenu(open) {
  menu.classList.toggle('open', open);
  backdrop.classList.toggle('show', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
backdrop.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });


/* ---------- 5. Header, progress bar and back-to-top button ---------- */
const header = document.querySelector('header');

const progress = document.createElement('div');
progress.className = 'progress';
document.body.prepend(progress);

const toTop = document.createElement('button');
toTop.className = 'to-top';
toTop.setAttribute('aria-label', 'Back to top');
toTop.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.body.appendChild(toTop);

function onScroll() {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  header.classList.toggle('scrolled', scrolled > 10);
  toTop.classList.toggle('show', scrolled > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


/* ---------- 6. Typing text (home page) ---------- */
const typingEl = document.getElementById('typing');

if (typingEl) {
  const words = ['Full-Stack Developer', 'Web Developer', 'Graphic Designer', 'Application Developer'];
  let wordIndex = 0, charIndex = 0, deleting = false;

  (function type() {
    const word = words[wordIndex];
    typingEl.textContent = word.slice(0, charIndex);

    let delay = deleting ? 35 : 70;
    if (!deleting && charIndex === word.length) {
      delay = 1600;               // pause when the word is complete
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 350;
    } else {
      charIndex += deleting ? -1 : 1;
    }
    setTimeout(type, delay);
  })();
}


/* ---------- 7. Fade-in on scroll and number counters ---------- */
function countUp(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const steps = 40;
  let step = 0;
  const timer = setInterval(() => {
    step++;
    el.textContent = Math.round((target * step) / steps) + suffix;
    if (step === steps) clearInterval(timer);
  }, 30);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    entry.target.querySelectorAll('[data-count]').forEach(countUp);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ---------- 8. Photo viewer (lightbox) ---------- */
const photos = Array.from(document.querySelectorAll('.zoomable'));

if (photos.length) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `
    <button class="lb-close" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <button class="lb-prev" aria-label="Previous photo">‹</button>
    <img src="" alt="">
    <button class="lb-next" aria-label="Next photo">›</button>`;
  document.body.appendChild(box);

  const bigImg = box.querySelector('img');
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    bigImg.src = photos[current].src;
    bigImg.alt = photos[current].alt;
  }
  function open(index) {
    show(index);
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
  }

  photos.forEach((photo, i) => photo.addEventListener('click', () => open(i)));
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('click', e => { if (e.target === box) close(); });

  document.addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}


/* ---------- 9. Contact form ---------- */
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const fields = form.elements;            // fields.name, fields.email, fields.message
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();

    // mark any empty or wrong field in red
    let ok = true;
    [fields.name, fields.email, fields.message].forEach(field => {
      const good = field.value.trim() !== '' && field.checkValidity();
      field.classList.toggle('invalid', !good);
      if (!good) ok = false;
    });
    if (!ok) return;

    // open the visitor's email app with everything filled in
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;

    document.getElementById('sent').hidden = false;
    form.reset();
  });
}
