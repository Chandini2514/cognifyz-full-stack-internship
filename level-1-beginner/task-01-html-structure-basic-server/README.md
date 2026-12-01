# StudentHub – Student Registration System

A beginner-friendly server-rendered web application built for **Task 1: HTML Structure and Basic Server Interaction** of the **Cognifyz Technologies Full Stack Development Internship**.

---

## Internship Task Details

- **Internship:** Cognifyz Technologies – Full Stack Development
- **Level:** Level 1 – Beginner
- **Task:** Task 1 – HTML Structure and Basic Server Interaction
- **Project Name:** StudentHub – Student Registration System
- **Repository:** [Chandini2514/cognifyz-full-stack-internship](https://github.com/Chandini2514/cognifyz-full-stack-internship)

---

## Project Description

StudentHub allows students to fill out and submit a registration form in the browser. The Node.js + Express.js backend parses the submitted URL-encoded form payload, validates the inputs on the server, and renders a dynamic confirmation page using EJS templates without storing data permanently.

---

## Technologies Used

- **HTML5** – Semantic form structure, labels, input types, and native required validation
- **CSS3** – Responsive layout, typography, cards, rounded inputs, hover transitions
- **JavaScript (ES6+)** – Express server logic and validation functions
- **Node.js** – Server runtime environment
- **Express.js** – HTTP routing, static file serving, and form body parsing
- **EJS** – Server-side HTML templating with automatic HTML escaping (`<%= %>`)
- **npm** – Package and script management

---

## Features

- Semantic, responsive student registration form (`views/index.ejs`) with:
  - Student Full Name
  - Email Address
  - Phone Number
  - College Name
  - Course Selection dropdown
  - Gender Selection radio group
  - Submit Registration button
- Express server (`server.js`) handling:
  - `GET /` to render the registration page
  - `POST /register` to validate inputs and render `views/success.ejs`
  - `GET /register` redirect back to `/`
  - Graceful `404` and `500` handling without exposing raw server errors
- Server-side validation checking required fields, name/college length, email format, phone digit count (10–15 digits), and allowed course/gender options
- Form input preservation and clear error banners when invalid data is submitted
- Dynamic confirmation page (`views/success.ejs`) escaping user-submitted values safely via `<%= %>` and providing a link back to the registration page

---

## Folder Structure

```text
task-01-html-structure-basic-server/
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── index.ejs
│   └── success.ejs
├── server.js
├── package.json
└── README.md
```

---

## Installation Instructions

1. Navigate to the Task 1 folder:
   ```bash
   cd level-1-beginner/task-01-html-structure-basic-server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## How to Run the Project

Start the Express server:

```bash
npm start
```

Open the application in your browser at:

- **Localhost URL:** `http://localhost:3000`

---

## How the Application Works

1. The browser sends a `GET /` request to the Express server.
2. Express renders `views/index.ejs` and serves static styling from `public/css/style.css`.
3. When the student submits the form, the browser sends an HTTP `POST /register` request containing URL-encoded form data.
4. `express.urlencoded({ extended: false })` parses the request body into `req.body`.
5. `validateRegistration(req.body)` checks every field on the server:
   - If validation fails, Express responds with status `400` and re-renders `views/index.ejs` with helpful error messages and preserved inputs.
   - If validation passes, Express renders `views/success.ejs` with the sanitized `student` object and a confirmation timestamp.

---

## Screenshots

> Add screenshots after running the application locally:

- **Registration Form (Desktop & Mobile):** `<!-- Add screenshot path or image link here -->`
- **Validation Error Feedback:** `<!-- Add screenshot path or image link here -->`
- **Confirmation Success Page:** `<!-- Add screenshot path or image link here -->`

---

## Learning Outcomes

- Structuring accessible HTML5 forms with proper `<label>`, `<fieldset>`, `<legend>`, and input validation attributes.
- Setting up an Express.js server with static file serving and `express.urlencoded` middleware.
- Understanding the difference between `GET` (fetching pages) and `POST` (submitting form payloads).
- Rendering dynamic HTML pages on the server with EJS and escaping user input with `<%= %>`.
- Applying server-side validation as a second layer of defense even when HTML5 client attributes are bypassed.
