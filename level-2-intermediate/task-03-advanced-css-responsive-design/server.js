const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Catalog powers both the Courses showcase cards and server-side course validation.
const COURSES_CATALOG = [
  {
    title: 'B.Tech Computer Science',
    category: 'Undergraduate',
    duration: '4 Years',
    level: 'Core Engineering',
    description: 'Build strong foundations in algorithms, operating systems, software architecture, and distributed computing.'
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    category: 'Undergraduate',
    duration: '3 Years',
    level: 'Application Dev',
    description: 'Focus on programming languages, web technologies, database fundamentals, and practical software projects.'
  },
  {
    title: 'B.Sc Information Technology',
    category: 'Undergraduate',
    duration: '3 Years',
    level: 'IT Systems',
    description: 'Explore computer networks, enterprise systems, cloud fundamentals, and modern web application development.'
  },
  {
    title: 'Master of Computer Applications (MCA)',
    category: 'Postgraduate',
    duration: '2 Years',
    level: 'Advanced Computing',
    description: 'Advance into full stack engineering, scalable backend services, software testing, and systems design.'
  },
  {
    title: 'Full Stack Web Development',
    category: 'Certification',
    duration: '16 Weeks',
    level: 'Job-Ready Track',
    description: 'Master HTML5, CSS3, Bootstrap, JavaScript, Node.js, Express, EJS, REST APIs, and modern databases.'
  },
  {
    title: 'Data Science & AI',
    category: 'Certification',
    duration: '20 Weeks',
    level: 'Applied Analytics',
    description: 'Learn Python data analysis, statistical modeling, machine learning pipelines, and intelligent web integration.'
  }
];

const ALLOWED_COURSES = COURSES_CATALOG.map((course) => course.title);
const ALLOWED_GENDERS = ['Female', 'Male', 'Non-Binary', 'Prefer not to say'];

// Temporary in-memory storage for validated student registrations.
// Data remains available only while this Node.js process is running
// and resets automatically when the server restarts.
const registeredStudents = [];

// Configure EJS templating engine and views directory.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static stylesheets and client-side JavaScript from public/.
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded form submissions sent by the registration form.
app.use(express.urlencoded({ extended: false }));

/**
 * Validates and sanitizes registration form input independently on the server.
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

function buildPortalViewModel(overrides = {}) {
  return {
    errorsByField: {},
    errorList: [],
    formData: {},
    coursesCatalog: COURSES_CATALOG,
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS,
    registrations: registeredStudents,
    ...overrides
  };
}

// GET / - Render the multi-section StudentHub portal.
app.get('/', (req, res) => {
  res.render('index', buildPortalViewModel());
});

// Redirect direct GET /register visits back to the registration section.
app.get('/register', (req, res) => {
  res.redirect('/#register');
});

// POST /register - Independently validate input, store temporarily, and render success page.
app.post('/register', (req, res) => {
  const { isValid, errorsByField, errorList, sanitized } = validateStudentRegistration(req.body);

  if (!isValid) {
    return res.status(400).render(
      'index',
      buildPortalViewModel({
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

  registeredStudents.push(newStudent);

  return res.status(201).render('success', {
    student: newStudent,
    registrations: registeredStudents
  });
});

// Gracefully handle unknown routes without exposing stack traces.
app.use((req, res) => {
  res.status(404).render(
    'index',
    buildPortalViewModel({
      errorList: ['The requested page was not found. Use the registration form below.']
    })
  );
});

// Centralized error handler prevents raw server errors from reaching users.
app.use((err, req, res, next) => {
  console.error('Unexpected server error:', err.message);
  res.status(500).render(
    'index',
    buildPortalViewModel({
      errorList: ['Something went wrong while processing your registration. Please try again.']
    })
  );
});

app.listen(PORT, () => {
  console.log(`StudentHub Task 3 server running at http://localhost:${PORT}`);
});
