const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("show");
  });

  document.querySelectorAll(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        mainNav.classList.remove("show");
      }
    });
  });
}
const themeToggle = document.getElementById("themeToggle");
function updateThemeIcon() {
  if (!themeToggle) return;
  themeToggle.innerHTML = document.body.classList.contains("light") ? "☀️" : "🌙";
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
    updateThemeIcon();
  });
}
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
  }
  updateThemeIcon();
});
const revealElements = document.querySelectorAll(
  ".panel, .mini-card, .hero-section, .contact-bar, .stat-card, .timeline-item, .philosophy-card, .fact-card"
);
revealElements.forEach(el => el.classList.add("reveal"));
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.12,
  }
);
revealElements.forEach((el) => observer.observe(el));
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
const railLinks = document.querySelectorAll(".side-rail .rail-btn");
function setActiveLinks() {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
  railLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}
window.addEventListener("scroll", setActiveLinks);
window.addEventListener("load", setActiveLinks);
document.querySelectorAll(".project-item").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateX(8px)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateX(0px)";
  });
});
document.querySelectorAll(".cta, .contact-btn").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-4px) scale(1.02)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0px) scale(1)";
  });
});
document.querySelectorAll(".pill-row span, .skills-grid span").forEach((pill) => {
  pill.addEventListener("mouseenter", () => {
    pill.style.transform = "translateY(-3px)";
  });
  pill.addEventListener("mouseleave", () => {
    pill.style.transform = "translateY(0)";
  });
});
const certModal = document.getElementById("certModal");
const certImg = document.getElementById("certImg");
const certModalTitle = document.getElementById("certModalTitle");

function openCert(imagePath, title) {
  certImg.src = imagePath;
  certModalTitle.innerText = title || "";
  certModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCert() {
  certModal.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCert();
});
/* SCROLL PROGRESS BAR — visual metaphor for the growth journey */
const scrollProgress = document.getElementById("scrollProgress");
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + "%";
}
window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("load", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

/* ANIMATED STAT COUNTERS */
const statCards = document.querySelectorAll(".stat-card[data-count]");
function animateCount(card) {
  const target = parseFloat(card.getAttribute("data-count"));
  const suffix = card.getAttribute("data-suffix") || "";
  const isDecimal = card.getAttribute("data-count").includes(".");
  const numEl = card.querySelector(".stat-number");
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    numEl.textContent = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      numEl.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
    }
  }
  requestAnimationFrame(tick);
}

if (statCards.length) {
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  statCards.forEach((card) => statObserver.observe(card));
}

/* MOUSE-TILT PARALLAX ON PROFILE PHOTO */
const glassWindow = document.getElementById("glassWindow");
if (glassWindow && window.matchMedia("(hover: hover)").matches) {
  const heroImage = glassWindow.closest(".hero-image");
  heroImage.addEventListener("mousemove", (e) => {
    const rect = heroImage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    glassWindow.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  heroImage.addEventListener("mouseleave", () => {
    glassWindow.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
  });
}

/* SKILL BAR FILL ANIMATION */
const skillBars = document.querySelectorAll(".skill-bar-fill");
if (skillBars.length) {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("filled");
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillBars.forEach((bar) => skillObserver.observe(bar));
}