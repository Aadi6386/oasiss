# 🔐 Authorization Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Responsive Design](https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/WCAG-Friendly-blue?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-black?style=for-the-badge&logo=github)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=googlechrome)](https://aadi6386.github.io/Authorization-Page/)

![Preview](./assets/images/preview.png)

---

# 🌟 About The Project

**Authorization Page** ("VAULT") is a polished, client-side authentication experience built using **HTML, CSS, and Vanilla JavaScript**.

It demonstrates real frontend authentication architecture — registration, login, sessions, validation and persistence — entirely in the browser, with no backend involved.

The project focuses on:

- A Genuine Authentication Flow (register, login, logout, sessions)
- A Distinct Visual Identity ("VAULT" — security-focused, not a generic gradient card)
- Client-Side Validation & Password Strength Feedback
- Session Management (sessionStorage + optional Remember Me)
- Accessibility
- Responsive Design
- Local Storage Persistence
- PWA Installability

> ⚠️ **This is a frontend demonstration, not a production authentication system.** See [Security & Limitations](#-security--limitations) below.

---

# 🌐 Live Demo

🚀 Website

https://aadi6386.github.io/Authorization-Page/

---

# ✨ Version 2.0 Features

## 🔐 Authentication

✔ Registration with live validation

✔ Login with username or validated credentials

✔ Logout that fully destroys the session

✔ Session restore on page reload

✔ Loading state on submit

---

## 🧾 Registration & Validation

✔ Username, email and password validation with specific, meaningful messages

✔ Duplicate username and duplicate email detection

✔ Password confirmation matching

✔ Native + JavaScript validation working together

✔ Accessible error states (`aria-invalid`, `aria-describedby`, live regions)

---

## 🔑 Password Experience

✔ Show / hide password (keyboard and touch friendly — no mouse-only handlers)

✔ Live password strength meter with labels

✔ Caps Lock detection via `getModifierState`

✔ Proper `autocomplete` attributes on every field

---

## 🛡 Session Management

✔ `sessionStorage` for normal sessions

✔ Optional **Remember Me** using `localStorage`

✔ Corrupted or malformed session data is handled gracefully

✔ A demo password-recovery flow that is honest about its limits — no fake "email sent" claims

---

## 🎨 Design & UX

✔ A distinct "VAULT" security-themed identity — dark, precise, restrained (no generic purple gradients or glassmorphism clichés)

✔ Dark / light theme, persisted, respects `prefers-color-scheme`

✔ Toast notifications and an accessible modal (`Esc` to close)

✔ Loading, disabled, success and error button states

✔ Motion that communicates state, with `prefers-reduced-motion` respected

---

## ♿ Accessibility

✔ Semantic HTML, proper `<label>`s

✔ `aria-invalid` / `aria-describedby` on every form field

✔ `aria-live` regions for validation and toast messages

✔ Visible focus states and logical tab order

---

## 📱 Responsive Design

✔ Verified at 320px, 375px, 430px, 768px, 1024px and 1440px+

✔ No horizontal overflow, no clipped content, no broken forms at any width

---

## 💾 Local Storage

✔ A single namespaced, versioned data model (`vault_auth_users_v2`, `vault_auth_session_v2`, `vault_auth_persistent_session_v2`)

✔ No scattered ad-hoc `localStorage` keys

---

## 📲 PWA

✔ Valid `manifest.json` with generated app icons

✔ A service worker that caches the app shell for offline use

✔ Works correctly on GitHub Pages with relative paths

---

# 🛠 Tech Stack

## Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Web APIs

![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Web Crypto API (SHA-256 password hashing) · Local Storage · Session Storage · Service Worker

---

## Tools

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)

---

## Deployment

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-black?style=for-the-badge&logo=github)

---

# 📂 Project Structure

```text
Authorization-Page/

│
├── assets/
│
│   ├── css/
│   │     └── style.css
│   │
│   ├── js/
│   │     └── app.js
│   │
│   └── images/
│         ├── favicon.svg
│         ├── icon-192.png
│         └── icon-512.png
│
├── index.html
├── manifest.json
├── service-worker.js
├── README.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

---

# 🚀 Installation & Setup

Clone the repository

```bash
git clone https://github.com/Aadi6386/Authorization-Page.git
```

Navigate into the project

```bash
cd Authorization-Page
```

## ▶ Run Locally

Because this project registers a service worker and uses `sessionStorage`/`localStorage`, run it through a local server rather than double-clicking `index.html`:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. VS Code's Live Server extension works just as well.

No dependencies. No frameworks. No build step.

---

# 📚 Learning Outcomes

During this project I improved my understanding of:

- Client-side authentication flow design (register → validate → login → session → logout)
- Web Crypto API (`SHA-256` hashing)
- Structured, namespaced, versioned Local Storage data models
- `sessionStorage` vs `localStorage` and when each applies
- Explicit application state management without a framework
- Form validation (native + JavaScript) with accessible error handling
- ARIA: `aria-invalid`, `aria-describedby`, `aria-live`
- CSS Grid / Flexbox sizing edge cases (`min-width: 0`, flex-direction under content reflow)
- Responsive Web Design
- Progressive Web Apps (manifest + service worker)
- Clean Code Architecture
- Git Workflow
- GitHub Pages Deployment

---

# 🔄 Project Evolution

## 🚀 Version 2.0.0 — Professional Authorization Experience

A complete finish of the original login/register exercise into a polished, working authentication demonstration.

### Added

✨ Full registration flow with duplicate-account detection

✨ SHA-256 password hashing via Web Crypto API

✨ Password strength meter and Caps Lock detection

✨ Session management with Remember Me

✨ A demo password-recovery flow

✨ Dark/light theme with persistence

✨ Toast notifications and accessible modal

✨ PWA support (manifest, service worker, app icons)

✨ Full accessibility pass (`aria-invalid`, `aria-describedby`, `aria-live`)

### Fixed

✔ Stylesheet and script paths pointed at `css/style.css` and `js/app.js`, which don't exist — the actual files live under `assets/`. This broke the entire page (no styling, no interactivity) and was the first thing fixed.

✔ An invalid multi-line string inside a `background-image: url("data:image/svg+xml,...")` declaration (unescaped newlines inside a CSS string) silently dropped the noise-texture rule.

✔ A CSS Grid/Flexbox sizing bug: at mobile widths, `.page-footer` becomes an in-flow flex sibling of the auth card (by design, so it sits below it). Its default `flex-shrink: 1` let the card get crushed to roughly a third of its intended width, clipping all of its content — even with `flex-direction: column` already set. Root cause isolated by bisecting the stylesheet directly in a browser; fixed by adding `flex-shrink: 0` to `.app-shell` at that breakpoint. Verified at 320px, 375px, 430px, 768px, 1024px, and 1440px.

✔ Form fields had error-message containers with no `aria-invalid`/`aria-describedby`/`aria-live` wiring — added throughout.

---

## 🌱 Version 1.0.0 — Initial Release

The original basic login/register page.

### Features

✔ Basic login form

✔ Basic registration form

✔ Simple layout

---

# 📅 Version History

| Version | Description |
|---------|-------------|
| 2.0.0 | Professional Authorization Experience — full auth flow, sessions, accessibility, PWA |
| 1.0.0 | Initial basic login/register page |

---

# 🔒 Security & Limitations

This is a **frontend-only demonstration**. Please read this before drawing conclusions about production readiness:

- Accounts and sessions are stored entirely in the browser (`localStorage` / `sessionStorage`) — there is no server, no database, and no backend of any kind.
- Passwords are hashed client-side with the Web Crypto API (`SHA-256`) before storage, which avoids storing plaintext — but client-side hashing without a server-side secret, salt management, and rate limiting **does not provide production-grade security**.
- The "forgot password" flow is a clearly labeled demo. No email is ever sent, because no backend exists to send one.
- Anyone with access to the browser's Local Storage can inspect stored account data.
- Production authentication requires a real backend: server-side password hashing (e.g. bcrypt/argon2) with per-user salts, secure session tokens, HTTPS, rate limiting, and a proper database.

This project exists to demonstrate frontend authentication **concepts and UX** — not to be deployed as a real login system.

---

# 🛣 Future Improvements

Planned enhancements

- 🌍 Multi-factor demo flow (TOTP-style, still frontend-only)
- 🧑‍🤝‍🧑 Multiple demo account profiles
- 📤 Export/import local account data
- 🌙 Additional theme options

---

# 📌 Project Status

🟢 **Completed** — v2.0.0

The project will continue receiving improvements as part of my frontend development journey.

---

# 👨‍💻 Author

## Aaditya Singh

🎓 B.Tech CSE Student

💻 Interested in

- Web Development
- Java
- Data Structures & Algorithms
- Machine Learning

---

## 🌐 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aaditya-singh-8349a6371/)

[![GitHub](https://img.shields.io/badge/GitHub-Aadi6386-181717?style=for-the-badge&logo=github)](https://github.com/Aadi6386)

[![Email](https://img.shields.io/badge/Email-aadi6386@yahoo.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:aadi6386@yahoo.com)

---

# ⭐ Support

If you like this project, consider giving this repository a ⭐.

It motivates me to continue learning, building, and improving open-source projects.

---

## 💰 You can help me by Donating

[![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/Aadi6386)

---

# 📜 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## ❤️ Thank you for visiting this repository!
