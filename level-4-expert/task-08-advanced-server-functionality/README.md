# Task 8: Advanced Server-Side Functionality

- **Level:** Level 4 – Expert
- **Completion Status:** `Not Started`

---

## Internship Objective

- Implement Express middleware.
- Add background tasks or job processing using Redis or a task queue.
- Explore server-side caching.

---

## Required Features

- Custom Express middleware (e.g., request logging, timing, validation, and centralized error handling).
- Asynchronous background task / job queue processing using Redis or a Node.js task queue so heavy work does not block HTTP responses.
- Server-side caching strategy (e.g., Redis or in-memory TTL cache) to speed up repeated expensive reads and support cache invalidation.

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated `package.json` and `.env.example` inside `task-08-advanced-server-functionality/`.
2. Build composable Express middleware for logging, request metrics, and error handling.
3. Implement a background job queue (Redis-backed queue or lightweight queue depending on local setup) with job status inspection.
4. Add server-side caching on read endpoints with clear cache hit/miss verification and TTL/invalidation behavior.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- Queue & Caching: Redis / BullMQ or in-memory queue & cache fallback (to be decided at implementation time)
- Configuration: `dotenv` (planned)

---

## Testing Checklist

- [ ] Custom Express middleware executes in the expected order and logs/handles errors cleanly.
- [ ] Enqueuing a background job returns an immediate response while the worker completes processing asynchronously.
- [ ] Cached endpoints return faster on cache hits and refresh properly after TTL expiration or cache invalidation.
- [ ] Missing/unavailable cache or queue service fails gracefully with informative diagnostics.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 8 implementation.
