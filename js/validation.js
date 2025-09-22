// Form Validation Functions
function validateEmail(email) {
  const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

function validatePassword(password) {
  // At least 6 characters, at least one letter and one number
  const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  return re.test(password);
}

function validateForm(formData) {
  let errors = {};

  if (!formData.email || !validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!formData.password || !validatePassword(formData.password)) {
    errors.password = "Password must be at least 6 characters with at least one letter and one number";
  }

  if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors
  };
}

// Form Submission Handler
function handleFormSubmit(formId, callback) {
  const form = document.getElementById(formId);

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const validation = validateForm(data);

    if (validation.isValid) {
      callback(data);
    } else {
      // Display errors
      displayFormErrors(formId, validation.errors);
    }
  });
}

function displayFormErrors(formId, errors) {
  // Clear previous errors
  clearFormErrors(formId);

  // Display new errors
  for (const field in errors) {
    const errorElement = document.createElement('div');
    errorElement.className = 'invalid-feedback d-block';
    errorElement.textContent = errors[field];

    const input = document.querySelector(`#${formId} [name="${field}"]`);
    input.classList.add('is-invalid');
    input.parentNode.appendChild(errorElement);
  }
}

function clearFormErrors(formId) {
  const form = document.getElementById(formId);
  const errorMessages = form.querySelectorAll('.invalid-feedback');
  const invalidInputs = form.querySelectorAll('.is-invalid');

  errorMessages.forEach(msg => msg.remove());
  invalidInputs.forEach(input => input.classList.remove('is-invalid'));
}