
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(0, 0, 0, 0.9)";
  } else {
    navbar.style.background = "rgba(0, 0, 0, 0.7)";
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');
  const dotsContainer = document.querySelector('.carousel-dots');

  let currentIndex = 0;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function updateCarousel() {
  const slideWidth = slides[0].getBoundingClientRect().width + 20; // 20 = total margin
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

  slides.forEach(slide => slide.classList.remove('active'));
  slides[currentIndex].classList.add('active');

  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentIndex].classList.add('active');

  // Hide/show buttons
  prevBtn.style.display = currentIndex === 0 ? 'none' : 'block';
  nextBtn.style.display = currentIndex === slides.length - 1 ? 'none' : 'block';
}


  // Buttons
  nextBtn.addEventListener('click', () => {
    currentIndex = Math.min(currentIndex + 1, slides.length - 1);
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(currentIndex - 1, 0);
    updateCarousel();
  });

  // Swipe support
  let startX = 0;
  let isDragging = false;

  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  track.addEventListener('touchmove', e => {
    if (!isDragging) return;
    const moveX = e.touches[0].clientX - startX;
    track.style.transition = 'none';
    const slideWidth = slides[0].getBoundingClientRect().width + 20;
    track.style.transform = `translateX(${-currentIndex * slideWidth + moveX}px)`;
  });

  track.addEventListener('touchend', e => {
    isDragging = false;
    track.style.transition = 'transform 0.5s ease';
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 50) prevBtn.click();
    else if (diff < -50) nextBtn.click();
    else updateCarousel();
  });

  // Initialize
  updateCarousel();

  // Handle resize
  window.addEventListener('resize', updateCarousel);
});

// Get the button
const goTopBtn = document.getElementById("goTopBtn");

// Show button when user scrolls down 100px
window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        goTopBtn.style.display = "block";
    } else {
        goTopBtn.style.display = "none";
    }
};

// Scroll to top when clicked
goTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


