// Custom Cursor and Spotlight Pointer Tracker
document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  
  // Checking device pointer support before proceeding
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer || !cursor) return;
  
  // Custom cursor position variables
  let mouseX = 0;
  let mouseY = 0;
  
  let dotX = 0;
  let dotY = 0;
  
  let ringX = 0;
  let ringY = 0;
  
  // Lerp factor
  const speedDot = 1.0; // Instant
  const speedRing = 0.15; // Smooth lag
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update css custom properties for global spotlight overlay
    document.documentElement.style.setProperty('--mouse-x', `${mouseX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${mouseY}px`);
  });
  
  // Animate custom cursor
  function animateCursor() {
    // Lerp dot
    dotX += (mouseX - dotX) * speedDot;
    dotY += (mouseY - dotY) * speedDot;
    
    // Lerp ring
    ringX += (mouseX - ringX) * speedRing;
    ringY += (mouseY - ringY) * speedRing;
    
    // Apply styles
    if (dot) {
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;
    }
    
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    
    requestAnimationFrame(animateCursor);
  }
  
  // Start animation loop
  animateCursor();
  
  // Add hover effects for interactable elements
  const hoverElements = 'a, button, .btn, .filter-btn, .about-tab-btn, .skill-orb, .social-circle-btn, .timeline-dot, input, textarea';
  
  function updateHoverListeners() {
    const targets = document.querySelectorAll(hoverElements);
    targets.forEach(el => {
      // Avoid duplicate event attachments
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = "true";
      
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
      });
    });
  }
  
  // Initial attach
  updateHoverListeners();
  
  // Track dynamically added nodes
  const observer = new MutationObserver(() => {
    updateHoverListeners();
  });
  
  observer.observe(document.body, { childList: true, subtree: true });
  
  // Mousedown active states
  window.addEventListener('mousedown', () => {
    cursor.classList.add('active');
  });
  
  window.addEventListener('mouseup', () => {
    cursor.classList.remove('active');
  });
  
  // Hide custom cursor when mouse leaves window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    if (dot) dot.style.opacity = '0';
    if (ring) ring.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    if (dot) dot.style.opacity = '1';
    if (ring) ring.style.opacity = '1';
  });
});
