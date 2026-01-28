document.addEventListener('DOMContentLoaded', () => {
  const logo = document.querySelector('.logo-wrapper');
  if(!logo) return;

  logo.addEventListener('mouseenter', () => {
    logo.style.transform = 'scale(0.9)';
  });

  logo.addEventListener('mouseleave', () => {
    logo.style.transform = 'scale(0.85)';
  });
});
