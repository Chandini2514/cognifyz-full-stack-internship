const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Allowed dropdown and radio options keep form rendering and validation aligned.
const ALLOWED_COURSES = [
  'B.Tech Computer Science',
  'Bachelor of Computer Applications (BCA)',
  'B.Sc Information Technology',
  'Master of Computer Applications (MCA)',
  'Full Stack Web Development',
  'Data Science & AI'
];

const ALLOWED_GENDERS = ['Female', 'Male', 'Non-Binary', 'Prefer not to say'];

// Configure EJS as the server-side template engine.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets (like /css/style.css) from the public directory.
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded form bodies sent by standard HTML POST forms.
app.use(express.urlencoded({ extended: false }));

/**
 * Validates and sanitizes raw registration form input.
 * Returns normalized values alongside any user-friendly validation errors.
 */
function validateRegistration(body = {}) {
  const cleanData = {
    fullName: typeof body.fullName === 'string' ? body.fullName.trim() : '',
    email: typeof body.email === 'string' ? body.email.trim() : '',
    phone: typeof body.phone === 'string' ? body.phone.trim() : '',
    college: typeof body.college === 'string' ? body.college.trim() : '',
    course: typeof body.course === 'string' ? body.course.trim() : '',
    gender: typeof body.gender === 'string' ? body.gender.trim() : ''
  };

  const errors = [];

  if (!cleanData.fullName) {
    errors.push('Student full name is required.');
  } else if (cleanData.fullName.length < 2 || cleanData.fullName.length > 100) {
    errors.push('Student full name must be between 2 and 100 characters.');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!cleanData.email) {
    errors.push('Email address is required.');
  } else if (!emailPattern.test(cleanData.email)) {
    errors.push('Please enter a valid email address (for example, name@example.com).');
  }

  const allowedPhoneChars = /^[0-9+\-\s()]+$/;
  const phoneDigits = cleanData.phone.replace(/\D/g, '');
  if (!cleanData.phone) {
    errors.push('Phone number is required.');
  } else if (
    !allowedPhoneChars.test(cleanData.phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    errors.push('Please enter a valid phone number containing 10 to 15 digits.');
  }

  if (!cleanData.college) {
    errors.push('College name is required.');
  } else if (cleanData.college.length < 2 || cleanData.college.length > 150) {
    errors.push('College name must be between 2 and 150 characters.');
  }

  if (!cleanData.course || !ALLOWED_COURSES.includes(cleanData.course)) {
    errors.push('Please select a valid course from the list.');
  }

  if (!cleanData.gender || !ALLOWED_GENDERS.includes(cleanData.gender)) {
    errors.push('Please select a valid gender option.');
  }

  return { errors, cleanData };
}

// GET / - Display the student registration form.
app.get('/', (req, res) => {
  res.render('index', {
    errors: [],
    formData: {},
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS
  });
});

// Redirect direct GET requests on /register back to the registration form.
app.get('/register', (req, res) => {
  res.redirect('/');
});

// POST /register - Validate submitted details and render confirmation page.
app.post('/register', (req, res) => {
  const { errors, cleanData } = validateRegistration(req.body);

  if (errors.length > 0) {
    return res.status(400).render('index', {
      errors,
      formData: cleanData,
      courses: ALLOWED_COURSES,
      genders: ALLOWED_GENDERS
    });
  }

  const student = {
    ...cleanData,
    registeredAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  };

  return res.render('success', { student });
});

// Gracefully handle unknown routes without exposing raw server errors.
app.use((req, res) => {
  res.status(404).render('index', {
    errors: ['The requested page was not found. You can register using the form below.'],
    formData: {},
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS
  });
});

// Centralized error handler prevents leaking stack traces to users.
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(500).render('index', {
    errors: ['An unexpected error occurred while processing your request. Please try again.'],
    formData: {},
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS
  });
});

app.listen(PORT, () => {
  console.log(`StudentHub server running at http://localhost:${PORT}`);
});
