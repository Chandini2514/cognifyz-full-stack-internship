# Task 1: HTML Structure and Basic Server Interaction

- **Level:** Level 1 – Beginner
- **Completion Status:** `Not Started`

---

## Internship Objective

- Create HTML forms.
- Set up a Node.js server using Express.
- Create server endpoints to handle form submissions.
- Use server-side rendering with EJS.

---

## Required Features

- Semantic HTML form with clear labels, input types, and submit action.
- Express.js HTTP server serving the form page and handling POST/GET submissions.
- Server-side rendering using EJS templates to display submitted data back to the user.
- Basic request parsing (`express.urlencoded`) and clean route responses.

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated Node.js project (`package.json`) inside `task-01-html-structure-basic-server/`.
2. Configure Express with EJS as the view engine and set up a `views/` directory.
3. Build the HTML form view (`GET /`) and form submission endpoint (`POST /submit` or equivalent) to process input and render an EJS response page.
4. Verify server startup and form submission flow end to end.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- View Engine: EJS (planned)
- Markup: HTML5

---

## Testing Checklist

- [ ] Server starts cleanly on the configured port without errors.
- [ ] `GET` route renders the HTML form via EJS.
- [ ] Submitting the form sends data to the Express POST endpoint.
- [ ] Server renders the submitted values accurately using an EJS template.
- [ ] Missing or empty fields are handled gracefully without crashing the server.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 1 implementation.
