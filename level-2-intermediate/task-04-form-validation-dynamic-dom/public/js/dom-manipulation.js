document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  if (!form) return;

  const steps = Array.from(form.querySelectorAll('.form-step'));
  const stepIndicators = Array.from(document.querySelectorAll('[data-step-indicator]'));
  const progressBar = document.getElementById('wizardProgressBar');
  const stepErrorBanner = document.getElementById('stepErrorBanner');
  const stepErrorList = document.getElementById('stepErrorList');

  const educationList = document.getElementById('educationList');
  const addEducationBtn = document.getElementById('addEducationBtn');

  const skillInput = document.getElementById('skillInput');
  const addSkillBtn = document.getElementById('addSkillBtn');
  const quickSkillButtons = Array.from(document.querySelectorAll('.quick-skill-btn'));
  const skillTagsContainer = document.getElementById('skillTagsContainer');
  const skillsCounter = document.getElementById('skillsCounter');
  const skillsPayload = document.getElementById('skillsPayload');

  const liveSummaryContent = document.getElementById('liveSummaryContent');
  const finalReviewPanel = document.getElementById('finalReviewPanel');

  let currentStep = 1;
  let skills = [];

  try {
    const initialSkills = JSON.parse(skillsPayload.value || '[]');
    if (Array.isArray(initialSkills)) {
      skills = initialSkills.filter((s) => typeof s === 'string' && s.trim());
    }
  } catch {
    skills = [];
  }

  function showStepErrors(errors = []) {
    if (!stepErrorBanner || !stepErrorList) return;
    stepErrorList.textContent = '';
    if (!errors.length) {
      stepErrorBanner.classList.add('is-hidden');
      return;
    }
    errors.forEach((msg) => {
      const li = document.createElement('li');
      li.textContent = msg;
      stepErrorList.appendChild(li);
    });
    stepErrorBanner.classList.remove('is-hidden');
  }

  function clearStepErrors() {
    showStepErrors([]);
  }

  function goToStep(targetStep) {
    const stepNum = Math.min(Math.max(Number(targetStep) || 1, 1), 3);
    currentStep = stepNum;

    steps.forEach((stepEl) => {
      const isMatch = Number(stepEl.getAttribute('data-step')) === stepNum;
      stepEl.classList.toggle('is-active', isMatch);
      stepEl.classList.toggle('is-hidden', !isMatch);
    });

    stepIndicators.forEach((pill) => {
      const pillStep = Number(pill.getAttribute('data-step-indicator'));
      pill.classList.toggle('is-active', pillStep === stepNum);
      pill.classList.toggle('is-completed', pillStep < stepNum);
    });

    const pctMap = { 1: '33%', 2: '66%', 3: '100%' };
    if (progressBar) {
      progressBar.style.width = pctMap[stepNum];
      progressBar.parentElement.setAttribute('aria-valuenow', String(parseInt(pctMap[stepNum], 10)));
    }

    clearStepErrors();
    refreshSummaries();
  }

  // Next / Previous buttons
  form.querySelectorAll('[data-next-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-next-step'));
      if (window.StudentHubValidation) {
        const result = window.StudentHubValidation.validateStep(currentStep);
        if (!result.isValid) {
          showStepErrors(result.errors);
          if (result.firstInvalidEl) result.firstInvalidEl.focus();
          return;
        }
      }
      goToStep(target);
    });
  });

  form.querySelectorAll('[data-prev-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-prev-step'));
      goToStep(target);
    });
  });

  stepIndicators.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = Number(pill.getAttribute('data-step-indicator'));
      if (target <= currentStep) {
        goToStep(target);
        return;
      }
      if (window.StudentHubValidation) {
        for (let s = currentStep; s < target; s += 1) {
          const check = window.StudentHubValidation.validateStep(s);
          if (!check.isValid) {
            goToStep(s);
            showStepErrors(check.errors);
            if (check.firstInvalidEl) check.firstInvalidEl.focus();
            return;
          }
        }
      }
      goToStep(target);
    });
  });

  // Dynamic Education Rows
  function updateEducationRowUI() {
    const rows = Array.from(educationList.querySelectorAll('.education-row'));
    rows.forEach((row, index) => {
      const titleEl = row.querySelector('.education-row-title');
      const removeBtn = row.querySelector('.remove-education-btn');
      if (titleEl) titleEl.textContent = `Education #${index + 1}`;
      if (removeBtn) {
        removeBtn.disabled = rows.length === 1;
        removeBtn.classList.toggle('is-hidden', rows.length === 1);
      }
    });
  }

  function createEducationRowElement() {
    const wrapper = document.createElement('div');
    wrapper.className = 'education-row';

    const topBar = document.createElement('div');
    topBar.className = 'd-flex justify-content-between align-items-center mb-2';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'small fw-bold text-primary education-row-title';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-sm btn-outline-danger remove-education-btn';
    removeBtn.textContent = 'Remove';

    topBar.appendChild(titleSpan);
    topBar.appendChild(removeBtn);

    const grid = document.createElement('div');
    grid.className = 'row g-2';

    const colInst = document.createElement('div');
    colInst.className = 'col-md-5';
    const instInput = document.createElement('input');
    instInput.type = 'text';
    instInput.name = 'educationInstitution';
    instInput.className = 'form-control form-control-sm edu-institution';
    instInput.placeholder = 'Institution / University';
    instInput.required = true;
    colInst.appendChild(instInput);

    const colDeg = document.createElement('div');
    colDeg.className = 'col-md-4';
    const degInput = document.createElement('input');
    degInput.type = 'text';
    degInput.name = 'educationDegree';
    degInput.className = 'form-control form-control-sm edu-degree';
    degInput.placeholder = 'Degree / Class (e.g., B.Tech)';
    degInput.required = true;
    colDeg.appendChild(degInput);

    const colYear = document.createElement('div');
    colYear.className = 'col-md-3';
    const yearInput = document.createElement('input');
    yearInput.type = 'number';
    yearInput.name = 'educationYear';
    yearInput.className = 'form-control form-control-sm edu-year';
    yearInput.placeholder = 'Year (2026)';
    yearInput.min = '1980';
    yearInput.max = '2035';
    yearInput.required = true;
    colYear.appendChild(yearInput);

    grid.appendChild(colInst);
    grid.appendChild(colDeg);
    grid.appendChild(colYear);

    wrapper.appendChild(topBar);
    wrapper.appendChild(grid);
    return wrapper;
  }

  if (addEducationBtn) {
    addEducationBtn.addEventListener('click', () => {
      const row = createEducationRowElement();
      educationList.appendChild(row);
      updateEducationRowUI();
      row.querySelector('.edu-institution').focus();
      refreshSummaries();
    });
  }

  educationList.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.remove-education-btn');
    if (!removeBtn) return;
    const rows = educationList.querySelectorAll('.education-row');
    if (rows.length <= 1) return;
    removeBtn.closest('.education-row').remove();
    updateEducationRowUI();
    if (window.StudentHubValidation) window.StudentHubValidation.validateField('education');
    refreshSummaries();
  });

  // Dynamic Skill Tags
  function renderSkillTags() {
    skillTagsContainer.textContent = '';

    if (skills.length === 0) {
      const emptyNote = document.createElement('span');
      emptyNote.className = 'small text-secondary align-self-center';
      emptyNote.textContent = 'No skills added yet. Type a skill or click a suggestion above.';
      skillTagsContainer.appendChild(emptyNote);
    } else {
      skills.forEach((skill, index) => {
        const pill = document.createElement('span');
        pill.className = 'skill-tag-pill';

        const textSpan = document.createElement('span');
        textSpan.textContent = skill;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'skill-remove-btn';
        removeBtn.setAttribute('aria-label', `Remove ${skill}`);
        removeBtn.setAttribute('data-skill-index', String(index));
        removeBtn.textContent = '×';

        pill.appendChild(textSpan);
        pill.appendChild(removeBtn);
        skillTagsContainer.appendChild(pill);
      });
    }

    skillsPayload.value = JSON.stringify(skills);
    skillsCounter.textContent = `${skills.length} ${skills.length === 1 ? 'skill' : 'skills'} selected`;

    quickSkillButtons.forEach((btn) => {
      const skillName = btn.getAttribute('data-skill') || '';
      const alreadyAdded = skills.some((s) => s.toLowerCase() === skillName.toLowerCase());
      btn.classList.toggle('btn-primary', alreadyAdded);
      btn.classList.toggle('text-white', alreadyAdded);
      btn.classList.toggle('btn-light', !alreadyAdded);
    });

    if (window.StudentHubValidation) window.StudentHubValidation.validateField('skills');
    refreshSummaries();
  }

  function addSkill(rawSkill) {
    const clean = typeof rawSkill === 'string' ? rawSkill.trim() : '';
    if (!clean || clean.length > 40) return;
    if (skills.length >= 15) return;
    if (skills.some((s) => s.toLowerCase() === clean.toLowerCase())) return;
    skills.push(clean);
    renderSkillTags();
  }

  if (addSkillBtn && skillInput) {
    addSkillBtn.addEventListener('click', () => {
      addSkill(skillInput.value);
      skillInput.value = '';
      skillInput.focus();
    });

    skillInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        addSkill(skillInput.value);
        skillInput.value = '';
      }
    });
  }

  quickSkillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const skillName = btn.getAttribute('data-skill') || '';
      const existingIdx = skills.findIndex((s) => s.toLowerCase() === skillName.toLowerCase());
      if (existingIdx >= 0) {
        skills.splice(existingIdx, 1);
        renderSkillTags();
      } else {
        addSkill(skillName);
      }
    });
  });

  skillTagsContainer.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.skill-remove-btn');
    if (!removeBtn) return;
    const idx = Number(removeBtn.getAttribute('data-skill-index'));
    if (Number.isInteger(idx) && idx >= 0 && idx < skills.length) {
      skills.splice(idx, 1);
      renderSkillTags();
    }
  });

  // Live Summary & Step 3 Final Review (uses textContent only — safe from XSS)
  function collectCurrentFormSnapshot() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const genderChecked = form.querySelector('input[name="gender"]:checked');
    const course = document.getElementById('course').value;
    const termsChecked = document.getElementById('termsAccepted').checked;

    const educationItems = Array.from(educationList.querySelectorAll('.education-row'))
      .map((row) => ({
        institution: row.querySelector('.edu-institution').value.trim(),
        degree: row.querySelector('.edu-degree').value.trim(),
        year: row.querySelector('.edu-year').value.trim()
      }))
      .filter((e) => e.institution || e.degree || e.year);

    const strength = window.StudentHubValidation
      ? window.StudentHubValidation.getPasswordStrengthLabel()
      : 'Not entered';

    return {
      fullName: fullName || 'Not entered yet',
      email: email || 'Not entered yet',
      phone: phone || 'Not entered yet',
      passwordDisplay: password ? `•••••••• (${strength})` : 'Not entered yet',
      gender: genderChecked ? genderChecked.value : 'Not selected',
      course: course || 'Not selected',
      educationText:
        educationItems.length > 0
          ? educationItems
              .map((e) => `${e.degree || 'Degree?'} @ ${e.institution || 'Institution?'} (${e.year || 'Year?'})`)
              .join(' | ')
          : 'No education details yet',
      skillsText: skills.length > 0 ? skills.join(', ') : 'No skills added yet',
      termsText: termsChecked ? 'Accepted' : 'Pending acceptance'
    };
  }

  function renderSummaryInto(container, items) {
    if (!container) return;
    container.textContent = '';

    items.forEach(({ label, value }) => {
      const row = document.createElement('div');
      row.className = 'summary-row';

      const labelEl = document.createElement('div');
      labelEl.className = 'summary-label';
      labelEl.textContent = label;

      const valueEl = document.createElement('div');
      valueEl.className = 'summary-value';
      valueEl.textContent = value;

      row.appendChild(labelEl);
      row.appendChild(valueEl);
      container.appendChild(row);
    });
  }

  function refreshSummaries() {
    const snap = collectCurrentFormSnapshot();
    const rows = [
      { label: 'Current Step', value: `Step ${currentStep} of 3` },
      { label: 'Full Name', value: snap.fullName },
      { label: 'Email', value: snap.email },
      { label: 'Phone', value: snap.phone },
      { label: 'Password', value: snap.passwordDisplay },
      { label: 'Gender', value: snap.gender },
      { label: 'Course', value: snap.course },
      { label: 'Education', value: snap.educationText },
      { label: 'Skills', value: snap.skillsText },
      { label: 'Terms', value: snap.termsText }
    ];

    renderSummaryInto(liveSummaryContent, rows);
    renderSummaryInto(finalReviewPanel, rows.slice(1));
  }

  form.addEventListener('input', refreshSummaries);
  form.addEventListener('change', refreshSummaries);

  // Initialize UI state
  updateEducationRowUI();
  renderSkillTags();
  refreshSummaries();

  // If server-side validation returned errors, open the first step that has errors.
  if (document.getElementById('serverErrorSummary')) {
    const step1HasError = Boolean(
      form.querySelector('[data-step="1"] .is-invalid, [data-step="1"] .feedback-error')
    );
    const step2HasError = Boolean(
      form.querySelector('[data-step="2"] .is-invalid, [data-step="2"] .feedback-error')
    );
    if (step1HasError) goToStep(1);
    else if (step2HasError) goToStep(2);
    else goToStep(3);
  } else {
    goToStep(1);
  }

  window.StudentHubWizard = {
    goToStep,
    showStepErrors,
    refreshSummaries
  };
});
