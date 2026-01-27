const sections = document.querySelectorAll('.section');
const heroItems = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight / 1.2;

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < trigger) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });

  heroItems.forEach(item => {
    item.style.opacity = 1;
    item.style.transform = "translateY(0)";
  });
});
