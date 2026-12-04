# StudentHub – Student Registration System (Task 2)

An interactive full stack student registration application built for **Task 2: Inline Styles, Basic Interaction, and Server-Side Validation** of the **Cognifyz Technologies Full Stack Development Internship**.

---

## 1. Internship Task Details

- **Internship:** Cognifyz Technologies – Full Stack Development
- **Level:** Level 1 – Beginner
- **Task:** Task 2 – Inline Styles, Basic Interaction, and Server-Side Validation
- **Project Name:** StudentHub – Student Registration System
- **Repository:** [Chandini2514/cognifyz-full-stack-internship](https://github.com/Chandini2514/cognifyz-full-stack-internship)

---

## 2. Project Description

Task 2 extends the StudentHub Student Registration System by adding real-time browser interaction, client-side JavaScript validation, independent Express server-side validation, and temporary in-memory session storage. Users receive immediate visual feedback as they type, while the server independently verifies every incoming `POST` request before storing valid registrations for the current session.

---

## 3. Task 2 Objectives

- Extend HTML forms and user interactions.
- Demonstrate inline CSS styling alongside structured external CSS.
- Implement client-side form validation using JavaScript (`public/js/validation.js`).
- Implement independent server-side validation in Express (`server.js`).
- Store validated registration records in temporary server-side memory.

---

## 4. Features

- **Improved Interactive Registration Form (`views/index.ejs`):**
  - Full Name, Email Address, Phone Number, College Name, Course dropdown, and Gender radio selection.
  - Native HTML5 input types (`text`, `email`, `tel`), labels, placeholders, and `required` attributes.
  - Targeted inline styles for informational banners and session counters combined with external responsive CSS (`public/css/style.css`).
- **Client-Side JavaScript Validation (`public/js/validation.js`):**
  - Real-time validation on `input`, `blur`, and `change` events.
  - Live digit count feedback for phone numbers and a dynamic `X of 6 fields valid` progress indicator.
  - Highlights invalid and valid fields cleanly, prevents invalid submissions, displays a summary error list, and supports a **Clear Form** reset button.
- **Independent Server-Side Validation (`server.js`):**
  - Re-validates all fields on `POST /register` regardless of client-side JavaScript.
  - Rejects invalid or missing inputs with HTTP `400` and preserves user-entered form values cleanly on re-render.
- **Temporary In-Memory Storage (`registeredStudents`):**
  - Stores multiple validated registrations during the active server run.
  - Displays all stored session records on both the registration page and the confirmation page (`views/success.ejs`) using escaped EJS output (`<%= %>`).

---

## 5. Technologies Used

- **HTML5** – Semantic form controls and attributes
- **CSS3** – Shared responsive styling (`public/css/style.css`) plus targeted inline styles
- **JavaScript (ES6+)** – Client-side DOM validation and Express backend logic
- **Node.js** – JavaScript runtime
- **Express.js** – Routing, static asset serving, and URL-encoded body parsing
- **EJS** – Server-side HTML rendering with automatic output escaping (`<%= %>`)
- **npm** – Dependency and script management

---

## 6. Folder Structure

```text
task-02-interaction-server-validation/
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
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

## 7. Installation Instructions

1. Navigate to the Task 2 folder:
   ```bash
   cd level-1-beginner/task-02-interaction-server-validation
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```

---

## 8. How to Run the Application

Start the Express server:

```bash
npm start
```

Open the application in your browser:

- **Local URL:** `http://localhost:3000`
- **Default Port:** `3000` (configurable via `PORT` environment variable)

---

## 9. How Client-Side Validation Works

- `public/js/validation.js` attaches `input`, `blur`, `change`, and `submit` event listeners to `#registrationForm`.
- When JavaScript loads, `form.noValidate = true` enables custom DOM validation feedback instead of browser default popups (while retaining HTML5 `required` attributes as a non-JS fallback).
- Each field is checked for required presence, length/format (email regex, 10–15 phone digits, valid course/gender selection), and immediately updates CSS classes (`.is-valid` / `.is-invalid`) plus helper text.
- If any field fails on submit, `event.preventDefault()` blocks the HTTP request, lists errors in `#clientErrorSummary`, and focuses the first invalid field.

---

## 10. How Server-Side Validation Works

- Browser validation can be bypassed (for example, by disabling JavaScript or sending a direct `POST` request with `curl` or Postman).
- In `server.js`, `validateStudentRegistration(req.body)` trims and checks every field independently against required rules, email format, phone character/digit rules, and allowed `ALLOWED_COURSES` and `ALLOWED_GENDERS` lists.
- Invalid requests return HTTP `400` and re-render `views/index.ejs` with `errorsByField`, `errorList`, and sanitized `formData` so the user can fix mistakes without losing typed entries.

---

## 11. How Temporary Storage Works

- Validated student objects are pushed into an in-memory JavaScript array (`const registeredStudents = []`) in `server.js`, each assigned an incremental session `id` and `registeredAt` timestamp.
- Multiple registrations submitted while the server is running remain visible in the **Temporary Session Storage** table on `/` and `/register` confirmation pages.
- **Important:** This data is **not permanent**. It lives strictly in Node.js server RAM and is **completely lost whenever the server stops or restarts**.

---

## 12. Testing Instructions

1. **Valid Registration:** Submit valid values for all 6 fields in the browser -> verify HTTP `201`, `views/success.ejs`, and record `#1` in session storage.
2. **Multiple Registrations:** Click **Back / Register Another Student**, submit a second valid student -> verify both records (`#1` and `#2`) appear in the session table.
3. **Client-Side Validation:** Leave fields empty or enter invalid email/phone in the browser -> verify live red highlights, progress indicator updates, and blocked form submission.
4. **Server-Side Bypass Test:** Send direct invalid `POST /register` requests (e.g., via `curl` or PowerShell `Invoke-WebRequest`) with empty name, bad email, short phone, missing college, disallowed course, or missing gender -> verify HTTP `400` response, error banner rendering, and no invalid record stored.
5. **Server Restart Check:** Restart `npm start` and reload `http://localhost:3000` -> verify session registrations reset to `0`.

---

## 13. Screenshots

> Add screenshots after testing the running application locally:

- **Registration Form with Real-Time Validation:** `<!-- Add screenshot path or image link here -->`
- **Server-Side Validation Error Banner:** `<!-- Add screenshot path or image link here -->`
- **Confirmation Page & Temporary Session Storage Table:** `<!-- Add screenshot path or image link here -->`

---

## 14. Learning Outcomes

- Combining external stylesheets with targeted inline CSS attributes appropriately.
- Manipulating DOM classes, error summaries, and live status indicators with vanilla JavaScript.
- Understanding why client-side validation improves UX while server-side validation enforces security and data integrity.
- Managing temporary in-memory server state and understanding its persistence boundary.
- Escaping user input safely in EJS templates (`<%= %>`) across multiple views.

---

## 15. Limitations

- **No Persistent Database:** Stored registrations exist only in server RAM and disappear upon server restart (persistent databases such as MongoDB/MySQL are introduced in Level 3).
- **No Authentication or Edit/Delete Controls:** Any visitor to the local server can submit registrations and view the current session table.
- **Single-Process Memory:** In-memory array storage is suited only for local single-process learning demos, not production multi-instance deployments.
