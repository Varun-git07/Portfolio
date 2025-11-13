// Loader animation for 2.5 seconds
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const body = document.body;
  setTimeout(() => {
    preloader.style.opacity = '0';
    preloader.style.pointerEvents = 'none';
    setTimeout(() => {
      preloader.remove();
      body.classList.remove('hide-content');
    }, 500); // Wait for opacity transition to finish
  }, 2500); // Show loader for 2.5 seconds
});

/* ─────────────────────────
   2.  AOS  (scroll reveal) */
AOS.init({ duration: 1000 });

/* ─────────────────────────
   3.  SCROLL-TO-TOP BTN    */
window.addEventListener('scroll', () => {
  document.querySelector('.scroll-to-top').style.display =
    document.documentElement.scrollTop > 300 ? 'block' : 'none';
});
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─────────────────────────
   4.  THEME TOGGLE         */
const tBtn = document.getElementById('theme-toggle');
tBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  tBtn.textContent = document.body.classList.contains('light-mode') ? '🌙' : '🌞';
});

/* ─────────────────────────
   5.  PROFILE DROPDOWN     */
function toggleProfileMenu() {      // called from <img onclick="">
  const menu = document.getElementById('profileMenu');
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}
/* close when clicking outside */
document.addEventListener('click', e => {
  const menu = document.getElementById('profileMenu');
  if (menu && !menu.contains(e.target) && !e.target.classList.contains('menu-icon')) {
    menu.style.display = 'none';
  }
});

/* ─────────────────────────
   6.  CONTACT FORM (Formspree)  */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(() => { alert('✅ Message sent!'); form.reset(); })
      .catch(() => alert('❌ Could not send. Try later.'));
  });
}