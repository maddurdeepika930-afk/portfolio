// Testimonials Carousel Slider Controller
document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.testimonials-track');
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dotsContainer = document.querySelector('.testimonial-dots');
  
  if (!track || slides.length === 0) return;
  
  let currentIndex = 0;
  let slideInterval;
  const intervalTime = 6000; // Auto scroll rate (6s)
  
  // Dynamically compile navigation dots
  dotsContainer.innerHTML = '';
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetTimer();
    });
    dotsContainer.appendChild(dot);
  });
  
  const dots = Array.from(document.querySelectorAll('.testimonial-dot'));
  
  // Function to move tracker viewport position
  function goToSlide(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update indices class lists
    dots[currentIndex].classList.remove('active');
    dots[index].classList.add('active');
    
    currentIndex = index;
  }
  
  function nextSlide() {
    let nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }
  
  function startTimer() {
    slideInterval = setInterval(nextSlide, intervalTime);
  }
  
  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }
  
  // Pause slider on hover interactions
  const sliderContainer = document.querySelector('.testimonials-slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    sliderContainer.addEventListener('mouseleave', () => {
      startTimer();
    });
  }
  
  // Set in motion
  startTimer();
});
