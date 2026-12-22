// Κινητό: το κουμπί ανοίγει το μενού σε όλη την οθόνη
const root = document.documentElement;
const burger = document.querySelector('.burger');
const setMenu = (open) => {
  root.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Κλείσιμο μενού' : 'Μενού');
};
burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !root.classList.contains('menu-open')) return;
  setMenu(false);
  burger.focus();
});
matchMedia('(max-width: 1023px)').addEventListener('change', () => setMenu(false));

// Η λίστα «Προϊόντα» στο μενού: ανοίγει με κλικ, κλείνει με κλικ απ' έξω ή Esc
const drop = document.querySelector('.drop');
const dropButton = drop.querySelector('button');
const setDrop = (open) => dropButton.setAttribute('aria-expanded', open);
dropButton.addEventListener('click', () => setDrop(dropButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', (e) => { if (!drop.contains(e.target)) setDrop(false); });
drop.addEventListener('focusout', (e) => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) setDrop(false); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || dropButton.getAttribute('aria-expanded') !== 'true') return;
  setDrop(false);
  dropButton.focus();
});

// Κίνηση από το hero και κάτω. Χωρίς JavaScript ή με «μειωμένη κίνηση», όλα φαίνονται κανονικά.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');

  // Τίτλοι, κείμενα και φωτογραφίες εμφανίζονται μία φορά, όταν φτάνουν στην οθόνη
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('main h2, main .text, .frame, address').forEach((el) => seen.observe(el));

  // Σελίδα καφέδων: οι φωτογραφίες κινούνται λίγο πιο αργά από τη σελίδα
  const photos = document.querySelectorAll('.scene-row img');
  if (photos.length) {
    let waiting = false;
    const move = () => {
      waiting = false;
      photos.forEach((img) => {
        const b = img.parentElement.getBoundingClientRect();
        if (b.top > innerHeight || b.bottom < 0) return;
        const t = (b.top + b.height / 2 - innerHeight / 2) / (innerHeight / 2 + b.height / 2);
        img.style.translate = `0 ${(t * -5).toFixed(2)}%`;
      });
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(move); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    move();
  }

  // Αρχική: η φωτογραφία της ιστορίας κινείται λίγο πιο αργά από τη σελίδα
  const story = document.querySelector('.story');
  if (story) {
    const photo = story.querySelector('img');

    let queued = false;
    const update = () => {
      queued = false;
      const vh = innerHeight;
      const b = story.getBoundingClientRect();
      if (b.top < vh && b.bottom > 0) {
        const t = (b.top + b.height / 2 - vh / 2) / (vh / 2 + b.height / 2);
        photo.style.transform = `translateY(${(t * -5).toFixed(2)}%) scale(1.12)`;
      }
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    update();
  }
}
