// Dynamic Hero Designation Typewriter Script
document.addEventListener('DOMContentLoaded', () => {
  const typingSpan = document.querySelector('.hero-typing .typing-text');
  if (!typingSpan) return;

  const roles = [
    "Frontend Developer",
    "AI Enthusiast",
    "UI/UX Designer",
    "Problem Solver"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  const typingSpeed = 100;    // Speed for letters printing
  const erasingSpeed = 60;     // Speed for deleting letters
  const newRoleDelay = 2000;   // Wait delay after typing completes
  
  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Deleting active text
      typingSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Typing active text
      typingSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }
    
    // Manage delays and direction
    let delay = isDeleting ? erasingSpeed : typingSpeed;
    
    if (!isDeleting && charIndex === currentRole.length) {
      // Completed typing, pause before deleting
      delay = newRoleDelay;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Completed deleting, move to next role
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 500;
    }
    
    setTimeout(type, delay);
  }
  
  // Start typewriter cycle
  setTimeout(type, 1000);
});
