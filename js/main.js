// Theme Manager Class
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || this.getSystemTheme();
    this.themeToggle = document.getElementById('theme-toggle');
    this.init();
  }

  // Get system theme preference
  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  // Initialize theme manager
  init() {
    this.applyTheme(this.theme);
    this.setupToggleButton();
    this.watchSystemTheme();
  }

  // Apply theme to document
  applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    this.theme = theme;
  }

  // Toggle between light and dark themes
  toggle() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', this.theme);
    this.applyTheme(this.theme);
  }

  // Setup toggle button event listener
  setupToggleButton() {
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggle());
    }
  }

  // Watch for system theme changes
  watchSystemTheme() {
    window.matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem('theme')) {
          this.theme = e.matches ? 'dark' : 'light';
          this.applyTheme(this.theme);
        }
      });
  }
}

// Mobile Menu Class
class MobileMenu {
  constructor() {
    this.menuButton = document.getElementById('mobile-menu-button');
    this.menu = document.getElementById('mobile-menu');
    this.init();
  }

  // Initialize mobile menu
  init() {
    if (this.menuButton && this.menu) {
      this.setupEventListeners();
    }
  }

  // Setup event listeners
  setupEventListeners() {
    // Toggle menu on button click
    this.menuButton.addEventListener('click', () => this.toggle());

    // Close menu when clicking on a link
    const menuLinks = this.menu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => this.close());
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.menu.contains(e.target) && !this.menuButton.contains(e.target)) {
        this.close();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.menu.classList.contains('hidden')) {
        this.close();
      }
    });
  }

  // Toggle menu visibility
  toggle() {
    const isHidden = this.menu.classList.contains('hidden');

    if (isHidden) {
      this.open();
    } else {
      this.close();
    }
  }

  // Open menu
  open() {
    this.menu.classList.remove('hidden');
    this.menuButton.setAttribute('aria-expanded', 'true');
  }

  // Close menu
  close() {
    this.menu.classList.add('hidden');
    this.menuButton.setAttribute('aria-expanded', 'false');
  }
}

// Smooth Scroll Class
class SmoothScroll {
  constructor() {
    this.init();
  }

  // Initialize smooth scroll
  init() {
    this.setupSmoothScrolling();
    this.setupScrollToTop();
  }

  // Setup smooth scrolling for anchor links
  setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        // Skip empty hrefs
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
          const navHeight = 64; // Height of fixed navigation
          const targetPosition = target.offsetTop - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update URL without jumping
          history.pushState(null, null, href);
        }
      });
    });
  }

  // Setup scroll to top button
  setupScrollToTop() {
    const scrollToTopButton = document.getElementById('scroll-to-top');

    if (scrollToTopButton) {
      scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }
}

// Navigation Highlight Class
class NavigationHighlight {
  constructor() {
    this.sections = document.querySelectorAll('section[id]');
    this.navLinks = document.querySelectorAll('nav a.nav-link');
    this.init();
  }

  // Initialize navigation highlighting
  init() {
    if (this.sections.length > 0 && this.navLinks.length > 0) {
      this.highlightOnScroll();
      window.addEventListener('scroll', () => this.highlightOnScroll());
    }
  }

  // Highlight active navigation link based on scroll position
  highlightOnScroll() {
    let current = '';

    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');

      if (href && href.slice(1) === current) {
        link.classList.add('active');
      }
    });
  }
}

// Initialize navigation highlight when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeNavigationHighlight);
} else {
  initializeNavigationHighlight();
}

function initializeNavigationHighlight() {
  new NavigationHighlight();
}
