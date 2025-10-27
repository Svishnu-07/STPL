document.addEventListener('DOMContentLoaded', () => {
  // Menu Toggle
  const menuIcon = document.getElementById('menu-icon');
  const navLinks = document.getElementById('nav-links');

  if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuIcon.classList.toggle('open');
      const expanded = navLinks.classList.contains('open');
      menuIcon.setAttribute('aria-expanded', expanded);
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuIcon.classList.remove('open');
        menuIcon.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuIcon.classList.remove('open');
        menuIcon.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Back to Top
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    let ticking = false;
    const updateButton = () => {
      if (window.scrollY > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateButton);
        ticking = true;
      }
    });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Slider
  const slides = document.querySelector('.slides');
  const slideElements = document.querySelectorAll('.slide');
  const prev = document.querySelector('.arrow.prev');
  const next = document.querySelector('.arrow.next');
  const dots = document.querySelectorAll('.dot');
  let index = 0;
  let forward = true;
  const autoSlideInterval = 5000; // Customizable: time between slides in milliseconds
  let autoSlideTimer;

  // Function to show a specific slide
  function showSlide(i) {
    index = (i + slideElements.length) % slideElements.length; // Ensure index stays within bounds
    slides.style.transform = `translateX(${-index * 100}%)`;
    
    // Update active dot
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
      dot.setAttribute('aria-selected', idx === index ? 'true' : 'false');
    });
    
    // Update slide ARIA attributes
    slideElements.forEach((slide, idx) => {
      slide.setAttribute('aria-hidden', idx !== index ? 'true' : 'false');
    });
  }

  // Auto-slide function with ping-pong effect
  function autoSlide() {
    if (forward) {
      index++;
      if (index === slideElements.length - 1) forward = false; // Reverse at last slide
    } else {
      index--;
      if (index === 0) forward = true; // Reverse at first slide
    }
    showSlide(index);
  }

  // Start auto-slide
  function startAutoSlide() {
    autoSlideTimer = setInterval(autoSlide, autoSlideInterval);
  }

  // Stop auto-slide (e.g., for user interaction)
  function stopAutoSlide() {
    clearInterval(autoSlideTimer);
  }

  // Navigation arrows
  if (next && prev) {
    next.addEventListener('click', () => {
      stopAutoSlide();
      forward = true;
      showSlide(index + 1);
      startAutoSlide();
    });

    prev.addEventListener('click', () => {
      stopAutoSlide();
      forward = false;
      showSlide(index - 1);
      startAutoSlide();
    });
  }

  // Dots navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopAutoSlide();
      index = i;
      forward = i === slideElements.length - 1 ? false : true;
      showSlide(i);
      startAutoSlide();
    });
  });

  // Pause auto-slide on hover
  slides.parentElement.addEventListener('mouseenter', stopAutoSlide);
  slides.parentElement.addEventListener('mouseleave', startAutoSlide);

  // Initialize slider
  showSlide(index);
  startAutoSlide();

  // NEW: Testimonials Carousel
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialPrev = document.querySelector('.testimonial-prev');
  const testimonialNext = document.querySelector('.testimonial-next');
  let testimonialIndex = 0;

  function showTestimonial(i) {
    testimonialIndex = (i + testimonialSlides.length) % testimonialSlides.length;
    testimonialSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === testimonialIndex);
      slide.setAttribute('aria-hidden', idx !== testimonialIndex ? 'true' : 'false');
    });
  }

  if (testimonialPrev && testimonialNext) {
    testimonialNext.addEventListener('click', () => {
      showTestimonial(testimonialIndex + 1);
    });

    testimonialPrev.addEventListener('click', () => {
      showTestimonial(testimonialIndex - 1);
    });
  }

  // Initialize testimonials
  showTestimonial(testimonialIndex);
});



// Testimonials Carousel
document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let currentSlide = 0;

  function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => {
      slide.classList.remove('active');
    });
    
    // Show current slide
    slides[index].classList.add('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  // Event listeners
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Auto-advance every 3 seconds (optional)
  let autoAdvance = setInterval(nextSlide, 3000);

  // Pause auto-advance on hover
  const carousel = document.querySelector('.testimonials-carousel');
  carousel.addEventListener('mouseenter', () => clearInterval(autoAdvance));
  carousel.addEventListener('mouseleave', () => {
    autoAdvance = setInterval(nextSlide, 3000);
  });

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (document.activeElement === prevBtn || document.activeElement === nextBtn) {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    }
  });
});


const title = document.querySelector('.title');
title.textContent = title.textContent
  .toLowerCase()
  .replace(/\b\w/g, char => char.toUpperCase());


