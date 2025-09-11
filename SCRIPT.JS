// Presentation Navigation Script

// Total number of slides
const totalSlides = 6;

// Function to navigate to the next slide
function nextSlide(slideNumber) {
  // Hide all slides
  for (let i = 1; i <= totalSlides; i++) {
    const slide = document.getElementById("slide" + i);
    if (slide) {
      slide.style.display = "none";
    }
  }
  
  // Show the target slide
  const targetSlide = document.getElementById("slide" + slideNumber);
  if (targetSlide) {
    targetSlide.style.display = "flex";
  }
}

// Function to restart the presentation
function restartPresentation() {
  nextSlide(1);
}

// Function to go to previous slide (optional enhancement)
function prevSlide(currentSlideNumber) {
  if (currentSlideNumber > 1) {
    nextSlide(currentSlideNumber - 1);
  }
}

// Function to go to specific slide (optional enhancement)
function goToSlide(slideNumber) {
  if (slideNumber >= 1 && slideNumber <= totalSlides) {
    nextSlide(slideNumber);
  }
}

// Keyboard navigation (optional enhancement)
document.addEventListener('keydown', function(event) {
  const currentSlide = getCurrentSlideNumber();
  
  if (event.key === 'ArrowRight' || event.key === ' ') {
    // Next slide
    if (currentSlide < totalSlides) {
      nextSlide(currentSlide + 1);
    }
  } else if (event.key === 'ArrowLeft') {
    // Previous slide
    if (currentSlide > 1) {
      nextSlide(currentSlide - 1);
    }
  } else if (event.key === 'Home') {
    // Go to first slide
    nextSlide(1);
  } else if (event.key === 'End') {
    // Go to last slide
    nextSlide(totalSlides);
  }
});

// Helper function to get current slide number
function getCurrentSlideNumber() {
  for (let i = 1; i <= totalSlides; i++) {
    const slide = document.getElementById("slide" + i);
    if (slide && slide.style.display !== "none") {
      return i;
    }
  }
  return 1; // Default to first slide
}

// Initialize presentation on page load
document.addEventListener('DOMContentLoaded', function() {
  // Ensure the first slide is visible
  nextSlide(1);
  
  console.log('Presentation loaded successfully!');
  console.log('Use arrow keys or spacebar to navigate');
});