# UI — Login

Surface: `/login` · Specs: `specs/ui/login.*.spec.ts`

### TC-UI-010 — Sign in with credentials from `.env`

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/login.positive.spec.ts` → `signs in with credentials from .env` |

**Preconditions**

- `TEST_USER_*` values exist in `.env`.
- User is ensured via API register/login if needed.

**Steps**

1. Open Sign in.
2. Enter email and password from `.env`.
3. Submit.

**Expected results**

- User leaves `/login`.
- Nav shows the username link.

---

### TC-UI-011 — Invalid credentials show an error

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/login.negative.spec.ts` → `shows an error for invalid credentials` |

**Preconditions**

- None.

**Steps**

1. Open Sign in.
2. Submit unknown email / wrong password.

**Expected results**

- Error list is visible.
- URL remains `/login`.

---

### TC-UI-012 — Sign in stays disabled with empty fields

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/login.negative.spec.ts` → `keeps Sign in disabled when fields are empty` |

**Preconditions**

- None.

**Steps**

1. Open Sign in without typing.

**Expected results**

- Sign in button is disabled.
