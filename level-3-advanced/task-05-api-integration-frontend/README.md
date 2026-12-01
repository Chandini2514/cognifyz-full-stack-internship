# Task 5: API Integration and Front-End Interaction

- **Level:** Level 3 – Advanced
- **Completion Status:** `Not Started`

---

## Internship Objective

- Create RESTful API endpoints.
- Implement CRUD operations.
- Develop a frontend that interacts with the server API.
- Fetch and display API data.

---

## Required Features

- Express RESTful JSON API supporting Create, Read, Update, and Delete (CRUD) operations (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`).
- Proper HTTP status codes (`200`, `201`, `400`, `404`, etc.) and consistent JSON response structure.
- Interactive frontend using `fetch()` to call the backend API and update the UI dynamically.
- Loading, empty, and error states displayed clearly on the frontend.

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated `package.json` inside `task-05-api-integration-frontend/`.
2. Design a resource schema and implement RESTful CRUD endpoints in Express.
3. Build a frontend interface that fetches, creates, edits, and deletes records via the API.
4. Test all endpoints and UI state transitions end to end.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- Frontend: HTML5, CSS3, JavaScript (`fetch` API)
- Data Format: JSON

---

## Testing Checklist

- [ ] `GET` endpoint retrieves resource list and single resource by ID (returning `404` when missing).
- [ ] `POST` endpoint validates input and creates a new resource (`201`).
- [ ] `PUT`/`PATCH` endpoint updates existing records accurately.
- [ ] `DELETE` endpoint removes records and handles missing IDs cleanly.
- [ ] Frontend displays fetched data, handles errors, and reflects CRUD updates without page reload.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 5 implementation.
