/**
 * Main Application Logic for Juber Shaikh's Portfolio
 * Clean, modular, zero-dependency, high performance
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTypingEffect();
  initNavigation();
  initHeroProfileCard();
  initProjectFilters();
  initSkillTabs();
  initProjectModals();
  initContactForm();
  initCopyButtons();
  initScrollAnimations();
});

/* --- Theme Switcher --- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const storedTheme = localStorage.getItem('js_portfolio_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('js_portfolio_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} mode`);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
      themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      themeIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
      themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }
}

/* --- Dynamic Typing Title --- */
function initTypingEffect() {
  const target = document.getElementById('typed-role');
  if (!target) return;

  const roles = [
    'AI & Machine Learning Engineer',
    'Computer Vision & Edge AI Specialist',
    'Explainable AI & CyberSec Builder',
    'Deep Learning & LLM Integrator',
    'B.Tech AI & ML Scholar'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1800; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --- Navigation & Mobile Drawer --- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll effect on Navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    let scrollPos = window.scrollY + 200;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile menu toggle
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      hamburgerBtn.innerHTML = isOpen
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburgerBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      });
    });
  }
}

/* --- 3D Hero Profile Card --- */
function initHeroProfileCard() {
  const card = document.getElementById('profile-card-3d');
  const glare = document.getElementById('card-glare');

  // 3D Tilt & Parallax
  if (card) {
    const maxTilt = 12; // max tilt in degrees

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      if (glare) {
        glare.style.opacity = '0';
      }
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out';
    });
  }
}

/* --- Project Filtering --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --- Skills Tab Switching --- */
function initSkillTabs() {
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      skillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const targetCategory = tab.dataset.skillType;

      skillCards.forEach((card) => {
        const cardCategory = card.dataset.skillGroup;
        if (targetCategory === 'all' || cardCategory === targetCategory) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --- Project Modals --- */
const projectData = {
  safeseva: {
    title: 'Safe Seva (USCA) — AI Cybersecurity Mobile Assistant',
    subtitle: 'Flutter • FastAPI • XGBoost • TensorFlow • SHAP & LIME • AES-256',
    category: 'AI Security & Deep Learning',
    period: 'May 2025 – March 2026',
    github: 'https://github.com/jubers-AI',
    overview:
      'Safe Seva is an enterprise-grade mobile cybersecurity intelligence platform. It features machine learning models (XGBoost & TensorFlow) for real-time mobile threat detection with full explainability powered by SHAP & LIME algorithms. It also includes an AES-256 zero-knowledge password vault, embedded VPN proxy tunnel, and tracker blocker.',
    architecture: [
      'Client: Flutter cross-platform mobile application with sleek dark theme UI',
      'Backend: Python FastAPI high-throughput asynchronous REST API microservices',
      'ML Pipeline: XGBoost decision forest & TensorFlow neural network for malicious telemetry classification',
      'Explainability Layer: SHAP TreeExplainer & LIME local surrogate explanations for transparent risk attribution',
      'Security: AES-256 Galois/Counter Mode (GCM) local database encryption and secure keystore storage'
    ],
    outcomes: [
      'Achieved 96.8% accuracy on malware signature & anomalous traffic detection',
      'Sub-20ms model inference latency optimized for mobile device interaction',
      'Zero-knowledge architecture ensuring total user privacy'
    ]
  },
  anpr: {
    title: 'Automated License Plate Recognition (ANPR) & Traffic Analytics',
    subtitle: 'Python • OpenCV • YOLO / CNN • Pandas • Seaborn • Scikit-learn',
    category: 'Computer Vision & Data Science',
    period: 'May 2025 – Aug 2025 (Domain Computer Internship)',
    github: 'https://github.com/jubers-AI',
    overview:
      'Developed during internship at Domain Computer (Kolhapur), this system extracts vehicle license plates from camera feeds using OpenCV contouring and CNN feature extraction, paired with an automated data analytics pipeline to track traffic flow density and anomalies.',
    architecture: [
      'Image Pipeline: OpenCV grayscale conversion, Gaussian blur, Sobel filter, and edge detection',
      'Extraction Engine: Optical character recognition (OCR) and morphological filtering for accurate alphanumeric parsing',
      'Analytics Engine: Pandas & NumPy data processing pipelines structuring raw timestamped vehicle records',
      'Visualization: Seaborn & Matplotlib heatmaps for traffic volume trends and peak-hour density forecasting'
    ],
    outcomes: [
      'Successfully extracted and parsed vehicle plates across varying illumination conditions',
      'Automated daily vehicle logging saving hours of manual security verification',
      'Implemented exploratory data analysis (EDA) dashboard for regional traffic pattern insights'
    ]
  },
  aiassistant: {
    title: 'DevCompanion AI — Developer Assistant & Collaboration Visualizer',
    subtitle: 'Python • Flask • Flutter • LLMs & NLP • Firebase • GitHub API',
    category: 'Intelligent Agents & LLMs',
    period: 'June 2025 – Present',
    github: 'https://github.com/jubers-AI',
    overview:
      'A personal AI assistant for software developers. Combines LLM-driven code intelligence and context-aware responses with GitHub OAuth integration to analyze repository history, visualize team collaboration metrics, and automate developer daily briefings.',
    architecture: [
      'Frontend: Flutter desktop & mobile client with markdown rendering and real-time chat streaming',
      'API Backend: Python Flask RESTful API with asynchronous worker queues',
      'Integrations: GitHub REST API with OAuth 2.0 authentication to fetch commits, PRs, and commit velocity',
      'LLM Stack: Prompt-engineered NLP pipeline for code reviews, commit summarization, and task decomposition'
    ],
    outcomes: [
      'Integrated GitHub repository analytics graph visualizing commit cadence and contributor distribution',
      'Context-aware code explanation and debugging assistant with zero setup friction',
      'Seamless multi-platform Flutter experience connected to secure Firebase authentication'
    ]
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalCategory = document.getElementById('modal-category');
  const modalOverview = document.getElementById('modal-overview');
  const modalArchList = document.getElementById('modal-arch-list');
  const modalOutcomesList = document.getElementById('modal-outcomes-list');
  const modalGithubLink = document.getElementById('modal-github-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const triggers = document.querySelectorAll('[data-modal-target]');

  triggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.dataset.modalTarget;
      const data = projectData[projKey];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalSubtitle.textContent = data.subtitle;
      modalCategory.textContent = data.category;
      modalOverview.textContent = data.overview;
      modalGithubLink.setAttribute('href', data.github);

      modalArchList.innerHTML = data.architecture.map((item) => `<li>${item}</li>`).join('');
      modalOutcomesList.innerHTML = data.outcomes.map((item) => `<li>${item}</li>`).join('');

      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* --- Copy to Clipboard --- */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.dataset.copyText;
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied! ✓';
        btn.style.backgroundColor = 'var(--accent-emerald)';
        btn.style.color = '#070B14';
        btn.style.borderColor = 'var(--accent-emerald)';

        showToast(`Copied to clipboard: ${textToCopy}`);

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.backgroundColor = '';
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2200);
      });
    });
  });
}

/* --- Contact Form --- */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;

    if (!name || !email || !message) {
      showToast('Please fill in all fields.');
      return;
    }

    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg> Sending...`;
    submitBtn.disabled = true;

    // Simulate reliable submission
    setTimeout(() => {
      submitBtn.innerHTML = `Message Sent! ✓`;
      submitBtn.style.background = 'var(--accent-emerald)';
      submitBtn.style.color = '#070B14';
      showToast(`Thank you, ${name}! Your message has been prepared.`);

      // Also trigger mailto window as direct contact
      const mailtoUrl = `mailto:jubers.0531@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      window.open(mailtoUrl, '_blank');

      setTimeout(() => {
        contactForm.reset();
        submitBtn.innerHTML = originalBtnHtml;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
      }, 3000);
    }, 1000);
  });
}

/* --- Toast Notifications --- */
function showToast(message) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* --- Scroll Animations (IntersectionObserver) --- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.skill-progress-fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          // Animate progress bars if inside this element or is one
          const bars = entry.target.querySelectorAll('.skill-progress-fill');
          bars.forEach((bar) => {
            const targetWidth = bar.dataset.progress || '80%';
            bar.style.width = targetWidth;
          });

          if (entry.target.classList.contains('skill-progress-fill')) {
            const targetWidth = entry.target.dataset.progress || '80%';
            entry.target.style.width = targetWidth;
          }
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
  progressBars.forEach((bar) => observer.observe(bar));
}
