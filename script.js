// ============================================================================
// EDIT TYPING EFFECT PHRASES HERE
// ============================================================================
const TYPING_PHRASES = [
  "SQL & Python Analyst",
  "Power BI & Excel Specialist",
  "Data Storytelling & EDA",
  "Turning Data Into Decisions"
];

// ============================================================================
// EDIT YOUR PROJECT DETAILS HERE
// Add, edit, or remove objects in this array to update project cards.
// Make sure image paths match: images/project1.png ... images/project7.png
// ============================================================================
const PROJECTS_DATA = [
  {
    id: 1,
    title: "Sales & Revenue Performance Dashboard",
    image: "images/project1.png",
    description:
      "Interactive executive dashboard tracking regional sales, profit margins, discounting impact, and monthly targets across product lines.",
    tools: ["Power BI", "DAX", "Excel"],
    insight:
      "Identified 3 low-margin product categories dragging net profit by 14%, enabling targeted pricing adjustments.",
    githubUrl: "https://github.com/your-username/sales-revenue-dashboard",
    demoUrl: "https://your-demo-link.com/project1"
  },
  {
    id: 2,
    title: "Customer Churn & Cohort Retention Analysis",
    image: "images/project2.png",
    description:
      "End-to-end SQL and Python cohort analysis examining subscription renewal rates, support ticket spikes, and early churn signals.",
    tools: ["SQL", "Python", "Pandas", "Seaborn"],
    insight:
      "Customers with 2+ unresolved tickets in their first 30 days churned at 2.6x the baseline rate.",
    githubUrl: "https://github.com/your-username/customer-churn-analysis",
    demoUrl: "https://your-demo-link.com/project2"
  },
  {
    id: 3,
    title: "E-Commerce Funnel & Conversion Optimization",
    image: "images/project3.png",
    description:
      "Multi-step funnel analysis from product view to checkout completion across desktop and mobile traffic sources.",
    tools: ["SQL", "Tableau", "Excel"],
    insight:
      "Mobile checkout drop-off reached 61% at payment entry, highlighting a high-impact UX and checkout optimization opportunity.",
    githubUrl: "https://github.com/your-username/ecommerce-funnel-analysis",
    demoUrl: "https://your-demo-link.com/project3"
  },
  {
    id: 4,
    title: "Retail Inventory & Stockout Risk Tracker",
    image: "images/project4.png",
    description:
      "Inventory health model evaluating days-of-supply, reorder points, slow-moving SKUs, and seasonal demand fluctuations.",
    tools: ["Excel", "Power Query", "Power BI"],
    insight:
      "Flagged 28 fast-moving SKUs at high stockout risk during peak weeks and identified tied-up capital in slow stock.",
    githubUrl: "https://github.com/your-username/retail-inventory-tracker",
    demoUrl: "https://your-demo-link.com/project4"
  },
  {
    id: 5,
    title: "Exploratory Data Analysis on Marketing Campaigns",
    image: "images/project5.png",
    description:
      "Statistical EDA comparing CAC, ROAS, click-through rates, and conversion efficiency across paid search, social, and email channels.",
    tools: ["Python", "Pandas", "Matplotlib", "SciPy"],
    insight:
      "Paid search and targeted email delivered 38% lower CAC than broad social ads while maintaining higher 60-day LTV.",
    githubUrl: "https://github.com/your-username/marketing-campaign-eda",
    demoUrl: "https://your-demo-link.com/project5"
  },
  {
    id: 6,
    title: "Financial Expense & Budget Variance Report",
    image: "images/project6.png",
    description:
      "Departmental budget vs. actuals reporting model highlighting cost variances, run-rate projections, and recurring vendor spend.",
    tools: ["Excel", "Power BI", "SQL"],
    insight:
      "Uncovered $42K in annualized overlapping SaaS licenses and recurring overages across operating departments.",
    githubUrl: "https://github.com/your-username/financial-variance-report",
    demoUrl: "https://your-demo-link.com/project6"
  },
  {
    id: 7,
    title: "Healthcare Operations & Wait-Time Analytics",
    image: "images/project7.png",
    description:
      "Operational analytics study examining appointment no-shows, peak arrival hours, and clinic throughput bottlenecks.",
    tools: ["SQL", "Python", "Tableau"],
    insight:
      "Monday morning slots experienced peak wait times; staggering appointment blocks projected a 22% reduction in wait duration.",
    githubUrl: "https://github.com/your-username/healthcare-wait-time-analytics",
    demoUrl: "https://your-demo-link.com/project7"
  }
];

// ============================================================================
// RENDER PROJECT CARDS DYNAMICALLY
// ============================================================================
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = PROJECTS_DATA.map((project, index) => {
    const toolBadges = project.tools
      .map((tool) => `<span class="tool-tag">${escapeHtml(tool)}</span>`)
      .join("");

    return `
      <article class="project-card glass-card reveal" style="transition-delay: ${(index % 3) * 70}ms;">
        <div class="project-thumb-wrap">
          <img
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(project.title)} screenshot"
            class="project-thumb"
            loading="lazy"
          />
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <div class="project-tools">${toolBadges}</div>
          <div class="project-insight">
            <strong>Key Insight:</strong> ${escapeHtml(project.insight)}
          </div>
          <div class="project-footer">
            <div class="project-links">
              <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">
                <i class="fa-brands fa-github"></i> GitHub
              </a>
              <a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
              </a>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectModal(${project.id})">
              Details
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Escape HTML helper for safe rendering
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ============================================================================
// PROJECT DETAIL MODAL
// ============================================================================
function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find((p) => p.id === projectId);
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  if (!project || !modal || !modalBody) return;

  const toolBadges = project.tools
    .map((tool) => `<span class="tool-tag">${escapeHtml(tool)}</span>`)
    .join("");

  modalBody.innerHTML = `
    <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" class="modal-img" />
    <div class="project-tools" style="margin-bottom: 0.75rem;">${toolBadges}</div>
    <h3>${escapeHtml(project.title)}</h3>
    <p>${escapeHtml(project.description)}</p>
    <div class="project-insight">
      <strong>Key Insight:</strong> ${escapeHtml(project.insight)}
    </div>
    <div class="modal-actions">
      <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        <i class="fa-brands fa-github"></i> View on GitHub
      </a>
      <a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Live Demo
      </a>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ============================================================================
// TYPING EFFECT
// ============================================================================
function initTypingEffect() {
  const target = document.getElementById("typedText");
  if (!target || TYPING_PHRASES.length === 0) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      charIndex--;
      target.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex++;
      target.textContent = currentPhrase.substring(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      delay = 350;
    }

    setTimeout(tick, delay);
  }

  tick();
}

// ============================================================================
// NAVBAR SCROLL, MOBILE MENU & ACTIVE LINK HIGHLIGHT
// ============================================================================
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }

    let currentSectionId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (window.scrollY >= top) {
        currentSectionId = section.getAttribute("id");
      }
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
    });
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }
}

// ============================================================================
// SCROLL REVEAL & SKILL PROGRESS BARS
// ============================================================================
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  const skillCards = document.querySelectorAll(".skill-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          if (entry.target.classList.contains("skill-card")) {
            const level = entry.target.getAttribute("data-level") || "80";
            const fill = entry.target.querySelector(".progress-fill");
            if (fill) {
              fill.style.width = `${level}%`;
            }
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Fallback in case skill cards are already in view
  skillCards.forEach((card) => {
    const level = card.getAttribute("data-level") || "80";
    const fill = card.querySelector(".progress-fill");
    if (fill && card.getBoundingClientRect().top < window.innerHeight) {
      fill.style.width = `${level}%`;
    }
  });
}

// ============================================================================
// CONTACT FORM HANDLER
// ============================================================================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const subject = document.getElementById("senderSubject")?.value.trim() || "";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    if (!name || !email || !subject || !message) {
      statusEl.textContent = "Please fill out all fields before sending.";
      return;
    }

    // EDIT YOUR DESTINATION EMAIL HERE FOR MAILTO FALLBACK
    const recipientEmail = "alex.morgan@example.com";
    const mailtoLink = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
      `${subject} (from ${name})`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    statusEl.textContent = "Opening your email client... Or email alex.morgan@example.com directly.";
    window.location.href = mailtoLink;
    form.reset();
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initTypingEffect();
  initNavigation();
  initScrollAnimations();
  initContactForm();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const modalClose = document.getElementById("modalClose");
  const modal = document.getElementById("projectModal");
  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
});