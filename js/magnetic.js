// Magnetic Button Interaction Script
document.addEventListener('DOMContentLoaded', () => {
  const magneticItems = document.querySelectorAll('.btn-magnetic');
  
  // Checking device pointer support before proceeding
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  magneticItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const bound = item.getBoundingClientRect();
      
      // Calculate cursor position relative to the element center
      const centerX = bound.left + bound.width / 2;
      const centerY = bound.top + bound.height / 2;
      
      // Distance from center
      const x = e.clientX - centerX;
      const y = e.clientY - centerY;
      
      // Magnetic pull factor (adjust divisor for more/less strength)
      const pullX = x * 0.35;
      const pullY = y * 0.35;
      
      // Apply smooth transformation translate offsets
      item.style.transform = `translate(${pullX}px, ${pullY}px)`;
      
      // If there is an inner span/content, move it slightly for secondary depth
      const innerContent = item.querySelector('.btn-inner');
      if (innerContent) {
        innerContent.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      }
    });

    item.addEventListener('mouseleave', () => {
      // Smooth reset transition
      item.style.transform = 'translate(0px, 0px)';
      const innerContent = item.querySelector('.btn-inner');
      if (innerContent) {
        innerContent.style.transform = 'translate(0px, 0px)';
      }
    });
  });
});
