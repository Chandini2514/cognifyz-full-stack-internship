# StudentHub – Student Management Dashboard (Task 5)

A full stack REST API and interactive single-page dashboard built for **Task 5: API Integration and Front-End Interaction** of the **Cognifyz Technologies Full Stack Development Internship**.

---

## Project Overview

- **Internship:** Cognifyz Technologies – Full Stack Development
- **Level:** Level 3 – Advanced
- **Task:** Task 5 – API Integration and Front-End Interaction
- **Project Name:** StudentHub – Student Management Dashboard
- **Repository:** [Chandini2514/cognifyz-full-stack-internship](https://github.com/Chandini2514/cognifyz-full-stack-internship)

This application separates the **Express.js JSON REST API** backend from a responsive **HTML5/CSS3/Fetch API** frontend dashboard. Users can create, view, search, filter, edit, and delete student records without reloading the page.

---

## Technologies Used

- **Backend:** Node.js, Express.js (`^4.21.2`), REST API
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API, safe DOM creation via `textContent`)
- **Data Format:** JSON
- **Storage:** In-memory JavaScript array (`data/studentStore.js`)

---

## Folder Structure

```text
task-05-api-integration-frontend/
├── controllers/
│   └── studentController.js
├── data/
│   └── studentStore.js
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── routes/
│   └── studentRoutes.js
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

## Installation & Startup

From the repository root:

```powershell
cd level-3-advanced\task-05-api-integration-frontend
npm install
npm start
```

Open `http://localhost:3000` in your browser.

---

## REST API Endpoints

| Method | Endpoint | Description | Success Status | Error Statuses |
| --- | --- | --- | --- | --- |
| `GET` | `/api/students` | List all students (supports `?search=` & `?course=`) | `200 OK` | `500` |
| `GET` | `/api/students/:id` | Retrieve one student by numeric ID | `200 OK` | `400`, `404` |
| `POST` | `/api/students` | Create a new student record | `201 Created` | `400`, `409` |
| `PUT` | `/api/students/:id` | Update an existing student record | `200 OK` | `400`, `404`, `409` |
| `DELETE` | `/api/students/:id` | Delete a student record | `200 OK` | `400`, `404` |

---

## Example JSON Requests & Responses

### `POST /api/students` (Create Student)

**Request Body:**
```json
{
  "fullName": "Meera Nair",
  "email": "meera.nair@example.com",
  "phone": "9988776655",
  "college": "NIT Calicut",
  "course": "B.Tech Computer Science"
}
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Student created successfully.",
  "data": {
    "id": 3,
    "fullName": "Meera Nair",
    "email": "meera.nair@example.com",
    "phone": "9988776655",
    "college": "NIT Calicut",
    "course": "B.Tech Computer Science",
    "createdAt": "2026-12-06T04:25:00.000Z",
    "updatedAt": "2026-12-06T04:25:00.000Z"
  }
}
```

### `POST /api/students` (Duplicate Email Error — `409 Conflict`)

```json
{
  "success": false,
  "message": "A student with this email address is already registered.",
  "errors": ["Email address must be unique."]
}
```

### `GET /api/students/999` (Missing ID — `404 Not Found`)

```json
{
  "success": false,
  "message": "Student with ID 999 was not found."
}
```

---

## Testing Instructions & Results

### Automated Checks Executed
- `node --check` passed on `server.js`, `routes/studentRoutes.js`, `controllers/studentController.js`, `data/studentStore.js`, and `public/js/app.js`.
- Verified live HTTP responses against `server.js` (via `NODE_PATH` to `express`):
  - `GET /`, `/css/style.css`, `/js/app.js` -> `200 OK`
  - `GET /api/students` -> `200 OK` (returns 2 initial seeded records; supports `?search=` & `?course=`)
  - `GET /api/students/1` -> `200 OK`
  - `POST /api/students` -> `201 Created`
  - `PUT /api/students/3` -> `200 OK`
  - Duplicate email on `POST` and `PUT` -> `409 Conflict`
  - Invalid payload & malformed JSON -> `400 Bad Request`
  - Invalid ID (`abc`) -> `400 Bad Request`; missing ID (`999`) across `GET`/`PUT`/`DELETE` -> `404 Not Found`
  - `DELETE /api/students/3` -> `200 OK`, followed by `404 Not Found` on subsequent `GET`

### Manual Browser Testing
1. Run `npm install` and `npm start`, then open `http://localhost:3000`.
2. Add, edit, search (name/email), filter (course), and delete students via the UI and confirm no full page reloads occur.
3. Delete all records to verify the **Empty State**, and resize the browser to test mobile responsiveness.

---

## Limitations

- **Temporary In-Memory Storage:** Student records are held in an in-memory array (`data/studentStore.js`) with 2 pre-seeded demo entries. All added, updated, or deleted records reset to the initial state whenever the Node.js server stops or restarts. Persistent database storage (MongoDB / MySQL) is implemented in Task 6.
