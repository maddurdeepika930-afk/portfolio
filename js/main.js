// Main Controller App Script
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. High Tech Preloader Simulator
  const preloader = document.querySelector('.preloader');
  const percentSpan = document.querySelector('.preloader-percentage');
  const statusSpan = document.querySelector('.preloader-text-status');
  
  if (preloader && percentSpan) {
    let count = 0;
    const intervalTime = 15; // Speed factor
    
    const loadingStatuses = [
      "Initializing modules...",
      "Compiling shaders...",
      "Resolving design systems...",
      "Loading high-fidelity nodes...",
      "Render sequence ready."
    ];
    
    const countInterval = setInterval(() => {
      count++;
      percentSpan.textContent = `${count}%`;
      
      // Rotate messages based on milestones
      if (count < 25) {
        statusSpan.textContent = loadingStatuses[0];
      } else if (count < 50) {
        statusSpan.textContent = loadingStatuses[1];
      } else if (count < 75) {
        statusSpan.textContent = loadingStatuses[2];
      } else if (count < 95) {
        statusSpan.textContent = loadingStatuses[3];
      } else {
        statusSpan.textContent = loadingStatuses[4];
      }
      
      if (count === 100) {
        clearInterval(countInterval);
        
        // Hide loader with smooth slide up
        setTimeout(() => {
          preloader.classList.add('loaded');
          // Start entry animations
          triggerReveal();
        }, 300);
      }
    }, intervalTime);
  }
  
  // 2. Scroll Progress and Header Changes
  const header = document.querySelector('.header');
  const progressFill = document.querySelector('.scroll-progress-bar');
  const backToTopBtn = document.querySelector('.back-to-top');
  const timelineProgressLine = document.querySelector('.experience-progress-line');
  const experienceSection = document.getElementById('experience');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Set top scroll progress width
    if (progressFill) {
      progressFill.style.width = `${scrollPercent}%`;
    }
    
    // Set sticky header class on scroll down
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    
    // Toggle Back To Top visibility
    if (backToTopBtn) {
      if (scrollTop > 500) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
    
    // 3. Experience Vertical Timeline Scroll Fills
    if (timelineProgressLine && experienceSection) {
      const rect = experienceSection.getBoundingClientRect();
      const sectionHeight = experienceSection.offsetHeight;
      
      // Calculate how far we've scrolled inside the experience block
      const startTrigger = window.innerHeight * 0.7;
      const relativeScroll = (rect.top * -1) + startTrigger;
      
      let fillPercent = (relativeScroll / sectionHeight) * 100;
      fillPercent = Math.max(0, Math.min(100, fillPercent));
      
      timelineProgressLine.style.height = `${fillPercent}%`;
      
      // Track timeline items activity triggers
      const blocks = document.querySelectorAll('.experience-block');
      blocks.forEach(block => {
        const blockRect = block.getBoundingClientRect();
        if (blockRect.top < window.innerHeight * 0.6) {
          block.classList.add('active-node');
        } else {
          block.classList.remove('active-node');
        }
      });
    }
    
    // Update active nav items based on section positions (Scrollspy)
    scrollSpy();
  });
  
  // Scroll to Top action
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // 4. Scroll Reveal Intersections
  const revealElements = document.querySelectorAll('.reveal');
  
  function triggerReveal() {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      // If element is already in viewport
      if (rect.top < window.innerHeight * 0.85) {
        el.classList.add('active');
      }
    });
  }
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger skill progress animations once container visible
        if (entry.target.classList.contains('skills-category-card')) {
          const fills = entry.target.querySelectorAll('.skill-progress-fill');
          fills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width;
          });
        }
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
  
  // 5. Scrollspy Section Highlight Navigation Links
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  
  function scrollSpy() {
    let currentId = '';
    
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (window.scrollY >= top - 200) {
        currentId = sec.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }
  
  // 6. Mobile Toggle Navigation
  const burger = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const menuLinks = document.querySelectorAll('.nav-link');
  
  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      navMenu.classList.toggle('open');
      
      // Toggle body scrolling when menu is open
      if (navMenu.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    });
    
    // Close mobile menu on clicking any navigation links
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = 'auto';
      });
    });
  }
  
  // 7. Interactive Custom Tabs (About Section)
  const tabBtns = document.querySelectorAll('.about-tab-btn');
  const tabPanels = document.querySelectorAll('.about-tab-panel');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabTarget = btn.getAttribute('data-tab');
      
      // Toggle button active classes
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Toggle panel active classes
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === tabTarget) {
          panel.classList.add('active');
        }
      });
    });
  });
  
  // 8. Projects Showcase Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');
      
      // Swap active buttons classes
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Animate project grids based on active categorization
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
          card.style.animation = 'scale-in 0.4s ease forwards';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
});
