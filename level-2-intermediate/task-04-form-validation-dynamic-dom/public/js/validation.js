document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  if (!form) return;

  // Progressive enhancement: retain HTML5 attributes while JS controls multi-step UX.
  form.noValidate = true;

  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const genderGroup = document.getElementById('genderGroup');
  const genderInputs = Array.from(form.querySelectorAll('input[name="gender"]'));
  const courseSelect = document.getElementById('course');
  const educationList = document.getElementById('educationList');
  const skillsPayloadInput = document.getElementById('skillsPayload');
  const termsCheckbox = document.getElementById('termsAccepted');

  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPasswordBtn');
  const strengthLabel = document.getElementById('passwordStrengthLabel');
  const strengthBar = document.getElementById('passwordStrengthBar');
  const passwordRuleList = document.getElementById('passwordRuleList');

  const feedbackMap = {
    fullName: document.getElementById('fullNameFeedback'),
    email: document.getElementById('emailFeedback'),
    phone: document.getElementById('phoneFeedback'),
    password: document.getElementById('passwordFeedback'),
    confirmPassword: document.getElementById('confirmPasswordFeedback'),
    gender: document.getElementById('genderFeedback'),
    course: document.getElementById('courseFeedback'),
    education: document.getElementById('educationFeedback'),
    skills: document.getElementById('skillsFeedback'),
    termsAccepted: document.getElementById('termsFeedback')
  };

  function evaluatePasswordRules(pwd) {
    return {
      length: pwd.length >= 8,
      upper: /[A-Z]/.test(pwd),
      lower: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9\s]/.test(pwd)
    };
  }

  function updatePasswordStrengthUI() {
    const pwd = passwordInput.value;
    const rules = evaluatePasswordRules(pwd);
    const metCount = Object.values(rules).filter(Boolean).length;

    if (passwordRuleList) {
      Object.keys(rules).forEach((ruleKey) => {
        const li = passwordRuleList.querySelector(`[data-rule="${ruleKey}"]`);
        if (li) {
          li.classList.toggle('is-met', rules[ruleKey]);
        }
      });
    }

    strengthBar.classList.remove('bg-danger', 'bg-warning', 'bg-success');
    strengthLabel.classList.remove('text-danger', 'text-warning', 'text-success');

    if (!pwd) {
      strengthLabel.textContent = 'Not entered';
      strengthBar.style.width = '0%';
      return 'Not entered';
    }

    if (metCount <= 2 || !rules.length) {
      strengthLabel.textContent = 'Weak';
      strengthLabel.classList.add('text-danger');
      strengthBar.classList.add('bg-danger');
      strengthBar.style.width = '33%';
      return 'Weak';
    }

    if (metCount < 5) {
      strengthLabel.textContent = 'Medium';
      strengthLabel.classList.add('text-warning');
      strengthBar.classList.add('bg-warning');
      strengthBar.style.width = '66%';
      return 'Medium';
    }

    strengthLabel.textContent = 'Strong';
    strengthLabel.classList.add('text-success');
    strengthBar.classList.add('bg-success');
    strengthBar.style.width = '100%';
    return 'Strong';
  }

  function bindPasswordToggle(inputEl, btnEl) {
    if (!inputEl || !btnEl) return;
    btnEl.addEventListener('click', () => {
      const isCurrentlyHidden = inputEl.type === 'password';
      inputEl.type = isCurrentlyHidden ? 'text' : 'password';
      btnEl.textContent = isCurrentlyHidden ? 'Hide' : 'Show';
      btnEl.setAttribute('aria-pressed', String(isCurrentlyHidden));
    });
  }

  bindPasswordToggle(passwordInput, togglePasswordBtn);
  bindPasswordToggle(confirmPasswordInput, toggleConfirmPasswordBtn);

  function setFieldState(el, feedbackEl, valid, message) {
    if (el) {
      el.classList.remove('is-valid', 'is-invalid');
      el.classList.add(valid ? 'is-valid' : 'is-invalid');
    }
    if (feedbackEl) {
      feedbackEl.classList.remove('feedback-success', 'feedback-error');
      feedbackEl.classList.add(valid ? 'feedback-success' : 'feedback-error');
      feedbackEl.textContent = message;
    }
  }

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) return { valid: false, message: 'Full name is required.' };
    if (value.length < 2 || value.length > 80 || !/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(value)) {
      return {
        valid: false,
        message: 'Full name must be 2–80 characters and contain only letters and spaces.'
      };
    }
    return { valid: true, message: 'Valid full name.' };
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) return { valid: false, message: 'Email address is required.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return { valid: false, message: 'Please enter a valid email address.' };
    }
    return { valid: true, message: 'Valid email address.' };
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    if (!value) return { valid: false, message: 'Phone number is required.' };
    if (!/^\d{10}$/.test(value)) {
      return {
        valid: false,
        message: `Phone number must be exactly 10 digits (currently ${value.replace(/\D/g, '').length} digits).`
      };
    }
    return { valid: true, message: 'Valid 10-digit phone number.' };
  }

  function validatePassword() {
    const pwd = passwordInput.value;
    const rules = evaluatePasswordRules(pwd);
    if (!pwd) return { valid: false, message: 'Password is required.' };
    if (!Object.values(rules).every(Boolean)) {
      return {
        valid: false,
        message: 'Password must have 8+ chars, uppercase, lowercase, number, and special character.'
      };
    }
    return { valid: true, message: 'Strong password meets all security rules.' };
  }

  function validateConfirmPassword() {
    const pwd = passwordInput.value;
    const confirmPwd = confirmPasswordInput.value;
    if (!confirmPwd) return { valid: false, message: 'Please confirm your password.' };
    if (confirmPwd !== pwd) return { valid: false, message: 'Passwords do not match.' };
    return { valid: true, message: 'Passwords match.' };
  }

  function validateGender() {
    const chosen = genderInputs.some((radio) => radio.checked);
    if (!chosen) return { valid: false, message: 'Please select a gender option.' };
    return { valid: true, message: 'Gender selected.' };
  }

  function validateCourse() {
    if (!courseSelect.value) return { valid: false, message: 'Please select a course from the list.' };
    return { valid: true, message: 'Course selected.' };
  }

  function validateEducation() {
    const rows = Array.from(educationList.querySelectorAll('.education-row'));
    if (rows.length === 0) {
      return { valid: false, message: 'Add at least one education entry.' };
    }

    let allRowsValid = true;
    rows.forEach((row) => {
      const inst = row.querySelector('.edu-institution');
      const deg = row.querySelector('.edu-degree');
      const year = row.querySelector('.edu-year');
      const yearVal = Number(year.value.trim());

      const instOk = inst.value.trim().length >= 2;
      const degOk = deg.value.trim().length >= 2;
      const yearOk = Number.isInteger(yearVal) && yearVal >= 1980 && yearVal <= 2035;

      inst.classList.toggle('is-invalid', !instOk);
      inst.classList.toggle('is-valid', instOk);
      deg.classList.toggle('is-invalid', !degOk);
      deg.classList.toggle('is-valid', degOk);
      year.classList.toggle('is-invalid', !yearOk);
      year.classList.toggle('is-valid', yearOk);

      if (!(instOk && degOk && yearOk)) {
        allRowsValid = false;
      }
    });

    if (!allRowsValid) {
      return {
        valid: false,
        message: 'Complete institution, degree, and valid year (1980–2035) for each education entry.'
      };
    }

    return { valid: true, message: `${rows.length} education entry(s) ready.` };
  }

  function validateSkills() {
    let parsed = [];
    try {
      parsed = JSON.parse(skillsPayloadInput.value || '[]');
    } catch {
      parsed = [];
    }
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { valid: false, message: 'Add at least one skill tag.' };
    }
    return { valid: true, message: `${parsed.length} skill tag(s) selected.` };
  }

  function validateTerms() {
    if (!termsCheckbox.checked) {
      return { valid: false, message: 'You must accept the terms and conditions.' };
    }
    return { valid: true, message: 'Terms accepted.' };
  }

  const fieldChecks = {
    fullName: () => {
      const res = validateFullName();
      setFieldState(fullNameInput, feedbackMap.fullName, res.valid, res.message);
      return res;
    },
    email: () => {
      const res = validateEmail();
      setFieldState(emailInput, feedbackMap.email, res.valid, res.message);
      return res;
    },
    phone: () => {
      const res = validatePhone();
      setFieldState(phoneInput, feedbackMap.phone, res.valid, res.message);
      return res;
    },
    password: () => {
      updatePasswordStrengthUI();
      const res = validatePassword();
      setFieldState(passwordInput, feedbackMap.password, res.valid, res.message);
      if (confirmPasswordInput.value) {
        fieldChecks.confirmPassword();
      }
      return res;
    },
    confirmPassword: () => {
      const res = validateConfirmPassword();
      setFieldState(confirmPasswordInput, feedbackMap.confirmPassword, res.valid, res.message);
      return res;
    },
    gender: () => {
      const res = validateGender();
      setFieldState(genderGroup, feedbackMap.gender, res.valid, res.message);
      return res;
    },
    course: () => {
      const res = validateCourse();
      setFieldState(courseSelect, feedbackMap.course, res.valid, res.message);
      return res;
    },
    education: () => {
      const res = validateEducation();
      setFieldState(null, feedbackMap.education, res.valid, res.message);
      return res;
    },
    skills: () => {
      const res = validateSkills();
      setFieldState(null, feedbackMap.skills, res.valid, res.message);
      return res;
    },
    termsAccepted: () => {
      const res = validateTerms();
      setFieldState(termsCheckbox, feedbackMap.termsAccepted, res.valid, res.message);
      return res;
    }
  };

  function validateStep(stepNumber) {
    const stepFields = {
      1: ['fullName', 'email', 'phone', 'password', 'confirmPassword', 'gender'],
      2: ['course', 'education', 'skills'],
      3: ['termsAccepted']
    };

    const keys = stepFields[stepNumber] || [];
    const errors = [];
    let firstInvalidEl = null;

    keys.forEach((key) => {
      const res = fieldChecks[key]();
      if (!res.valid) {
        errors.push(res.message);
        if (!firstInvalidEl) {
          if (key === 'gender') firstInvalidEl = genderInputs[0];
          else if (key === 'education') firstInvalidEl = educationList.querySelector('input');
          else if (key === 'skills') firstInvalidEl = document.getElementById('skillInput');
          else firstInvalidEl = document.getElementById(key);
        }
      }
    });

    return { isValid: errors.length === 0, errors, firstInvalidEl };
  }

  function validateAll() {
    for (const step of [1, 2, 3]) {
      const result = validateStep(step);
      if (!result.isValid) {
        return { isValid: false, failingStep: step, ...result };
      }
    }
    return { isValid: true, failingStep: null, errors: [], firstInvalidEl: null };
  }

  // Real-time listeners
  fullNameInput.addEventListener('input', fieldChecks.fullName);
  emailInput.addEventListener('input', fieldChecks.email);
  phoneInput.addEventListener('input', () => {
    // Strip non-digit characters interactively to guide exact 10-digit entry.
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    fieldChecks.phone();
  });
  passwordInput.addEventListener('input', fieldChecks.password);
  confirmPasswordInput.addEventListener('input', fieldChecks.confirmPassword);
  genderInputs.forEach((r) => r.addEventListener('change', fieldChecks.gender));
  courseSelect.addEventListener('change', fieldChecks.course);
  termsCheckbox.addEventListener('change', fieldChecks.termsAccepted);

  educationList.addEventListener('input', () => {
    fieldChecks.education();
    if (window.StudentHubWizard) window.StudentHubWizard.refreshSummaries();
  });

  form.addEventListener('submit', (event) => {
    const result = validateAll();
    if (!result.isValid) {
      event.preventDefault();
      if (window.StudentHubWizard) {
        window.StudentHubWizard.goToStep(result.failingStep);
        window.StudentHubWizard.showStepErrors(result.errors);
      }
      if (result.firstInvalidEl) {
        result.firstInvalidEl.focus();
      }
    }
  });

  window.StudentHubValidation = {
    validateStep,
    validateAll,
    validateField: (key) => (fieldChecks[key] ? fieldChecks[key]() : null),
    getPasswordStrengthLabel: () => strengthLabel.textContent
  };
});
