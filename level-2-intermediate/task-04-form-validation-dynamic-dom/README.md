# StudentHub – Advanced Registration Experience (Task 4)

An interactive multi-view web application built for **Task 4: Complex Form Validation and Dynamic DOM Manipulation** of the **Cognifyz Technologies Full Stack Development Internship**.

---

## Task Objective

- **Internship:** Cognifyz Technologies – Full Stack Development
- **Level:** Level 2 – Intermediate
- **Task:** Task 4 – Complex Form Validation and Dynamic DOM Manipulation
- **Project Name:** StudentHub – Advanced Registration Experience
- **Repository:** [Chandini2514/cognifyz-full-stack-internship](https://github.com/Chandini2514/cognifyz-full-stack-internship)

Build an interactive StudentHub registration experience featuring complex multi-rule validation, real-time password strength metering, dynamic DOM manipulation (multi-row education entries, skill tags, live registration summary, 3-step wizard), client-side routing via the browser History API, and independent Express server-side validation.

---

## Features

- **3-Step Registration Wizard:**
  - Step 1: Personal Information (Full Name, Email, Exact 10-digit Phone, Password, Confirm Password, Gender)
  - Step 2: Education & Skills (Approved Course Selection, Dynamic Education Entries, Dynamic Skill Tags)
  - Step 3: Review & Submit (Live Masked Review Summary + Terms & Conditions)
- **Step Progress & Preserved State:** Next/Previous buttons validate each step before advancing while preserving all entered values when moving backward or forward.
- **Password Strength Meter & Toggles:** Live Weak / Medium / Strong indicator, dynamic progress bar, 5-rule checklist, Show/Hide password toggles, and Confirm Password match indicator.
- **Dynamic DOM Manipulation:** Add/remove education rows, add/remove custom or suggested skill tags, live counter updates, and a real-time profile summary sidebar.
- **Client-Side Routing (History API):** Instant view switching between Home (`/`), Courses (`/courses`), Registration (`/register`), Session Records (`/sessions`), and 404 fallback without full page reloads, supporting browser Back/Forward buttons.
- **Independent Server-Side Validation & Safe Password Handling:** Express validates every field independently on `POST /register`, rejects invalid payloads with HTTP `400`, never stores or echoes plaintext passwords, and escapes all rendered EJS output (`<%= %>`).

---

## Technologies

- **Frontend:** HTML5, CSS3 (`public/css/style.css`), Bootstrap 5.3.3 (CDN), Vanilla JavaScript (`validation.js`, `dom-manipulation.js`, `router.js`)
- **Backend & Templating:** Node.js, Express.js (`^4.21.2`), EJS (`^3.1.10`)
- **Package Manager:** npm

---

## Folder Structure

```text
task-04-form-validation-dynamic-dom/
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── dom-manipulation.js
│       ├── router.js
│       └── validation.js
├── views/
│   ├── index.ejs
│   └── success.ejs
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Validation Rules

| Field | Client & Server Rules |
| --- | --- |
| **Full Name** | Required, 2–80 characters, alphabetic letters and spaces only |
| **Email** | Required, valid email pattern (`name@domain.tld`) |
| **Phone** | Required, exact 10 numeric digits (`^\d{10}$`) |
| **Password** | Required, minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, and 1 special character |
| **Confirm Password** | Required, must match Password |
| **Course** | Required, must match one of the approved programs in `COURSES_CATALOG` |
| **Gender** | Required, must match `ALLOWED_GENDERS` |
| **Education Entries** | At least 1 complete entry (Institution, Degree/Qualification, Year between `1980` and `2035`) |
| **Skills** | At least 1 skill tag (up to 15 unique tags, max 40 chars each) |
| **Terms** | Must accept Terms & Conditions before submission |

---

## Password Strength Logic

`evaluatePasswordRules()` in `public/js/validation.js` evaluates 5 boolean checks as the user types:
1. Length `>= 8`
2. Uppercase `[A-Z]`
3. Lowercase `[a-z]`
4. Number `[0-9]`
5. Special character `[^A-Za-z0-9\s]`

- **Weak (`33%`, red):** 0–2 rules met or length under 8 characters.
- **Medium (`66%`, yellow):** Length `>= 8` and 3–4 rules met.
- **Strong (`100%`, green):** All 5 rules met.

Plaintext passwords are **never** stored in memory, logged to console, displayed in summaries, or echoed back on validation errors.

---

## DOM Manipulation Explanation

`public/js/dom-manipulation.js` builds and updates interactive elements safely using `document.createElement` and `textContent` (avoiding unsafe HTML injection):
- **Education Rows:** Clicking **+ Add Education** appends a new institution/degree/year row and updates numbering (`Education #1`, `Education #2`, ...); clicking **Remove** deletes that row while keeping at least one row.
- **Skill Tags:** Typing a skill (or clicking suggested chips) appends a pill badge with a `×` remove button, prevents duplicates, updates `#skillsCounter`, and synchronizes `#skillsPayload` (JSON hidden input) for form submission.
- **Live Summary & Step 3 Review:** Rebuilds summary rows automatically on every `input` and `change` event, keeping passwords masked.

---

## Client-Side Routing Explanation

`public/js/router.js` uses the browser **History API** (`window.history.pushState` and `popstate`):
- Express serves `views/index.ejs` across `/`, `/courses`, `/register`, and `/sessions` with `initialRoute` so deep links and page refreshes work directly.
- Clicking navigation links (`[data-route]`) prevents full page reloads, updates the URL via `history.pushState`, toggles `[data-route-view]` sections, updates `document.title`, and highlights the active navbar item.
- `window.addEventListener('popstate', ...)` handles browser Back and Forward navigation.
- Unknown paths fall back gracefully to the `/404` view (while Express returns HTTP `404` on direct unknown URL requests).

---

## Server-Side Validation

In `server.js`, `validateRegistration(req.body)` independently trims and validates every submitted field—including `educationInstitution`, `educationDegree`, `educationYear`, `skills`, `course`, `gender`, `password`, `confirmPassword`, and `termsAccepted`—regardless of browser JavaScript. Invalid submissions return HTTP `400` and re-render the wizard on the first failing step with preserved non-sensitive inputs.

---

## Installation & Execution Instructions

From the repository root:

```powershell
cd level-2-intermediate\task-04-form-validation-dynamic-dom
npm install
npm start
```

Open `http://localhost:3000` in your browser.

---

## Test Results

### Automated Checks Executed
- **JavaScript Syntax (`node --check`):** Passed on `server.js`, `public/js/validation.js`, `public/js/dom-manipulation.js`, and `public/js/router.js`.
- **Express & Server-Side Validation Integration Tests (verified via `NODE_PATH` against `express` & `ejs`):**
  - `GET /`, `/courses`, `/register`, `/sessions` all returned HTTP `200` with matching `data-initial-route`.
  - Static assets (`/css/style.css`, `/js/validation.js`, `/js/dom-manipulation.js`, `/js/router.js`) returned HTTP `200`.
  - Valid submission with 2 education entries and 3 skill tags returned HTTP `201`, rendered `success.ejs`, stored `Verified (plaintext discarded)`, and never exposed the submitted password in HTML.
  - 10 invalid `POST /register` requests bypassing browser validation (empty name, numeric name, bad email, 9-digit phone, weak password, password mismatch, invalid course, missing gender, empty skills, unaccepted terms) all returned HTTP `400` without echoing passwords.
  - Unknown route (`GET /unknown-route`) returned HTTP `404` with the SPA fallback view.

### Manual Browser Checks
Run `npm install` and `npm start` locally and verify client-side wizard steps, password strength bar, Show/Hide buttons, Add/Remove education and skills, History API Back/Forward buttons, and mobile responsiveness in browser DevTools.

---

## Limitations

- **Temporary Session Storage:** Validated registrations (excluding passwords) are held in an in-memory array (`registeredStudents`) and reset whenever the server stops or restarts.
- **No User Login or Database:** Authentication persistence and databases are planned for Level 3.
- **Bootstrap via CDN:** Styling enhances cleanly with Bootstrap 5 CDN when online.
