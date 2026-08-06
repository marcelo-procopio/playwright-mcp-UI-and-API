# API — Auth

Base: `https://api.realworld.show/api` · Specs: `specs/api/auth.*.spec.ts`

### TC-API-001 — Register a new user

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/auth.positive.spec.ts` → `registers a new user` |

**Preconditions**

- Unique username/email.

**Steps**

1. `POST /users` with username, email, password.

**Expected results**

- `200`/`201` with matching user and a token.

---

### TC-API-002 — Login with `.env` credentials

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/auth.positive.spec.ts` → `logs in with credentials from .env` |

**Preconditions**

- `TEST_USER_*` in `.env` (re-register if login fails once).

**Steps**

1. `POST /users/login`.

**Expected results**

- OK response with username and token.

---

### TC-API-003 — Get current user with valid token

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/auth.positive.spec.ts` → `gets the current user with a valid token` |

**Preconditions**

- Fresh user registered in the test; token captured.

**Steps**

1. `GET /user` with `Authorization: Token <token>`.

**Expected results**

- OK; email/username match the created user.

---

### TC-API-004 — Login with wrong password

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/auth.negative.spec.ts` → `rejects login with wrong password` |

**Steps**

1. `POST /users/login` with invalid credentials.

**Expected results**

- Client error (`401`/`403`/`422`).

---

### TC-API-005 — Register with missing required fields

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/auth.negative.spec.ts` → `rejects registration with missing required fields` |

**Steps**

1. `POST /users` with empty username.

**Expected results**

- `400`/`422` with an `errors` object.

---

### TC-API-006 — Get current user without token

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/auth.negative.spec.ts` → `rejects get current user without auth token` |

**Steps**

1. `GET /user` with empty token.

**Expected results**

- Unauthorized / validation error (`401`/`403`/`422`).

---

### TC-API-007 — Extremely long username

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/auth.edge.spec.ts` → `handles extremely long username gracefully` |

**Steps**

1. Register with a very long username.

**Expected results**

- Status `< 500` (accepted or validation failure, never server crash).

---

### TC-API-008 — Empty registration payload

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/auth.edge.spec.ts` → `rejects empty registration payload fields` |

**Steps**

1. Register with empty username/email/password.

**Expected results**

- `400`/`422`.

---

### TC-API-009 — Malformed email on login

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/auth.edge.spec.ts` → `login with malformed email format returns client error` |

**Steps**

1. Login with `not-an-email`.

**Expected results**

- `4xx` response (not `5xx`).

---

### TC-API-010 — Register username with numeric suffix

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/auth.edge.spec.ts` → `supports registering users with numeric suffixes` |

**Steps**

1. Register a uniquely suffixed username.

**Expected results**

- `200`/`201`.
