# API — Profiles

Spec: `specs/api/profiles.spec.ts`

### TC-API-040 — Fetch known demo profile

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/profiles.spec.ts` → `fetches a known demo profile` |

**Steps**

1. `GET /profiles/johndoe`.

**Expected results**

- OK; username is `johndoe`.

---

### TC-API-041 — Follow and unfollow demo user

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/profiles.spec.ts` → `follows and unfollows a demo user` |

**Preconditions**

- Auth token fixture.

**Steps**

1. `POST /profiles/johndoe/follow`.
2. `DELETE /profiles/johndoe/follow`.

**Expected results**

- `following` is `true` then `false`.

---

### TC-API-042 — Unknown username not found

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/profiles.spec.ts` → `returns not found for unknown username` |

**Expected results**

- `404`/`422`.

---

### TC-API-043 — Follow without authentication

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/profiles.spec.ts` → `rejects follow without authentication` |

**Expected results**

- `401`/`403`/`422`.

---

### TC-API-044 — Current user profile matches auth fixture

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/profiles.spec.ts` → `current user profile username matches auth fixture` |

**Preconditions**

- `authUser` / `authToken` fixtures.

**Steps**

1. `GET /profiles/<authUser.username>`.

**Expected results**

- Profile username equals fixture username.
