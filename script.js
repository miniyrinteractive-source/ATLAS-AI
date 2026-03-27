const progressValue = document.querySelector(".progress-value");
const sectionLinks = Array.from(document.querySelectorAll(".index-nav a"));
const sections = Array.from(document.querySelectorAll(".chapter[id]"));

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateProgress() {
  if (!progressValue) {
    return;
  }

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressValue.style.transform = `scaleX(${clamp(progress, 0, 1)})`;
}

function activateLink(sectionId) {
  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  });
}

function updateActiveSection() {
  if (!sections.length) {
    return;
  }

  const offset = window.scrollY + window.innerHeight * 0.22;
  let currentSection = sections[0].id;

  sections.forEach((section) => {
    if (offset >= section.offsetTop) {
      currentSection = section.id;
    }
  });

  activateLink(currentSection);
}

function observeReveals() {
  const revealNodes = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

observeReveals();
updateProgress();
updateActiveSection();

window.addEventListener(
  "scroll",
  () => {
    updateProgress();
    updateActiveSection();
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  updateProgress();
  updateActiveSection();
});
