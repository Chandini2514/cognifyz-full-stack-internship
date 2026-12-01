# Task 7: Advanced API Usage and External API Integration

- **Level:** Level 4 – Expert
- **Completion Status:** `Not Started`

---

## Internship Objective

- Learn OAuth fundamentals.
- Integrate an external API.
- Implement rate limiting and error handling.

---

## Required Features

- OAuth 2.0 flow fundamentals (or OAuth-authenticated external API access) implemented securely on the server without exposing client secrets.
- Integration with a real third-party/external API, transforming and presenting external data cleanly.
- API rate limiting middleware to protect endpoints from abuse.
- Centralized error handling for upstream API failures, timeouts, invalid tokens, and rate-limit responses (`429`).

---

## Planned Implementation

> Implementation has not started yet. No application files or dependencies exist in this folder.

1. Initialize an isolated `package.json` and `.env.example` inside `task-07-external-api-integration/`.
2. Select an external API and document its OAuth/authentication flow.
3. Implement server-side API client calls with timeout and error normalization.
4. Add rate limiting middleware and test exceeded-limit and upstream failure responses.

---

## Technologies (To Be Decided When Implementation Begins)

- Runtime & Server: Node.js, Express (planned)
- Rate Limiting & HTTP Client: `express-rate-limit`, native `fetch` or HTTP client (to be decided)
- Configuration: `dotenv` with `.env.example` (planned)

---

## Testing Checklist

- [ ] External API credentials and OAuth secrets remain strictly in `.env` and are excluded from Git.
- [ ] OAuth / authenticated external API requests succeed and render/return formatted data.
- [ ] Exceeding configured request thresholds triggers a proper `429 Too Many Requests` response.
- [ ] Upstream API timeouts or errors are caught by centralized error handling without crashing the server.

---

## Learning Notes

> Add personal notes, challenges, and key takeaways here during and after Task 7 implementation.
