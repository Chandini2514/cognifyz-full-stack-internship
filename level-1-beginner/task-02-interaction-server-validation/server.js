const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Shared allowed options keep form rendering and server-side validation synchronized.
const ALLOWED_COURSES = [
  'B.Tech Computer Science',
  'Bachelor of Computer Applications (BCA)',
  'B.Sc Information Technology',
  'Master of Computer Applications (MCA)',
  'Full Stack Web Development',
  'Data Science & AI'
];

const ALLOWED_GENDERS = ['Female', 'Male', 'Non-Binary', 'Prefer not to say'];

// Temporary in-memory storage for validated student registrations.
// Note: Data stored here exists only while the Node.js process is running
// and will be lost whenever the server restarts.
const registeredStudents = [];

// Configure EJS template engine and views folder.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets (CSS and client-side JavaScript) from public/.
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded payloads submitted by HTML forms.
app.use(express.urlencoded({ extended: false }));

/**
 * Validates and normalizes submitted registration fields on the server.
 * Never trusts browser-only checks; returns field-level and summary errors.
 */
function validateStudentRegistration(rawBody = {}) {
  const sanitized = {
    fullName: typeof rawBody.fullName === 'string' ? rawBody.fullName.trim() : '',
    email: typeof rawBody.email === 'string' ? rawBody.email.trim() : '',
    phone: typeof rawBody.phone === 'string' ? rawBody.phone.trim() : '',
    college: typeof rawBody.college === 'string' ? rawBody.college.trim() : '',
    course: typeof rawBody.course === 'string' ? rawBody.course.trim() : '',
    gender: typeof rawBody.gender === 'string' ? rawBody.gender.trim() : ''
  };

  const errorsByField = {};

  if (!sanitized.fullName) {
    errorsByField.fullName = 'Full name is required.';
  } else if (sanitized.fullName.length < 2 || sanitized.fullName.length > 100) {
    errorsByField.fullName = 'Full name must be between 2 and 100 characters.';
  } else if (!/[a-zA-Z]/.test(sanitized.fullName)) {
    errorsByField.fullName = 'Full name must include alphabetic characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!sanitized.email) {
    errorsByField.email = 'Email address is required.';
  } else if (!emailPattern.test(sanitized.email)) {
    errorsByField.email = 'Please enter a valid email address (e.g., student@example.com).';
  }

  const allowedPhoneChars = /^[0-9+\-\s()]+$/;
  const phoneDigits = sanitized.phone.replace(/\D/g, '');
  if (!sanitized.phone) {
    errorsByField.phone = 'Phone number is required.';
  } else if (
    !allowedPhoneChars.test(sanitized.phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    errorsByField.phone = 'Phone number must contain between 10 and 15 digits.';
  }

  if (!sanitized.college) {
    errorsByField.college = 'College name is required.';
  } else if (sanitized.college.length < 2 || sanitized.college.length > 150) {
    errorsByField.college = 'College name must be between 2 and 150 characters.';
  }

  if (!sanitized.course) {
    errorsByField.course = 'Please select a course.';
  } else if (!ALLOWED_COURSES.includes(sanitized.course)) {
    errorsByField.course = 'Selected course is not recognized.';
  }

  if (!sanitized.gender) {
    errorsByField.gender = 'Please select a gender option.';
  } else if (!ALLOWED_GENDERS.includes(sanitized.gender)) {
    errorsByField.gender = 'Selected gender option is not recognized.';
  }

  const errorList = Object.values(errorsByField);

  return {
    isValid: errorList.length === 0,
    errorsByField,
    errorList,
    sanitized
  };
}

function buildFormViewModel(overrides = {}) {
  return {
    errorsByField: {},
    errorList: [],
    formData: {},
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS,
    registrations: registeredStudents,
    ...overrides
  };
}

// GET / - Render the interactive registration form and temporary session records.
app.get('/', (req, res) => {
  res.render('index', buildFormViewModel());
});

// Redirect direct GET requests to /register back to the registration page.
app.get('/register', (req, res) => {
  res.redirect('/');
});

// POST /register - Independently validate input, store in memory, and render confirmation.
app.post('/register', (req, res) => {
  const { isValid, errorsByField, errorList, sanitized } = validateStudentRegistration(req.body);

  if (!isValid) {
    return res.status(400).render(
      'index',
      buildFormViewModel({
        errorsByField,
        errorList,
        formData: sanitized
      })
    );
  }

  const newStudent = {
    id: registeredStudents.length + 1,
    ...sanitized,
    registeredAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  };

  // Store validated record in temporary server memory for this running session.
  registeredStudents.push(newStudent);

  return res.status(201).render('success', {
    student: newStudent,
    registrations: registeredStudents
  });
});

// Gracefully handle unknown routes without exposing raw server internals.
app.use((req, res) => {
  res.status(404).render(
    'index',
    buildFormViewModel({
      errorList: ['The requested page was not found. Use the registration form below.']
    })
  );
});

// Centralized error middleware prevents raw stack traces from reaching users.
app.use((err, req, res, next) => {
  console.error('Unexpected server error:', err.message);
  res.status(500).render(
    'index',
    buildFormViewModel({
      errorList: ['Something went wrong while processing your registration. Please try again.']
    })
  );
});

app.listen(PORT, () => {
  console.log(`StudentHub Task 2 server running at http://localhost:${PORT}`);
});
