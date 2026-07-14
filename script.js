const iconOptions = {
  attrs: {
    "stroke-width": 2,
  },
};

if (window.lucide) {
  window.lucide.createIcons(iconOptions);
}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#navLinks");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) window.lucide.createIcons(iconOptions);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
    if (navToggle) navToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons(iconOptions);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const countNumbers = () => {
  document.querySelectorAll("[data-count]").forEach((element) => {
    const target = Number(element.dataset.count);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
};

const statsPanel = document.querySelector(".stats-panel");
if (statsPanel) {
  const statsObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        countNumbers();
        statsObserver.disconnect();
      }
    },
    { threshold: 0.45 }
  );
  statsObserver.observe(statsPanel);
}

const filterProperties = () => {
  const budget = document.querySelector("#budgetFilter")?.value || "all";
  const location = document.querySelector("#locationFilter")?.value || "all";
  const type = document.querySelector("#typeFilter")?.value || "all";

  document.querySelectorAll(".property-card").forEach((card) => {
    const budgetMatch = budget === "all" || card.dataset.budget === budget;
    const locationMatch = location === "all" || card.dataset.location === location;
    const typeMatch = type === "all" || card.dataset.type === type;
    card.style.display = budgetMatch && locationMatch && typeMatch ? "" : "none";
  });
};

["#budgetFilter", "#locationFilter", "#typeFilter"].forEach((selector) => {
  document.querySelector(selector)?.addEventListener("change", filterProperties);
});

const testimonials = [
  {
    name: "Rahul Mehra",
    role: "Homeowner, Noida",
    quote:
      "The Suvidaha team handled our home construction and interiors with excellent coordination. The final finish felt premium and the handover was smooth.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Priya Sharma",
    role: "Apartment Owner, Delhi",
    quote:
      "They redesigned our kitchen, wardrobes, lighting, and living room with great attention to space planning. The site team was punctual and professional.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Amit Bansal",
    role: "Factory Owner, Faridabad",
    quote:
      "Their electrical supervisors were thorough with panel installation and industrial lighting. The documentation and safety checks gave us confidence.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
  },
];

let testimonialIndex = 0;

const renderTestimonial = () => {
  const item = testimonials[testimonialIndex];
  const image = document.querySelector("#testimonialImage");
  const quote = document.querySelector("#testimonialQuote");
  const name = document.querySelector("#testimonialName");
  const role = document.querySelector("#testimonialRole");

  if (!image || !quote || !name || !role) return;
  image.src = item.image;
  image.alt = `${item.name} profile`;
  quote.textContent = item.quote;
  name.textContent = item.name;
  role.textContent = item.role;
};

document.querySelector("#prevTestimonial")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

document.querySelector("#nextTestimonial")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});

setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}, 5200);

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");

document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = button.dataset.full;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

const closeLightbox = () => {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("open");
  lightboxImage.removeAttribute("src");
  document.body.style.overflow = "";
};

document.querySelector("#closeLightbox")?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

const filterBlogs = () => {
  const query = (document.querySelector("#blogSearch")?.value || "").toLowerCase().trim();
  const activeCategory = document.querySelector(".category-pills button.active")?.dataset.category || "all";

  document.querySelectorAll(".blog-card").forEach((card) => {
    const text = card.textContent.toLowerCase();
    const categoryMatch = activeCategory === "all" || card.dataset.category === activeCategory;
    const queryMatch = !query || text.includes(query);
    card.style.display = categoryMatch && queryMatch ? "" : "none";
  });
};

document.querySelector("#blogSearch")?.addEventListener("input", filterBlogs);

document.querySelectorAll(".category-pills button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-pills button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterBlogs();
  });
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button[type='submit']");
    const originalText = button?.textContent || "Submit";

    if (button) {
      button.textContent = "Submitted";
      button.disabled = true;
    }

    setTimeout(() => {
      form.reset();
      if (button) {
        button.textContent = originalText;
        button.disabled = false;
      }
    }, 1800);
  });
});
