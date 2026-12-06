const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const COURSES_CATALOG = [
  {
    title: 'B.Tech Computer Science',
    category: 'Undergraduate',
    duration: '4 Years',
    description: 'Core computer science engineering covering algorithms, systems, and software design.'
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    category: 'Undergraduate',
    duration: '3 Years',
    description: 'Application development, web programming, and database fundamentals.'
  },
  {
    title: 'B.Sc Information Technology',
    category: 'Undergraduate',
    duration: '3 Years',
    description: 'Enterprise IT systems, networking, cloud basics, and full stack web engineering.'
  },
  {
    title: 'Master of Computer Applications (MCA)',
    category: 'Postgraduate',
    duration: '2 Years',
    description: 'Advanced software architecture, backend services, testing, and modern web stacks.'
  },
  {
    title: 'Full Stack Web Development',
    category: 'Certification',
    duration: '16 Weeks',
    description: 'Hands-on training in HTML5, CSS3, JavaScript, Node.js, Express, EJS, and APIs.'
  },
  {
    title: 'Data Science & AI',
    category: 'Certification',
    duration: '20 Weeks',
    description: 'Applied data analysis, machine learning workflows, and data-driven applications.'
  }
];

const ALLOWED_COURSES = COURSES_CATALOG.map((course) => course.title);
const ALLOWED_GENDERS = ['Female', 'Male', 'Non-Binary', 'Prefer not to say'];

// Temporary in-memory session storage (never stores plaintext passwords).
// Resets whenever the server process stops or restarts.
const registeredStudents = [];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));

function toArray(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return [value];
  return [];
}

function parseEducationEntries(rawBody = {}) {
  const institutions = toArray(rawBody.educationInstitution);
  const degrees = toArray(rawBody.educationDegree);
  const years = toArray(rawBody.educationYear);
  const count = Math.max(institutions.length, degrees.length, years.length);

  const entries = [];
  for (let i = 0; i < count; i += 1) {
    const institution = typeof institutions[i] === 'string' ? institutions[i].trim() : '';
    const degree = typeof degrees[i] === 'string' ? degrees[i].trim() : '';
    const year = typeof years[i] === 'string' ? years[i].trim() : '';

    if (institution || degree || year) {
      entries.push({ institution, degree, year });
    }
  }

  return entries;
}

function parseSkills(rawSkills) {
  if (typeof rawSkills !== 'string' || !rawSkills.trim()) {
    return [];
  }

  const trimmed = rawSkills.trim();
  let items = [];

  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        items = parsed;
      }
    } catch {
      items = trimmed.split(',');
    }
  } else {
    items = trimmed.split(',');
  }

  const seen = new Set();
  const cleanSkills = [];

  for (const item of items) {
    if (typeof item !== 'string') continue;
    const skill = item.trim();
    if (!skill || skill.length > 40) continue;
    const normalized = skill.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      cleanSkills.push(skill);
    }
    if (cleanSkills.length >= 15) break;
  }

  return cleanSkills;
}

/**
 * Validates all multi-step registration fields independently on the server.
 * Plaintext passwords are validated here and never included in stored records or form re-renders.
 */
function validateRegistration(rawBody = {}) {
  const sanitized = {
    fullName: typeof rawBody.fullName === 'string' ? rawBody.fullName.trim() : '',
    email: typeof rawBody.email === 'string' ? rawBody.email.trim() : '',
    phone: typeof rawBody.phone === 'string' ? rawBody.phone.trim() : '',
    course: typeof rawBody.course === 'string' ? rawBody.course.trim() : '',
    gender: typeof rawBody.gender === 'string' ? rawBody.gender.trim() : '',
    educationEntries: parseEducationEntries(rawBody),
    skills: parseSkills(rawBody.skills),
    termsAccepted: rawBody.termsAccepted === 'yes' || rawBody.termsAccepted === 'on'
  };

  const password = typeof rawBody.password === 'string' ? rawBody.password : '';
  const confirmPassword = typeof rawBody.confirmPassword === 'string' ? rawBody.confirmPassword : '';

  const errorsByField = {};

  // 1. Full Name: alphabetic letters and spaces, 2-80 chars
  if (!sanitized.fullName) {
    errorsByField.fullName = 'Full name is required.';
  } else if (
    sanitized.fullName.length < 2 ||
    sanitized.fullName.length > 80 ||
    !/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(sanitized.fullName)
  ) {
    errorsByField.fullName = 'Full name must be 2–80 characters and contain only letters and spaces.';
  }

  // 2. Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!sanitized.email) {
    errorsByField.email = 'Email address is required.';
  } else if (!emailPattern.test(sanitized.email)) {
    errorsByField.email = 'Please enter a valid email address (e.g., student@example.com).';
  }

  // 3. Phone: exact 10 digits
  if (!sanitized.phone) {
    errorsByField.phone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(sanitized.phone)) {
    errorsByField.phone = 'Phone number must be exactly 10 digits (e.g., 9876543210).';
  }

  // 4. Password complexity
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9\s]/.test(password);

  if (!password) {
    errorsByField.password = 'Password is required.';
  } else if (!(hasMinLen && hasUpper && hasLower && hasNumber && hasSpecial)) {
    errorsByField.password =
      'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.';
  }

  // 5. Confirm Password
  if (!confirmPassword) {
    errorsByField.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errorsByField.confirmPassword = 'Passwords do not match.';
  }

  // 6. Course
  if (!sanitized.course) {
    errorsByField.course = 'Please select a course.';
  } else if (!ALLOWED_COURSES.includes(sanitized.course)) {
    errorsByField.course = 'Selected course is not in the approved course list.';
  }

  // 7. Gender
  if (!sanitized.gender) {
    errorsByField.gender = 'Please select a gender option.';
  } else if (!ALLOWED_GENDERS.includes(sanitized.gender)) {
    errorsByField.gender = 'Selected gender option is not allowed.';
  }

  // 8. Education Details (at least 1 valid entry)
  if (sanitized.educationEntries.length === 0) {
    errorsByField.education = 'Add at least one complete education entry.';
  } else {
    const currentMaxYear = 2035;
    const invalidEdu = sanitized.educationEntries.some((entry) => {
      const yearNum = Number(entry.year);
      return (
        entry.institution.length < 2 ||
        entry.degree.length < 2 ||
        !Number.isInteger(yearNum) ||
        yearNum < 1980 ||
        yearNum > currentMaxYear
      );
    });
    if (invalidEdu) {
      errorsByField.education =
        'Each education entry must include institution, degree/qualification, and a valid year (1980–2035).';
    }
  }

  // 9. Skills (at least 1 skill tag)
  if (sanitized.skills.length === 0) {
    errorsByField.skills = 'Add at least one skill tag.';
  }

  // 10. Terms & Conditions
  if (!sanitized.termsAccepted) {
    errorsByField.termsAccepted = 'You must accept the terms and conditions before submitting.';
  }

  const errorList = Object.values(errorsByField);

  return {
    isValid: errorList.length === 0,
    errorsByField,
    errorList,
    sanitized
  };
}

function buildViewModel(overrides = {}) {
  return {
    initialRoute: '/',
    errorsByField: {},
    errorList: [],
    formData: {
      educationEntries: [{ institution: '', degree: '', year: '' }],
      skills: []
    },
    coursesCatalog: COURSES_CATALOG,
    courses: ALLOWED_COURSES,
    genders: ALLOWED_GENDERS,
    registrations: registeredStudents,
    ...overrides
  };
}

// Client-side SPA entry routes served by Express so direct loads and browser refresh work.
app.get(['/', '/courses', '/register', '/sessions'], (req, res) => {
  res.render('index', buildViewModel({ initialRoute: req.path }));
});

// POST /register - Independently validate submission, discard plaintext password, and save session summary.
app.post('/register', (req, res) => {
  const { isValid, errorsByField, errorList, sanitized } = validateRegistration(req.body);

  if (!isValid) {
    const preservedEducation =
      sanitized.educationEntries.length > 0
        ? sanitized.educationEntries
        : [{ institution: '', degree: '', year: '' }];

    return res.status(400).render(
      'index',
      buildViewModel({
        initialRoute: '/register',
        errorsByField,
        errorList,
        formData: {
          ...sanitized,
          educationEntries: preservedEducation
        }
      })
    );
  }

  const newStudent = {
    id: registeredStudents.length + 1,
    fullName: sanitized.fullName,
    email: sanitized.email,
    phone: sanitized.phone,
    course: sanitized.course,
    gender: sanitized.gender,
    educationEntries: sanitized.educationEntries,
    skills: sanitized.skills,
    passwordStatus: 'Verified (plaintext discarded)',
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

// Unknown routes return 404 while rendering the SPA fallback view gracefully.
app.use((req, res) => {
  res.status(404).render('index', buildViewModel({ initialRoute: '/404' }));
});

// Centralized error handler prevents leaking stack traces.
app.use((err, req, res, next) => {
  console.error('Unexpected server error:', err.message);
  res.status(500).render(
    'index',
    buildViewModel({
      initialRoute: '/register',
      errorList: ['An unexpected server error occurred. Please review and try again.']
    })
  );
});

app.listen(PORT, () => {
  console.log(`StudentHub Task 4 server running at http://localhost:${PORT}`);
});
