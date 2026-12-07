// Portfolio interactions. Replace sample content and links in index.html.
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
$$('#mainNav a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));

// Theme toggle with local preference
const themeToggle = $('#themeToggle');
if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light');
function updateThemeIcon(){ themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼'; }
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
});

// Rotating hero descriptor
const roles = ['technology & creativity','web development','IT support & solutions','data & insights','website management'];
let roleIndex = 0;
setInterval(() => { roleIndex = (roleIndex + 1) % roles.length; $('#rotatingRole').textContent = roles[roleIndex]; }, 2500);

// Skill and project filters
$$('[data-skill]').forEach(button => button.addEventListener('click', () => {
  $$('.skill-filters .filter-btn').forEach(b => b.classList.remove('active')); button.classList.add('active');
  $$('.skill-card').forEach(card => { card.hidden = button.dataset.skill !== 'all' && card.dataset.category !== button.dataset.skill; });
}));
$$('[data-project]').forEach(button => button.addEventListener('click', () => {
  $$('.project-filters .filter-btn').forEach(b => b.classList.remove('active')); button.classList.add('active');
  $$('.project-card').forEach(card => { card.hidden = button.dataset.project !== 'all' && card.dataset.category !== button.dataset.project; });
}));

// Credentials filters
$$('[data-credential]').forEach(button => button.addEventListener('click', () => {
  $$('.credential-filters .filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.credential;
  $$('.credential-card').forEach(card => {
    const matches = selected === 'all' || card.dataset.credentialCategory === selected;
    card.hidden = !matches;
  });
}));

// Journal search
$('#journalSearch').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase(); let count = 0;
  $$('.journal-card').forEach(card => { const match = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(query); card.hidden = !match; if(match) count++; });
  $('#journalEmpty').hidden = count !== 0;
});

// Contact form: opens user's email client. Connect a form service for server-side delivery.
$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim(); const email = form.get('email').trim();
  const subject = `Portfolio enquiry: ${form.get('subject')}`;
  const body = `Hello,\n\n${form.get('message')}\n\nFrom: ${name}\nEmail: ${email}`;
  const recipient = 'giftaaka@gmail.com'; // Update this if your preferred contact email changes.
  $('#formFeedback').textContent = 'Your email app should open with your message ready to send.';
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Lightweight portfolio guide (prewritten answers; not a connected AI service)
const panel = $('#assistantPanel');
$('#assistantLaunch').addEventListener('click', () => { panel.hidden = !panel.hidden; });
$('#assistantClose').addEventListener('click', () => { panel.hidden = true; });
$$('[data-answer]').forEach(button => button.addEventListener('click', () => {
  const answer = document.createElement('p'); answer.className = 'assistant-message'; answer.textContent = button.dataset.answer; $('#assistantBody').append(answer); answer.scrollIntoView({block:'nearest',behavior:'smooth'});
}));

// Reveal-on-scroll animation, with reduced-motion fallback
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
  $$('.reveal').forEach(element => observer.observe(element));
} else { $$('.reveal').forEach(element => element.classList.add('visible')); }

// Subtle pointer glow on desktop
const glow = $('.cursor-glow');
window.addEventListener('pointermove', event => { if (window.innerWidth > 900) { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; } }, {passive:true});
$('#year').textContent = new Date().getFullYear();
