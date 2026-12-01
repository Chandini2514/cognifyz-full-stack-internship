# Task 2: Inline Styles, Basic Interaction, and Server-Side Validation

- **Level:** Level 1 – Beginner
- **Completion Status:** `Not Started`

---

## Internship Objective

- Extend HTML forms and interactions.
- Implement client-side form validation using JavaScript.
- Implement server-side validation.
- Store validated data in temporary server-side storage.

---

## Required Features

- Extended HTML form with inline styles and interactive user feedback.
- Client-side JavaScript validation before form submission (preventing invalid submissions and showing clear feedback).
- Server-side validation in Express to enforce rules independently of the browser.
- Temporary in-memory server-side storage (e.g., array/map in server memory) for validated entries, with a way to view stored submissions.

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated `package.json` inside `task-02-interaction-server-validation/`.
2. Design an extended form using inline styling and client-side JavaScript validation handlers.
3. Implement matching Express server-side validation logic returning clear error feedback on invalid payloads.
4. Store validated submissions in temporary server-side memory and render stored results via EJS.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- Templating: EJS (planned)
- Frontend: HTML5, Inline CSS, Vanilla JavaScript

---

## Testing Checklist

- [ ] Client-side JavaScript blocks invalid form fields and displays helpful error messages.
- [ ] Server-side validation rejects invalid payloads even when client-side validation is bypassed (e.g., via `curl` or API tool).
- [ ] Validated submissions are stored in temporary server-side storage.
- [ ] Stored submissions are displayed accurately on the rendered page.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 2 implementation.
