document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  const isEnglish = path.split("/").includes("en");
  const page = path.match(/\/(cv|publications)(?:\.html)?\/?$/)?.[1];
  const translations = {
    "ホーム": ["Home", "index"],
    "研究": ["Research", "research"],
    "業績": ["Publications", "publications"],
    "経歴": ["CV", "cv"]
  };

  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    const text = link.textContent.trim();
    const destination = translations[text];
    if (text === "日本語" || text === "English") {
      if (page) {
        link.href = text === "English" ? `/en/${page}.html` : `/${page}.html`;
      }
    } else if (isEnglish && destination) {
      const [label, target] = destination;
      const current = page === target;
      link.querySelector(".menu-text").textContent = label;
      link.href = `/en/${target}.html`;
      if (current) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    }
  });
});
