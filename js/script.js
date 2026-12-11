document.addEventListener("DOMContentLoaded", () => {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-link")];

  const updateActiveLink = () => {
    const current = sections.reduce((active, section) => {
      return section.getBoundingClientRect().top <= 150 ? section : active;
    }, sections[0]);
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
});
