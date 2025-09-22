/* authValidation.js - English messages */
(function () {
  'use strict';

  const qs = sel => document.querySelector(sel);
  const qsa = sel => Array.from(document.querySelectorAll(sel));
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const pwdRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;
  const usernameRegex = /^[a-zA-Z0-9._-]{3,30}$/;

  function showError(el, msg) {
    el.textContent = msg || '';
    el.classList.remove('field-success');
  }
  function showSuccess(el, msg) {
    el.textContent = msg || '';
    el.classList.add('field-success');
  }

  qsa('.btn-pass-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.input-group');
      if (!parent) return;
      const input = parent.querySelector('input[type="password"], input[type="text"]');
      if (!input) return;
      const icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        btn.setAttribute('aria-label', 'Hide password');
        if (icon) icon.className = 'fa-regular fa-eye-slash';
      } else {
        input.type = 'password';
        btn.setAttribute('aria-label', 'Show password');
        if (icon) icon.className = 'fa-regular fa-eye';
      }
    });
  });

  const loginForm = qs('#loginForm');
  if (loginForm) {
    const email = qs('#email');
    const password = qs('#password');
    const emailError = qs('#emailError');
    const passwordError = qs('#passwordError');

    email && email.addEventListener('input', () => {
      if (!email.value.trim()) showError(emailError, 'This field is required.');
      else if (!emailRegex.test(email.value.trim())) showError(emailError, 'Enter a valid email address.');
      else showSuccess(emailError, 'Valid email.');
    });

    password && password.addEventListener('input', () => {
      if (!password.value) showError(passwordError, 'This field is required.');
      else showSuccess(passwordError, '');
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!email.value.trim()) { showError(emailError, 'This field is required.'); valid = false; }
      else if (!emailRegex.test(email.value.trim())) { showError(emailError, 'Enter a valid email address.'); valid = false; }
      else showSuccess(emailError, '');

      if (!password.value) { showError(passwordError, 'This field is required.'); valid = false; }
      else showSuccess(passwordError, '');

      if (!valid) return;

      alert('Client-side validation passed — replace with server authentication.');
    });
  }

  const registerForm = qs('#registerForm');
  if (registerForm) {
    const fullname = qs('#fullname');
    const username = qs('#username');
    const regEmail = qs('#regEmail');
    const regPassword = qs('#regPassword');
    const confirmPassword = qs('#confirmPassword');

    const fullnameError = qs('#fullnameError');
    const usernameError = qs('#usernameError');
    const regEmailError = qs('#regEmailError');
    const regPasswordError = qs('#regPasswordError');
    const confirmPasswordError = qs('#confirmPasswordError');

    fullname && fullname.addEventListener('input', () => {
      const v = fullname.value.trim();
      if (!v) showError(fullnameError, 'Full name is required.');
      else if (v.length < 3) showError(fullnameError, 'Name is too short.');
      else showSuccess(fullnameError, '');
    });

    username && username.addEventListener('input', () => {
      const v = username.value.trim();
      if (!v) showError(usernameError, 'Username is required.');
      else if (!usernameRegex.test(v)) showError(usernameError, 'Use letters, numbers, ., -, _ (3-30 chars).');
      else showSuccess(usernameError, '');
    });

    regEmail && regEmail.addEventListener('input', () => {
      const v = regEmail.value.trim();
      if (!v) showError(regEmailError, 'Email is required.');
      else if (!emailRegex.test(v)) showError(regEmailError, 'Enter a valid email.');
      else showSuccess(regEmailError, '');
    });

    regPassword && regPassword.addEventListener('input', () => {
      const v = regPassword.value;
      if (!v) showError(regPasswordError, 'Password is required.');
      else if (!pwdRegex.test(v)) showError(regPasswordError, 'Weak password: min 8, uppercase, number, special char.');
      else showSuccess(regPasswordError, 'Strong ✔️');
    });

    confirmPassword && confirmPassword.addEventListener('input', () => {
      const v = confirmPassword.value;
      if (!v) showError(confirmPasswordError, 'Please confirm the password.');
      else if (v !== regPassword.value) showError(confirmPasswordError, 'Passwords do not match.');
      else showSuccess(confirmPasswordError, 'Match ✔️');
    });

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!fullname.value.trim()) { showError(fullnameError, 'Full name is required.'); valid = false; }
      else if (fullname.value.trim().length < 3) { showError(fullnameError, 'Name is too short.'); valid = false; }
      else showSuccess(fullnameError, '');

      if (!username.value.trim()) { showError(usernameError, 'Username is required.'); valid = false; }
      else if (!usernameRegex.test(username.value.trim())) { showError(usernameError, 'Invalid username format.'); valid = false; }
      else showSuccess(usernameError, '');

      if (!regEmail.value.trim()) { showError(regEmailError, 'Email is required.'); valid = false; }
      else if (!emailRegex.test(regEmail.value.trim())) { showError(regEmailError, 'Enter a valid email.'); valid = false; }
      else showSuccess(regEmailError, '');

      if (!regPassword.value) { showError(regPasswordError, 'Password is required.'); valid = false; }
      else if (!pwdRegex.test(regPassword.value)) { showError(regPasswordError, 'Weak password.'); valid = false; }
      else showSuccess(regPasswordError, '');

      if (!confirmPassword.value) { showError(confirmPasswordError, 'Please confirm the password.'); valid = false; }
      else if (confirmPassword.value !== regPassword.value) { showError(confirmPasswordError, 'Passwords do not match.'); valid = false; }
      else showSuccess(confirmPasswordError, '');

      if (!valid) {
        const firstErr = registerForm.querySelector('.field-error:not(:empty)');
        if (firstErr) {
          const field = firstErr.previousElementSibling || firstErr.parentElement.querySelector('input,select,textarea');
          if (field) field.focus();
        }
        return;
      }

      alert('Client-side validation passed — replace with server signup call.');
    });
  }

})();
