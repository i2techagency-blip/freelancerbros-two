document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.studio-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    });
  }

  // Smooth scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));

  // Portfolio category filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const portfolioCards = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length && portfolioCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('btn-studio-dark');
          b.classList.add('btn-studio-outline');
        });
        btn.classList.remove('btn-studio-outline');
        btn.classList.add('btn-studio-dark');

        const filter = btn.getAttribute('data-filter');
        portfolioCards.forEach(card => {
          const cat = card.getAttribute('data-category');
          card.style.display = (filter === 'all' || filter === cat) ? 'block' : 'none';
        });
      });
    });
  }

  // Contact form handler
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const alertEl = document.getElementById('enquirySuccess');
      if (alertEl) alertEl.classList.remove('d-none');
      enquiryForm.reset();
    });
  }

  // Login form handler
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const alertEl = document.getElementById('loginNotice');
      if (alertEl) alertEl.classList.remove('d-none');
    });
  }

  // Back to top
  const topBtn = document.getElementById('backToTop');
  if (topBtn) {
    topBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});


// Interactive Scope & Timeline Estimator on Homepage
document.addEventListener("DOMContentLoaded", () => {
  const scopeBtns = document.querySelectorAll(".scope-option-btn");
  const estTimeline = document.getElementById("estTimeline");
  const estDeliverables = document.getElementById("estDeliverables");
  const estSeoNote = document.getElementById("estSeoNote");

  const scopeData = {
    website: {
      timeline: "1 – 2 Weeks",
      deliverables: "High-converting responsive website, fast Core Web Vitals, on-page SEO & lead form",
      seo: "Includes meta tags, schema markup, sitemap & Google Search Console readiness."
    },
    saas: {
      timeline: "3 – 6 Weeks",
      deliverables: "SaaS MVP / Web App, user auth, role dashboards, REST APIs & database setup",
      seo: "Built with clean routing, fast SSR/static rendering & structured landing pages."
    },
    crm: {
      timeline: "1 – 3 Weeks",
      deliverables: "Zoho CRM / Zoho One setup, auto lead routing, follow-up workflows & API webhooks",
      seo: "Captures organic & ad leads directly into CRM so zero inquiries slip through."
    },
    payments: {
      timeline: "1 – 2 Weeks",
      deliverables: "Razorpay / Stripe checkout, server-verified webhooks, receipts & order tracking",
      seo: "Frictionless mobile checkout designed to boost organic & paid conversion rates."
    }
  };

  if (scopeBtns.length && estTimeline && estDeliverables && estSeoNote) {
    scopeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        scopeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const key = btn.getAttribute("data-scope");
        const info = scopeData[key] || scopeData.website;
        estTimeline.textContent = info.timeline;
        estDeliverables.textContent = info.deliverables;
        estSeoNote.textContent = info.seo;
      });
    });
  }
});
