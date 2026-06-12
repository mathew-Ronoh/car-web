document.addEventListener('DOMContentLoaded', function() {
  // Hamburger
  document.getElementById('hamburger').addEventListener('click', function() {
    document.getElementById('nav').classList.toggle('open');
  });

  const form = document.getElementById('contact-form');
  const successDiv = document.getElementById('form-success');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const messageInput = document.getElementById('message');
  const carSelect = document.getElementById('car-interest');

  // Populate car select (reuse logic from inventory.js if it has already, but we do it here too for safety)
  if (carSelect && carSelect.options.length <= 1 && typeof cars !== 'undefined') {
    cars.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.year} ${c.make} ${c.model} — $${c.price.toLocaleString()}`;
      carSelect.appendChild(opt);
    });
    // Pre-select from URL param
    const params = new URLSearchParams(window.location.search);
    if (params.get('car')) {
      carSelect.value = params.get('car');
    }
  }

  function showError(field) {
    field.closest('.form-group').classList.add('invalid');
  }

  function clearError(field) {
    field.closest('.form-group').classList.remove('invalid');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    if (!phone) return true;
    return /^[\d\s\-\(\)\+]{7,20}$/.test(phone);
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    // Name
    if (!nameInput.value.trim()) {
      showError(nameInput);
      valid = false;
    } else {
      clearError(nameInput);
    }

    // Email
    if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput);
      valid = false;
    } else {
      clearError(emailInput);
    }

    // Phone (optional)
    if (phoneInput.value.trim() && !validatePhone(phoneInput.value.trim())) {
      showError(phoneInput);
      valid = false;
    } else {
      clearError(phoneInput);
    }

    // Message
    if (!messageInput.value.trim()) {
      showError(messageInput);
      valid = false;
    } else {
      clearError(messageInput);
    }

    if (!valid) return;

    // Simulate sending
    form.style.display = 'none';
    successDiv.style.display = 'block';
  });

  // Real-time validation on blur
  nameInput.addEventListener('blur', function() {
    if (this.value.trim()) clearError(this);
  });
  emailInput.addEventListener('blur', function() {
    if (validateEmail(this.value.trim())) clearError(this);
  });
  phoneInput.addEventListener('blur', function() {
    if (validatePhone(this.value.trim())) clearError(this);
  });
  messageInput.addEventListener('blur', function() {
    if (this.value.trim()) clearError(this);
  });
});
