# UI — Register

Surface: `/register` · Specs: `specs/ui/register.*.spec.ts`

### TC-UI-020 — Register a brand-new user

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/register.positive.spec.ts` → `registers a brand-new user through the UI` |

**Preconditions**

- Unique username/email generated at runtime.

**Steps**

1. Open Sign up.
2. Fill username, email, password.
3. Submit.

**Expected results**

- User leaves `/register`.
- Nav shows the new username.

---

### TC-UI-021 — Incomplete registration stays on the form

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/register.negative.spec.ts` → `shows validation errors for incomplete registration` |

**Preconditions**

- None.

**Steps**

1. Open Sign up.
2. Enter invalid/partial data (e.g. bad email, short password).
3. Attempt submit if enabled.

**Expected results**

- User remains on `/register`, or Sign up stays disabled.

---

### TC-UI-022 — Sign up stays disabled with empty fields

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/register.negative.spec.ts` → `keeps Sign up disabled when fields are empty` |

**Preconditions**

- None.

**Steps**

1. Open Sign up without typing.

**Expected results**

- Sign up button is disabled.
