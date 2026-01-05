// Scroll Animations Class
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    this.init();
  }

  // Initialize scroll animations
  init() {
    this.setupIntersectionObserver();
    this.setupScrollProgress();
  }

  // Setup Intersection Observer for scroll animations
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          // Unobserve after animation to improve performance
          observer.unobserve(entry.target);
        }
      });
    }, this.observerOptions);

    // Observe all elements with .animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => {
      observer.observe(el);
    });
  }

  // Setup scroll progress bar
  setupScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');

    if (progressBar) {
      window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        progressBar.style.width = scrollPercent + '%';
      }, { passive: true });
    }
  }
}

// Project Cards Class
class ProjectCards {
  constructor() {
    this.cards = document.querySelectorAll('.project-card');
    this.init();
  }

  // Initialize project cards
  init() {
    if (this.cards.length > 0) {
      this.setupCardEffects();
    }
  }

  // Setup card hover effects
  setupCardEffects() {
    this.cards.forEach((card, index) => {
      // Add stagger class for sequential animations
      card.classList.add(`stagger-${(index % 6) + 1}`);

      // Enhanced hover effect with 3D tilt (optional)
      card.addEventListener('mouseenter', (e) => {
        this.handleMouseEnter(e.currentTarget);
      });

      card.addEventListener('mouseleave', (e) => {
        this.handleMouseLeave(e.currentTarget);
      });

      // Parallax effect on mouse move (optional)
      card.addEventListener('mousemove', (e) => {
        this.handleMouseMove(e);
      });
    });
  }

  // Handle mouse enter
  handleMouseEnter(card) {
    const overlay = card.querySelector('.card-overlay');
    if (overlay) {
      overlay.style.opacity = '1';
    }
  }

  // Handle mouse leave
  handleMouseLeave(card) {
    const overlay = card.querySelector('.card-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
    }

    // Reset any transformations
    card.style.transform = '';
  }

  // Handle mouse move for subtle parallax effect
  handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    // Apply subtle 3D tilt effect
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }
}

// Typing Effect Class (Optional - for Hero section)
class TypingEffect {
  constructor(element, texts, speed = 100, deleteSpeed = 50, pauseTime = 2000) {
    this.element = element;
    this.texts = Array.isArray(texts) ? texts : [texts];
    this.speed = speed;
    this.deleteSpeed = deleteSpeed;
    this.pauseTime = pauseTime;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;

    if (this.element) {
      this.type();
    }
  }

  // Type text character by character
  type() {
    const currentText = this.texts[this.textIndex];

    if (this.isDeleting) {
      // Delete character
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      // Add character
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    // Determine typing speed
    let typeSpeed = this.isDeleting ? this.deleteSpeed : this.speed;

    // Check if word is complete
    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = this.pauseTime; // Pause at end of word
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      typeSpeed = 500; // Brief pause before starting new word
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// Parallax Scroll Effect (Optional)
class ParallaxScroll {
  constructor() {
    this.parallaxElements = document.querySelectorAll('[data-parallax]');
    this.init();
  }

  // Initialize parallax effect
  init() {
    if (this.parallaxElements.length > 0) {
      window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    }
  }

  // Handle scroll for parallax
  handleScroll() {
    const scrolled = window.pageYOffset;

    this.parallaxElements.forEach(element => {
      const speed = element.dataset.parallax || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }
}

// Image Lazy Loading with Fade In
class LazyImageLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src]');
    this.init();
  }

  // Initialize lazy loading
  init() {
    if ('IntersectionObserver' in window) {
      this.setupObserver();
    } else {
      // Fallback for browsers without IntersectionObserver
      this.loadAllImages();
    }
  }

  // Setup Intersection Observer for lazy loading
  setupObserver() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          this.loadImage(img);
          observer.unobserve(img);
        }
      });
    });

    this.images.forEach(img => {
      imageObserver.observe(img);
    });
  }

  // Load single image
  loadImage(img) {
    const src = img.dataset.src;
    if (src) {
      img.classList.add('loading');
      img.src = src;
      img.addEventListener('load', () => {
        img.classList.remove('loading');
        img.removeAttribute('data-src');
      });
    }
  }

  // Load all images (fallback)
  loadAllImages() {
    this.images.forEach(img => this.loadImage(img));
  }
}

// Performance Monitoring (Optional)
class PerformanceMonitor {
  constructor() {
    this.init();
  }

  // Initialize performance monitoring
  init() {
    // Log page load time
    window.addEventListener('load', () => {
      const perfData = performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(`Page loaded in ${pageLoadTime}ms`);
    });
  }
}

// Scroll-triggered Counter Animation (Optional)
class CounterAnimation {
  constructor(element, target, duration = 2000) {
    this.element = element;
    this.target = parseInt(target);
    this.duration = duration;
    this.hasAnimated = false;

    if (this.element) {
      this.setupObserver();
    }
  }

  // Setup observer to trigger animation when visible
  setupObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimated) {
          this.animate();
          this.hasAnimated = true;
        }
      });
    }, { threshold: 0.5 });

    observer.observe(this.element);
  }

  // Animate counter
  animate() {
    const startTime = performance.now();
    const startValue = 0;

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / this.duration, 1);

      // Easing function (ease out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (this.target - startValue) * easeOut);

      this.element.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        this.element.textContent = this.target;
      }
    };

    requestAnimationFrame(updateCounter);
  }
}

// Export classes if using modules (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ScrollAnimations,
    ProjectCards,
    TypingEffect,
    ParallaxScroll,
    LazyImageLoader,
    PerformanceMonitor,
    CounterAnimation
  };
}
