 // Intersection Observer for Animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.service-hero h2, .service-hero h4, .service-card, .building-list li, .partner-card, .infrapartner-card').forEach(el => {
      observer.observe(el);
    });

    // ================== Card Auto Flip with Dots ==================
const cards = document.querySelectorAll('.service-card');
const dotsContainer = document.querySelector('.services-dots');
let currentIndex = 0;
let autoFlip;

// Create dots dynamically
cards.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active'); // first active
  dot.addEventListener('click', () => {
    currentIndex = i;
    flipCard(currentIndex);
    updateDots();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// Flip function
function flipCard(index) {
  cards.forEach((card, i) => {
    card.querySelector('.card-inner').style.transform =
      i === index ? 'rotateY(180deg)' : 'rotateY(0deg)';
  });
  updateDots();
}

// Update dots
function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

// Auto flip every 5 seconds
function startAutoFlip() {
  autoFlip = setInterval(() => {
    flipCard(currentIndex);
    currentIndex = (currentIndex + 1) % cards.length;
    updateDots();
  }, 9000);
}

// Stop flipping
function stopAutoFlip() {
  clearInterval(autoFlip);
}

// Start on load
startAutoFlip();

// Pause on hover
cards.forEach(card => {
  card.addEventListener('mouseenter', stopAutoFlip);
  card.addEventListener('mouseleave', startAutoFlip);
});
