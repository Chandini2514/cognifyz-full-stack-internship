# Task 6: Database Integration and User Authentication

- **Level:** Level 3 – Advanced
- **Completion Status:** `Not Started`

---

## Internship Objective

- Integrate MongoDB or MySQL.
- Store and retrieve form data.
- Implement server-side user authentication.
- Secure API endpoints with authorization checks.

---

## Required Features

- Persistent database connection (MongoDB or MySQL) configured via environment variables (`.env`, never committed).
- Storing and retrieving user-submitted form/application data in the database.
- User registration and login with secure password hashing.
- Server-side authentication (sessions or JWT) and authorization middleware protecting private routes and user-owned resources.

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated `package.json` and add a `.env.example` template inside `task-06-database-authentication/`.
2. Choose MongoDB or MySQL and define user and data schemas/tables.
3. Implement signup, login, password hashing, and auth middleware.
4. Protect CRUD/form endpoints with authentication and ownership/authorization checks.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- Database: MongoDB or MySQL (to be selected at implementation time)
- Auth & Security: Password hashing (e.g., `bcrypt`), JWT or Express sessions, `dotenv` (planned)

---

## Testing Checklist

- [ ] Database connects cleanly using environment variables (with `.env.example` provided and `.env` ignored by Git).
- [ ] Passwords are hashed before storage and never returned in API responses.
- [ ] Unauthenticated requests to protected endpoints return `401 Unauthorized`.
- [ ] Unauthorized access to another user's resources returns `403 Forbidden`.
- [ ] Form/application records persist across server restarts.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 6 implementation.
