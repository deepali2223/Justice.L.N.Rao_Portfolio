document.addEventListener('DOMContentLoaded', function () {
  // fade-in animations
  const faders = document.querySelectorAll('.fade');
  const obsOptions = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, obsOptions);
  faders.forEach(el => observer.observe(el));

  // Career dropdown toggle on click
  const dropdownParent = document.querySelector('.has-dropdown');
  const dropdownLink = dropdownParent?.querySelector('a');
  const dropdownMenu = dropdownParent?.querySelector('.dropdown');

  if (dropdownParent && dropdownLink && dropdownMenu) {
    dropdownLink.addEventListener('click', (e) => {
      e.preventDefault(); // stop default link navigation
      dropdownParent.classList.toggle('open');
      e.stopPropagation(); // prevent triggering window click
    });

    // close dropdown when clicking outside
    window.addEventListener('click', (e) => {
      if (!dropdownParent.contains(e.target)) {
        dropdownParent.classList.remove('open');
      }
    });
  }
});
