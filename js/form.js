// Contact Form Submission Handler
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  const successCard = document.querySelector('.form-success-card');
  const formInputs = document.querySelectorAll('.form-input, .form-textarea');
  
  if (!form || !successCard) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    
    // Validate all input nodes
    formInputs.forEach(input => {
      if (!validateInput(input)) {
        isFormValid = false;
      }
    });
    
    if (isFormValid) {
      // Show high-tech loading state on submit button
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="btn-inner">Sending message...</span>';
      
      // Simulate API delivery delay
      setTimeout(() => {
        // Swap form elements with the success state wrapper card
        form.style.display = 'none';
        successCard.style.display = 'flex';
        
        // Clear all fields
        form.reset();
      }, 1500);
    }
  });
  
  // Real-time error clearance on focus-ins
  formInputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim() !== '') {
        clearError(input);
      }
    });
    
    input.addEventListener('blur', () => {
      validateInput(input);
    });
  });
  
  function validateInput(input) {
    const value = input.value.trim();
    const group = input.parentElement;
    
    if (value === '') {
      setError(input, 'This field is required');
      return false;
    }
    
    if (input.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setError(input, 'Please enter a valid email address');
        return false;
      }
    }
    
    clearError(input);
    return true;
  }
  
  function setError(input, message) {
    const group = input.parentElement;
    const errorSpan = group.querySelector('.error-message');
    
    input.classList.add('invalid');
    group.classList.add('has-error');
    if (errorSpan) {
      errorSpan.textContent = message;
    }
  }
  
  function clearError(input) {
    const group = input.parentElement;
    input.classList.remove('invalid');
    group.classList.remove('has-error');
  }
});
