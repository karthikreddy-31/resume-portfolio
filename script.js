// Smooth scroll
document.querySelectorAll('.nav-links a, .btn-primary').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      const targetPosition = target.offsetTop - 60;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  });
});
