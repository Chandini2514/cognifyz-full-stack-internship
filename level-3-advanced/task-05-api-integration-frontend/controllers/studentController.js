const studentStore = require('../data/studentStore');

function parseStudentId(rawId) {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function validateStudentPayload(body = {}) {
  const sanitized = {
    fullName: typeof body.fullName === 'string' ? body.fullName.trim() : '',
    email: typeof body.email === 'string' ? body.email.trim().toLowerCase() : '',
    phone: typeof body.phone === 'string' ? body.phone.trim() : '',
    college: typeof body.college === 'string' ? body.college.trim() : '',
    course: typeof body.course === 'string' ? body.course.trim() : ''
  };

  const errors = [];

  if (!sanitized.fullName) {
    errors.push('Full name is required.');
  } else if (
    sanitized.fullName.length < 2 ||
    sanitized.fullName.length > 80 ||
    !/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(sanitized.fullName)
  ) {
    errors.push('Full name must be 2–80 characters and contain only letters and spaces.');
  }

  if (!sanitized.email) {
    errors.push('Email address is required.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(sanitized.email)) {
    errors.push('Please provide a valid email address.');
  }

  const phoneDigits = sanitized.phone.replace(/\D/g, '');
  if (!sanitized.phone) {
    errors.push('Phone number is required.');
  } else if (!/^[0-9+\-\s()]+$/.test(sanitized.phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.push('Phone number must contain 10 to 15 digits.');
  }

  if (!sanitized.college) {
    errors.push('College name is required.');
  } else if (sanitized.college.length < 2 || sanitized.college.length > 150) {
    errors.push('College name must be between 2 and 150 characters.');
  }

  if (!sanitized.course) {
    errors.push('Course selection is required.');
  } else if (!studentStore.ALLOWED_COURSES.includes(sanitized.course)) {
    errors.push('Selected course is not in the approved course list.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized
  };
}

function getAllStudents(req, res) {
  const search = typeof req.query.search === 'string' ? req.query.search : '';
  const course = typeof req.query.course === 'string' ? req.query.course : '';
  const filtered = studentStore.getAllStudents({ search, course });

  return res.status(200).json({
    success: true,
    message: 'Students retrieved successfully.',
    count: filtered.length,
    totalCount: studentStore.getAllStudents().length,
    courses: studentStore.ALLOWED_COURSES,
    data: filtered
  });
}

function getStudentById(req, res) {
  const id = parseStudentId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: 'Invalid student ID format. ID must be a positive integer.'
    });
  }

  const student = studentStore.getStudentById(id);
  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Student retrieved successfully.',
    data: student
  });
}

function createStudent(req, res) {
  const { isValid, errors, sanitized } = validateStudentPayload(req.body);
  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors
    });
  }

  if (studentStore.findStudentByEmail(sanitized.email)) {
    return res.status(409).json({
      success: false,
      message: 'A student with this email address is already registered.',
      errors: ['Email address must be unique.']
    });
  }

  const created = studentStore.createStudent(sanitized);

  return res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: created
  });
}

function updateStudent(req, res) {
  const id = parseStudentId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: 'Invalid student ID format. ID must be a positive integer.'
    });
  }

  const existing = studentStore.getStudentById(id);
  if (!existing) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  const { isValid, errors, sanitized } = validateStudentPayload(req.body);
  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors
    });
  }

  if (studentStore.findStudentByEmail(sanitized.email, id)) {
    return res.status(409).json({
      success: false,
      message: 'Another student is already registered with this email address.',
      errors: ['Email address must be unique.']
    });
  }

  const updated = studentStore.updateStudent(id, sanitized);

  return res.status(200).json({
    success: true,
    message: 'Student updated successfully.',
    data: updated
  });
}

function deleteStudent(req, res) {
  const id = parseStudentId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: 'Invalid student ID format. ID must be a positive integer.'
    });
  }

  const removed = studentStore.deleteStudent(id);
  if (!removed) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Student deleted successfully.',
    data: removed
  });
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
