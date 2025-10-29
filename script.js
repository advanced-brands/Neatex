// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Mobile navigation toggle
(function () {
  const header = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.navbar nav a');

  if (!toggle || !header) return;

  const setExpanded = (expanded) => {
    toggle.setAttribute('aria-expanded', expanded);
    if (expanded) header.classList.add('nav-open');
    else header.classList.remove('nav-open');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setExpanded(!isOpen);
  });

  // Close menu when a navigation link is clicked (useful for single-page behavior)
  navLinks.forEach(a => a.addEventListener('click', () => setExpanded(false)));

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setExpanded(false);
  });
})();
