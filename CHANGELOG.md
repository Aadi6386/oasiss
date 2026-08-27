# 📌 Changelog

All notable changes and improvements made to this project will be documented in this file.

The format follows a simple version-based release history.

---

# 🚀 [2.0.0] - 27 August 2026

## Professional Authorization Experience

A complete finish of the original login/register exercise into a polished, fully working client-side authentication demonstration.

## ✨ Added

### 🔐 Authentication

- Complete registration flow: username, email, password, confirm password
- Duplicate username and duplicate email detection
- Login by username with password verification
- Loading state on submit
- Logout that fully destroys the session and returns to the login screen
- Session restore on page reload

---

### 🔑 Password Experience

- SHA-256 password hashing via the Web Crypto API
- Show / hide password toggle (keyboard and touch compatible, no mouse-only handlers)
- Live password strength meter with labels
- Caps Lock detection using `getModifierState`
- Password confirmation matching
- Correct `autocomplete` attributes on every password field

---

### 🛡 Session Management

- `sessionStorage` for standard sessions
- Optional **Remember Me**, backed by `localStorage`
- Namespaced, versioned storage keys: `vault_auth_users_v2`, `vault_auth_session_v2`, `vault_auth_persistent_session_v2`
- Graceful handling of malformed or corrupted stored session data

---

### 🧾 Validation

- Specific, meaningful validation messages (not generic "Invalid input")
- Native HTML validation combined with JavaScript application validation
- `aria-invalid`, `aria-describedby` and `aria-live` wired to every form field's error state

---

### 🔁 Password Recovery

- A clearly labeled demo recovery flow
- Explicitly states that no real email is sent, since no backend exists

---

### 🎨 Design & UX

- Theme toggle (dark / light), persisted, respects `prefers-color-scheme`
- Toast notifications for success/error/warning states
- Accessible modal dialog with `Esc`-to-close
- Loading, disabled, success and error button states
- Motion respects `prefers-reduced-motion`

---

### 📲 PWA

- Generated `icon-192.png` and `icon-512.png` app icons, added to `manifest.json`
- Service worker precache list updated to include the new icons

---

## 🛠 Fixed

- **Critical:** `index.html` referenced `css/style.css` and `js/app.js`, which don't exist. The actual files live under `assets/css/` and `assets/js/`. This broke the entire page — no styling and no interactivity loaded at all. Fixed to `assets/css/style.css` and `assets/js/app.js`.
- An invalid CSS string — a `background-image: url("data:image/svg+xml,...")` value split across raw, unescaped newlines — silently failed to parse, dropping the noise-texture rule entirely. Collapsed to a single valid line.
- A CSS Grid/Flexbox sizing bug on mobile: `.page-footer` correctly switches from `position: fixed` to `position: static` under 900px, and `body` (a flex container) switches to `flex-direction: column` at the same breakpoint — but neither of those alone stops `.app-shell` from being crushed. With the footer now an in-flow flex sibling of the shell, the shell's default `flex-shrink: 1` let it be squeezed down to roughly a third of its intended width, clipping all of its content, while its grid child (`.auth-panel`) kept its own content-based minimum size and overflowed the shrunk shell, which then clipped it via `overflow: hidden`. Root cause isolated by bisecting the stylesheet's rules directly in a browser (deleting/restoring individual declarations and re-measuring layout) rather than guessing. Fixed by adding `flex-shrink: 0` to `.app-shell` inside the same `@media (max-width: 900px)` block — verified correct at 320px, 375px, 430px, 768px, 1024px, and 1440px.
- Form error containers (`usernameError`, `emailError`, `passwordError`, `confirmError`) existed in the markup but had no `aria-invalid`/`aria-describedby`/`aria-live` association with their inputs — added throughout, and wired `aria-invalid` toggling into the existing `setError()` function.
- Verified no duplicate DOM IDs, no inline `onclick`/`onmousedown` handlers, and no dead code or TODOs remained in the shipped files.

---

# 🌱 [1.0.0] - Initial Release

## Original Login/Register Page

The original basic authentication exercise.

## ✨ Features

- Basic login form
- Basic registration form
- Simple layout

---

# 📅 Version History

| Version | Release | Description |
|---------|---------|-------------|
| 2.0.0 | 27 August 2026 | Professional Authorization Experience — full auth flow, sessions, accessibility, PWA |
| 1.0.0 | — | Initial basic login/register page |

---

## 👨‍💻 Maintained By

**Aaditya Singh**

GitHub:
https://github.com/Aadi6386

---

❤️ Thank you for checking the project history.
