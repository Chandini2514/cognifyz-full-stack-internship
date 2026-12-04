document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  if (!form) return;

  // Progressive enhancement: keep native HTML5 attributes for non-JS fallback,
  // but let custom JavaScript manage interactive validation when JS is active.
  form.noValidate = true;

  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const collegeInput = document.getElementById('college');
  const courseSelect = document.getElementById('course');
  const genderGroup = document.getElementById('genderGroup');
  const genderInputs = Array.from(form.querySelectorAll('input[name="gender"]'));

  const clientErrorSummary = document.getElementById('clientErrorSummary');
  const clientErrorList = document.getElementById('clientErrorList');
  const formProgress = document.getElementById('formProgress');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const feedbackElements = {
    fullName: document.getElementById('fullNameFeedback'),
    email: document.getElementById('emailFeedback'),
    phone: document.getElementById('phoneFeedback'),
    college: document.getElementById('collegeFeedback'),
    course: document.getElementById('courseFeedback'),
    gender: document.getElementById('genderFeedback')
  };

  const defaultHints = {
    fullName: 'Enter your first and last name (2–100 characters).',
    email: 'Use a valid email format like name@domain.com.',
    phone: 'Include 10 to 15 digits (spaces, +, -, () allowed).',
    college: 'Enter your college or university name.',
    course: 'Choose one of the available programs.',
    gender: 'Select one option.'
  };

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      return { valid: false, message: 'Full name is required.' };
    }
    if (value.length < 2 || value.length > 100) {
      return { valid: false, message: 'Full name must be between 2 and 100 characters.' };
    }
    if (!/[a-zA-Z]/.test(value)) {
      return { valid: false, message: 'Full name must include alphabetic characters.' };
    }
    return { valid: true, message: 'Looks good.' };
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!value) {
      return { valid: false, message: 'Email address is required.' };
    }
    if (!emailPattern.test(value)) {
      return { valid: false, message: 'Enter a valid email address (e.g., student@example.com).' };
    }
    return { valid: true, message: 'Valid email format.' };
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    const allowedChars = /^[0-9+\-\s()]+$/;
    const digits = value.replace(/\D/g, '');

    if (!value) {
      return { valid: false, message: 'Phone number is required.' };
    }
    if (!allowedChars.test(value)) {
      return { valid: false, message: 'Only digits, spaces, +, -, and () are allowed.' };
    }
    if (digits.length < 10 || digits.length > 15) {
      return {
        valid: false,
        message: `Phone number must have 10 to 15 digits (currently ${digits.length}).`
      };
    }
    return { valid: true, message: `Valid phone number (${digits.length} digits).` };
  }

  function validateCollege() {
    const value = collegeInput.value.trim();
    if (!value) {
      return { valid: false, message: 'College name is required.' };
    }
    if (value.length < 2 || value.length > 150) {
      return { valid: false, message: 'College name must be between 2 and 150 characters.' };
    }
    return { valid: true, message: 'College name looks good.' };
  }

  function validateCourse() {
    if (!courseSelect.value) {
      return { valid: false, message: 'Please select a course from the dropdown.' };
    }
    return { valid: true, message: 'Course selected.' };
  }

  function validateGender() {
    const selected = genderInputs.some((radio) => radio.checked);
    if (!selected) {
      return { valid: false, message: 'Please select a gender option.' };
    }
    return { valid: true, message: 'Gender selected.' };
  }

  const validators = {
    fullName: { element: fullNameInput, validate: validateFullName },
    email: { element: emailInput, validate: validateEmail },
    phone: { element: phoneInput, validate: validatePhone },
    college: { element: collegeInput, validate: validateCollege },
    course: { element: courseSelect, validate: validateCourse },
    gender: { element: genderGroup, validate: validateGender }
  };

  function applyFieldUI(fieldKey, result) {
    const { element } = validators[fieldKey];
    const feedbackEl = feedbackElements[fieldKey];

    element.classList.remove('is-invalid', 'is-valid');
    feedbackEl.classList.remove('feedback-error', 'feedback-success');

    if (result.valid) {
      element.classList.add('is-valid');
      feedbackEl.classList.add('feedback-success');
    } else {
      element.classList.add('is-invalid');
      feedbackEl.classList.add('feedback-error');
    }

    feedbackEl.textContent = result.message;
  }

  function updateProgressIndicator() {
    let validCount = 0;
    Object.keys(validators).forEach((key) => {
      if (validators[key].validate().valid) {
        validCount += 1;
      }
    });

    if (validCount === 6) {
      formProgress.textContent = '6 of 6 fields valid — ready to submit!';
      formProgress.classList.add('is-ready');
    } else {
      formProgress.textContent = `Form progress: ${validCount} of 6 fields valid.`;
      formProgress.classList.remove('is-ready');
    }
  }

  function validateSingleField(fieldKey) {
    const result = validators[fieldKey].validate();
    applyFieldUI(fieldKey, result);
    updateProgressIndicator();
    return result;
  }

  // Real-time interactive validation listeners
  fullNameInput.addEventListener('input', () => validateSingleField('fullName'));
  fullNameInput.addEventListener('blur', () => validateSingleField('fullName'));

  emailInput.addEventListener('input', () => validateSingleField('email'));
  emailInput.addEventListener('blur', () => validateSingleField('email'));

  phoneInput.addEventListener('input', () => validateSingleField('phone'));
  phoneInput.addEventListener('blur', () => validateSingleField('phone'));

  collegeInput.addEventListener('input', () => validateSingleField('college'));
  collegeInput.addEventListener('blur', () => validateSingleField('college'));

  courseSelect.addEventListener('change', () => validateSingleField('course'));
  genderInputs.forEach((radio) => {
    radio.addEventListener('change', () => validateSingleField('gender'));
  });

  // Validate all fields on submit and prevent sending invalid form data
  form.addEventListener('submit', (event) => {
    const errors = [];
    let firstInvalidTarget = null;

    Object.keys(validators).forEach((key) => {
      const result = validators[key].validate();
      applyFieldUI(key, result);

      if (!result.valid) {
        errors.push(result.message);
        if (!firstInvalidTarget) {
          firstInvalidTarget = key === 'gender' ? genderInputs[0] : validators[key].element;
        }
      }
    });

    updateProgressIndicator();

    if (errors.length > 0) {
      event.preventDefault();
      clientErrorList.innerHTML = '';
      errors.forEach((msg) => {
        const li = document.createElement('li');
        li.textContent = msg;
        clientErrorList.appendChild(li);
      });
      clientErrorSummary.classList.remove('is-hidden');
      if (firstInvalidTarget) {
        firstInvalidTarget.focus();
      }
    } else {
      clientErrorSummary.classList.add('is-hidden');
    }
  });

  // Reset form fields and dynamic DOM validation states cleanly
  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      fullNameInput.value = '';
      emailInput.value = '';
      phoneInput.value = '';
      collegeInput.value = '';
      courseSelect.selectedIndex = 0;
      genderInputs.forEach((radio) => {
        radio.checked = false;
      });

      Object.keys(validators).forEach((key) => {
        validators[key].element.classList.remove('is-invalid', 'is-valid');
        feedbackElements[key].classList.remove('feedback-error', 'feedback-success');
        feedbackElements[key].textContent = defaultHints[key];
      });

      clientErrorSummary.classList.add('is-hidden');
      clientErrorList.innerHTML = '';
      formProgress.textContent = 'Fill in all 6 required fields to complete registration.';
      formProgress.classList.remove('is-ready');
      fullNameInput.focus();
    });
  }

  updateProgressIndicator();
});
