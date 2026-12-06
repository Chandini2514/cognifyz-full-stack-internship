document.addEventListener('DOMContentLoaded', () => {
  const API_BASE = '/api/students';

  const studentForm = document.getElementById('studentForm');
  const editingStudentIdInput = document.getElementById('editingStudentId');
  const formHeading = document.getElementById('formHeading');
  const formSubtitle = document.getElementById('formSubtitle');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const collegeInput = document.getElementById('college');
  const courseSelect = document.getElementById('course');

  const searchInput = document.getElementById('searchInput');
  const courseFilter = document.getElementById('courseFilter');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const refreshBtn = document.getElementById('refreshBtn');

  const totalCountBadge = document.getElementById('totalCountBadge');
  const visibleCountBadge = document.getElementById('visibleCountBadge');
  const loadingIndicator = document.getElementById('loadingIndicator');
  const emptyState = document.getElementById('emptyState');
  const emptyStateText = document.getElementById('emptyStateText');
  const tableWrapper = document.getElementById('tableWrapper');
  const studentsTableBody = document.getElementById('studentsTableBody');

  const notificationBanner = document.getElementById('notificationBanner');
  const notificationTitle = document.getElementById('notificationTitle');
  const notificationMessage = document.getElementById('notificationMessage');
  const notificationErrors = document.getElementById('notificationErrors');
  const dismissNotificationBtn = document.getElementById('dismissNotificationBtn');

  const deleteDialog = document.getElementById('deleteDialog');
  const deleteDialogMessage = document.getElementById('deleteDialogMessage');
  const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

  let pendingDeleteId = null;
  let searchDebounceTimer = null;
  let notificationTimer = null;

  function setLoading(isLoading) {
    loadingIndicator.classList.toggle('is-hidden', !isLoading);
    refreshBtn.disabled = isLoading;
  }

  function showNotification({ type, title, message, errors = [] }) {
    if (notificationTimer) {
      clearTimeout(notificationTimer);
      notificationTimer = null;
    }

    notificationBanner.classList.remove('is-hidden', 'is-success', 'is-error');
    notificationBanner.classList.add(type === 'error' ? 'is-error' : 'is-success');

    notificationTitle.textContent = title;
    notificationMessage.textContent = message;

    notificationErrors.textContent = '';
    if (Array.isArray(errors) && errors.length > 0) {
      errors.forEach((errText) => {
        const li = document.createElement('li');
        li.textContent = errText;
        notificationErrors.appendChild(li);
      });
      notificationErrors.classList.remove('is-hidden');
    } else {
      notificationErrors.classList.add('is-hidden');
    }

    if (type !== 'error') {
      notificationTimer = setTimeout(() => {
        notificationBanner.classList.add('is-hidden');
      }, 4500);
    }
  }

  dismissNotificationBtn.addEventListener('click', () => {
    notificationBanner.classList.add('is-hidden');
  });

  function resetFormToCreateMode() {
    editingStudentIdInput.value = '';
    studentForm.reset();
    formHeading.textContent = 'Register New Student';
    formSubtitle.textContent = 'Submit details to create a record via POST /api/students.';
    submitBtn.textContent = 'Add Student';
    cancelEditBtn.classList.add('is-hidden');
  }

  function enterEditMode(student) {
    editingStudentIdInput.value = String(student.id);
    fullNameInput.value = student.fullName;
    emailInput.value = student.email;
    phoneInput.value = student.phone;
    collegeInput.value = student.college;
    courseSelect.value = student.course;

    formHeading.textContent = `Edit Student #${student.id}`;
    formSubtitle.textContent = `Updating record via PUT /api/students/${student.id}.`;
    submitBtn.textContent = 'Update Student';
    cancelEditBtn.classList.remove('is-hidden');

    fullNameInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEditBtn.addEventListener('click', resetFormToCreateMode);

  // Render student table rows safely using createElement and textContent (never raw innerHTML).
  function renderStudentsTable(studentsList, totalCount) {
    studentsTableBody.textContent = '';

    totalCountBadge.textContent = String(totalCount);
    visibleCountBadge.textContent = String(studentsList.length);

    if (studentsList.length === 0) {
      tableWrapper.classList.add('is-hidden');
      emptyState.classList.remove('is-hidden');
      emptyStateText.textContent =
        totalCount === 0
          ? 'No students registered yet. Add the first student using the form on the left.'
          : 'No students matched your current search or course filter.';
      return;
    }

    emptyState.classList.add('is-hidden');
    tableWrapper.classList.remove('is-hidden');

    studentsList.forEach((student) => {
      const tr = document.createElement('tr');

      const idCell = document.createElement('td');
      idCell.textContent = `#${student.id}`;

      const nameCell = document.createElement('td');
      nameCell.textContent = student.fullName;

      const emailCell = document.createElement('td');
      emailCell.textContent = student.email;

      const phoneCell = document.createElement('td');
      phoneCell.textContent = student.phone;

      const collegeCell = document.createElement('td');
      collegeCell.textContent = student.college;

      const courseCell = document.createElement('td');
      const courseBadge = document.createElement('span');
      courseBadge.className = 'course-badge';
      courseBadge.textContent = student.course;
      courseCell.appendChild(courseBadge);

      const actionsCell = document.createElement('td');
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'row-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-sm btn-edit';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => enterEditMode(student));

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn btn-sm btn-danger';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => openDeleteConfirmation(student));

      actionsWrap.appendChild(editBtn);
      actionsWrap.appendChild(deleteBtn);
      actionsCell.appendChild(actionsWrap);

      tr.appendChild(idCell);
      tr.appendChild(nameCell);
      tr.appendChild(emailCell);
      tr.appendChild(phoneCell);
      tr.appendChild(collegeCell);
      tr.appendChild(courseCell);
      tr.appendChild(actionsCell);

      studentsTableBody.appendChild(tr);
    });
  }

  async function fetchStudents() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchInput.value.trim()) params.set('search', searchInput.value.trim());
      if (courseFilter.value) params.set('course', courseFilter.value);

      const queryString = params.toString();
      const url = queryString ? `${API_BASE}?${queryString}` : API_BASE;

      const response = await fetch(url);
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || 'Failed to load student records.');
      }

      renderStudentsTable(payload.data, payload.totalCount);
    } catch (error) {
      showNotification({
        type: 'error',
        title: 'Unable to Fetch Students',
        message: error.message || 'Network or server error occurred.'
      });
    } finally {
      setLoading(false);
    }
  }

  function getFormPayload() {
    return {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      college: collegeInput.value.trim(),
      course: courseSelect.value
    };
  }

  function validateFormLocally(data) {
    const errors = [];
    if (!data.fullName) errors.push('Full name is required.');
    if (!data.email) errors.push('Email address is required.');
    if (!data.phone) errors.push('Phone number is required.');
    if (!data.college) errors.push('College name is required.');
    if (!data.course) errors.push('Please select a course.');
    return errors;
  }

  studentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const payload = getFormPayload();
    const localErrors = validateFormLocally(payload);
    if (localErrors.length > 0) {
      showNotification({
        type: 'error',
        title: 'Validation Error',
        message: 'Please complete all required fields before submitting.',
        errors: localErrors
      });
      return;
    }

    const editingId = editingStudentIdInput.value.trim();
    const isEditing = Boolean(editingId);
    const endpoint = isEditing ? `${API_BASE}/${encodeURIComponent(editingId)}` : API_BASE;
    const method = isEditing ? 'PUT' : 'POST';

    submitBtn.disabled = true;
    const previousLabel = submitBtn.textContent;
    submitBtn.textContent = isEditing ? 'Updating...' : 'Saving...';

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        showNotification({
          type: 'error',
          title: isEditing ? 'Update Failed' : 'Registration Failed',
          message: result.message || 'The server rejected this request.',
          errors: result.errors || []
        });
        return;
      }

      showNotification({
        type: 'success',
        title: isEditing ? 'Student Updated' : 'Student Registered',
        message: result.message
      });

      resetFormToCreateMode();
      await fetchStudents();
    } catch (error) {
      showNotification({
        type: 'error',
        title: 'Request Error',
        message: error.message || 'Unable to reach the StudentHub API.'
      });
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = editingStudentIdInput.value ? 'Update Student' : previousLabel;
    }
  });

  function openDeleteConfirmation(student) {
    pendingDeleteId = student.id;
    deleteDialogMessage.textContent = `Are you sure you want to remove ${student.fullName} (${student.email})? This action cannot be undone.`;
    if (typeof deleteDialog.showModal === 'function') {
      deleteDialog.showModal();
    } else if (window.confirm(deleteDialogMessage.textContent)) {
      executeDeleteStudent(student.id);
    }
  }

  async function executeDeleteStudent(id) {
    confirmDeleteBtn.disabled = true;
    try {
      const response = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        showNotification({
          type: 'error',
          title: 'Delete Failed',
          message: result.message || 'Could not delete student record.'
        });
        return;
      }

      if (editingStudentIdInput.value === String(id)) {
        resetFormToCreateMode();
      }

      showNotification({
        type: 'success',
        title: 'Student Deleted',
        message: result.message
      });

      await fetchStudents();
    } catch (error) {
      showNotification({
        type: 'error',
        title: 'Delete Error',
        message: error.message || 'Unable to reach the StudentHub API.'
      });
    } finally {
      confirmDeleteBtn.disabled = false;
      pendingDeleteId = null;
      if (deleteDialog.open) deleteDialog.close();
    }
  }

  cancelDeleteBtn.addEventListener('click', () => {
    pendingDeleteId = null;
    deleteDialog.close();
  });

  confirmDeleteBtn.addEventListener('click', () => {
    if (pendingDeleteId !== null) {
      executeDeleteStudent(pendingDeleteId);
    }
  });

  searchInput.addEventListener('input', () => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(fetchStudents, 220);
  });

  courseFilter.addEventListener('change', fetchStudents);

  clearFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    courseFilter.value = '';
    fetchStudents();
  });

  refreshBtn.addEventListener('click', fetchStudents);

  // Initial load via Fetch API
  fetchStudents();
});
