/* =========================================================
AUTHORIZATION PAGE 2.0.0
Client-side authentication demo
========================================================= */
/* =========================================================
DOM REFERENCES
========================================================= */
const body = document.body;
const authContent =
document.getElementById("authContent");
const dashboard =
document.getElementById("dashboard");
const authForm =
document.getElementById("authForm");
const loginTab =
document.getElementById("loginTab");
const registerTab =
document.getElementById("registerTab");
const formTitle =
document.getElementById("formTitle");
const formSubtitle =
document.getElementById("formSubtitle");
const buttonText =
document.getElementById("buttonText");
const buttonArrow =
document.getElementById("buttonArrow");
const submitButton =
document.getElementById("submitButton");
const buttonSpinner =
document.getElementById("buttonSpinner");
const usernameInput =
document.getElementById("username");
const emailInput =
document.getElementById("email");
const passwordInput =
document.getElementById("password");
const confirmPasswordInput =
document.getElementById("confirmPassword");
const rememberMe =
document.getElementById("rememberMe");
const passwordToggle =
document.getElementById("passwordToggle");
const eyeOpen =
document.getElementById("eyeOpen");
const eyeClosed =
document.getElementById("eyeClosed");
const strengthLabel =
document.getElementById("strengthLabel");
const capsHint =
document.getElementById("capsHint");
const strengthBars =
document.querySelectorAll(
".strength-bars span"
);
const forgotPassword =
document.getElementById("forgotPassword");
const logoutButton =
document.getElementById("logoutButton");
const dashboardName =
document.getElementById("dashboardName");
const profileUsername =
document.getElementById("profileUsername");
const profileAvatar =
document.getElementById("profileAvatar");
const sessionStatus =
document.getElementById("sessionStatus");
const themeToggle =
document.getElementById("themeToggle");
const dashboardThemeToggle =
document.getElementById(
"dashboardThemeToggle"
);
/* =========================================================
ERROR ELEMENTS
========================================================= */
const usernameError =
document.getElementById("usernameError");
const emailError =
document.getElementById("emailError");
const passwordError =
document.getElementById("passwordError");
const confirmError =
document.getElementById("confirmError");
/* =========================================================
MODAL
========================================================= */
const modalBackdrop =
document.getElementById(
"modalBackdrop"
);
const modalClose =
document.getElementById(
"modalClose"
);
let recoveryUsername =
document.getElementById(
"recoveryUsername"
);
let recoveryButton =
document.getElementById(
"recoveryButton"
);
const modalTitle =
document.getElementById(
"modalTitle"
);
const modalDescription =
document.getElementById(
"modalDescription"
);
const recoveryContent =
document.getElementById(
"recoveryContent"
);
/* =========================================================
TOAST
========================================================= */
const toast =
document.getElementById("toast");
const toastIcon =
document.getElementById(
"toastIcon"
);
const toastTitle =
document.getElementById(
"toastTitle"
);
const toastMessage =
document.getElementById(
"toastMessage"
);
const toastClose =
document.getElementById(
"toastClose"
);
/* =========================================================
STATE
========================================================= */
let isLoginMode = true;
let toastTimer = null;
/* =========================================================
STORAGE KEYS
========================================================= */
const USERS_KEY =
"vault_auth_users_v2";
const SESSION_KEY =
"vault_auth_session_v2";
const PERSISTENT_SESSION_KEY =
"vault_auth_persistent_session_v2";
const THEME_KEY =
"vault_theme_v2";
/* =========================================================
STORAGE HELPERS
========================================================= */
function getUsers() {
try {
return JSON.parse(
localStorage.getItem(
USERS_KEY
)
) || {};
} catch {
return {};
}
}
function saveUsers(users) {
localStorage.setItem(
USERS_KEY,
JSON.stringify(users)
);
}
function getSession() {
const persistent =
localStorage.getItem(
PERSISTENT_SESSION_KEY
);
const session =
sessionStorage.getItem(
SESSION_KEY
);
return persistent || session;
}
/* =========================================================
HASH PASSWORD
========================================================= */
async function hashPassword(password) {
  /*
    Prefer Web Crypto when available.
    The fallback keeps the demo functional when opened
    directly from a local file (file://).
    This is still a frontend-only demo, not production auth.
  */
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(password);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
      .map(byte => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  return fallbackHash(password);
}

function fallbackHash(value) {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;

  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 16777619);
    h2 ^= code + i;
    h2 = Math.imul(h2, 2246822519);
  }

  return (
    (h1 >>> 0).toString(16).padStart(8, "0") +
    (h2 >>> 0).toString(16).padStart(8, "0") +
    value.length.toString(16).padStart(8, "0")
  );
}
/* =========================================================
VALIDATION
========================================================= */
function validateUsername(username) {
if (!username) {
return "Username is required.";
}
if (username.length < 3) {
return "Username must contain at least 3 characters.";
}
if (username.length > 24) {
return "Username cannot exceed 24 characters.";
}
if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
return "Use only letters, numbers, dots, hyphens or underscores.";
}
return "";
}
function validateEmail(email) {
if (!email) {
return "Email address is required.";
}
const pattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!pattern.test(email)) {
return "Enter a valid email address.";
}
return "";
}
function validatePassword(password) {
if (!password) {
return "Password is required.";
}
if (password.length < 8) {
return "Password must contain at least 8 characters.";
}
if (password.length > 72) {
return "Password cannot exceed 72 characters.";
}
return "";
}
/* =========================================================
ERROR UI
========================================================= */
function setError(
input,
element,
message
) {
if (message) {
input.classList.add(
"invalid"
);
input.setAttribute("aria-invalid", "true");
element.textContent =
message;
} else {
input.classList.remove(
"invalid"
);
input.setAttribute("aria-invalid", "false");
element.textContent =
"";
}
}
/* =========================================================
CLEAR ERRORS
========================================================= */
function clearErrors() {
setError(
usernameInput,
usernameError,
""
);
setError(
emailInput,
emailError,
""
);
setError(
passwordInput,
passwordError,
""
);
setError(
confirmPasswordInput,
confirmError,
""
);
}
/* =========================================================
MODE SWITCHING
========================================================= */
function setMode(loginMode) {
isLoginMode =
loginMode;
clearErrors();
authForm.reset();
capsHint.classList.add("hidden");
body.classList.toggle(
"register-mode",
!isLoginMode
);
loginTab.classList.toggle(
"active",
isLoginMode
);
registerTab.classList.toggle(
"active",
!isLoginMode
);
if (isLoginMode) {
formTitle.textContent =
"Welcome back";
formSubtitle.textContent =
"Sign in to continue to your workspace.";
buttonText.textContent =
"Sign in";
buttonArrow.classList.remove(
"hidden"
);
forgotPassword.classList.remove(
"hidden"
);
} else {
formTitle.textContent =
"Create your account";
formSubtitle.textContent =
"Set up your personal workspace in seconds.";
buttonText.textContent =
"Create account";
buttonArrow.classList.add(
"hidden"
);
forgotPassword.classList.add(
"hidden"
);
}
updatePasswordStrength("");
}
loginTab.addEventListener(
"click",
() => setMode(true)
);
registerTab.addEventListener(
"click",
() => setMode(false)
);
/* =========================================================
PASSWORD VISIBILITY
========================================================= */
passwordToggle.addEventListener(
"click",
() => {
const isPassword =
passwordInput.type ===
"password";
passwordInput.type =
isPassword
? "text"
: "password";
eyeOpen.classList.toggle(
"hidden",
isPassword
);
eyeClosed.classList.toggle(
"hidden",
!isPassword
);
passwordToggle.setAttribute(
"aria-label",
isPassword
? "Hide password"
: "Show password"
);
}
);
/* =========================================================
CAPS LOCK DETECTION
========================================================= */
function handleCapsLock(event) {
if (typeof event.getModifierState !== "function") {
return;
}
capsHint.classList.toggle(
"hidden",
!event.getModifierState("CapsLock")
);
}
passwordInput.addEventListener("keyup", handleCapsLock);
passwordInput.addEventListener("keydown", handleCapsLock);
passwordInput.addEventListener("blur", () => {
capsHint.classList.add("hidden");
});
/* =========================================================
PASSWORD STRENGTH
========================================================= */
function getPasswordStrength(password) {
if (!password) {
return 0;
}
let score = 0;
if (password.length >= 8) {
score++;
}
if (password.length >= 12) {
score++;
}
if (/[A-Z]/.test(password)) {
score++;
}
if (/[0-9]/.test(password)) {
score++;
}
if (/[^A-Za-z0-9]/.test(password)) {
score++;
}
return Math.min(
score,
4
);
}
function updatePasswordStrength(password) {
const strength =
getPasswordStrength(password);
strengthBars.forEach(
bar => {
bar.className = "";
}
);
if (!password) {
strengthLabel.textContent =
"Password strength";
return;
}
let label =
"Very weak";
let className =
"active-weak";
if (strength === 2) {
label =
"Fair";
className =
"active-medium";
}
if (strength === 3) {
label =
"Good";
className =
"active-medium";
}
if (strength >= 4) {
label =
"Strong";
className =
"active-strong";
}
strengthBars.forEach(
(bar, index) => {
if (index < strength) {
bar.classList.add(
className
);
}
}
);
strengthLabel.textContent =
label;
}
passwordInput.addEventListener(
"input",
() => {
updatePasswordStrength(
passwordInput.value
);
if (
passwordInput.classList.contains(
"invalid"
)
) {
setError(
passwordInput,
passwordError,
validatePassword(
passwordInput.value
)
);
}
}
);
/* =========================================================
FORM VALIDATION
========================================================= */
function validateForm() {
clearErrors();
let valid = true;
const username =
usernameInput.value.trim();
const email =
emailInput.value.trim();
const password =
passwordInput.value;
const confirm =
confirmPasswordInput.value;
const usernameMessage =
validateUsername(
username
);
if (usernameMessage) {
setError(
usernameInput,
usernameError,
usernameMessage
);
valid = false;
}
if (!isLoginMode) {
const emailMessage =
validateEmail(email);
if (emailMessage) {
setError(
emailInput,
emailError,
emailMessage
);
valid = false;
}
}
const passwordMessage =
validatePassword(
password
);
if (passwordMessage) {
setError(
passwordInput,
passwordError,
passwordMessage
);
valid = false;
}
if (!isLoginMode) {
if (
password !==
confirm
) {
setError(
confirmPasswordInput,
confirmError,
"Passwords do not match."
);
valid = false;
}
}
return valid;
}
/* =========================================================
LOADING STATE
========================================================= */
function setLoading(loading) {
submitButton.disabled =
loading;
buttonSpinner.classList.toggle(
"hidden",
!loading
);
buttonArrow.classList.toggle(
"hidden",
loading
);
if (loading) {
buttonText.textContent =
isLoginMode
? "Signing in..."
: "Creating account...";
} else {
buttonText.textContent =
isLoginMode
? "Sign in"
: "Create account";
}
}
/* =========================================================
AUTHENTICATION
========================================================= */
authForm.addEventListener(
"submit",
async event => {
event.preventDefault();
if (!validateForm()) {
showToast(
"Check your details",
"Please correct the highlighted fields.",
"warning"
);
return;
}
setLoading(true);
/*
Small delay makes the UI feel
like a real authentication flow.
*/
await new Promise(
resolve =>
setTimeout(
resolve,
550
)
);
const username =
usernameInput.value.trim();
const email =
emailInput.value.trim();
const password =
passwordInput.value;
const users =
getUsers();
const key =
username.toLowerCase();
try {
const passwordHash =
await hashPassword(
password
);
/* =========================
REGISTER
========================== */
if (!isLoginMode) {
if (users[key]) {
setLoading(false);
setError(
usernameInput,
usernameError,
"This username is already registered."
);
showToast(
"Account already exists",
"Try signing in instead.",
"error"
);
return;
}
const emailExists =
Object.values(users)
.some(
user =>
user.email.toLowerCase() ===
email.toLowerCase()
);
if (emailExists) {
setLoading(false);
setError(
emailInput,
emailError,
"This email is already registered."
);
showToast(
"Email already registered",
"Use another email address.",
"error"
);
return;
}
users[key] = {
username,
email,
passwordHash,
createdAt:
new Date().toISOString()
};
saveUsers(users);
setLoading(false);
showToast(
"Account created",
"Your account is ready. Sign in to continue.",
"success"
);
setMode(true);
usernameInput.value =
username;
return;
}
/* =========================
LOGIN
========================== */
const user =
users[key];
if (!user) {
setLoading(false);
setError(
usernameInput,
usernameError,
"No account was found with this username."
);
showToast(
"Sign in failed",
"Check your username and password.",
"error"
);
return;
}
if (
user.passwordHash !==
passwordHash
) {
setLoading(false);
setError(
passwordInput,
passwordError,
"Incorrect password."
);
showToast(
"Sign in failed",
"The password you entered is incorrect.",
"error"
);
return;
}
/* =========================
CREATE SESSION
========================== */
const sessionData = {
username:
user.username,
loginTime:
new Date().toISOString(),
persistent:
rememberMe.checked
};
const serialized =
JSON.stringify(
sessionData
);
if (
rememberMe.checked
) {
localStorage.setItem(
PERSISTENT_SESSION_KEY,
serialized
);
sessionStorage.removeItem(
SESSION_KEY
);
} else {
sessionStorage.setItem(
SESSION_KEY,
serialized
);
localStorage.removeItem(
PERSISTENT_SESSION_KEY
);
}
setLoading(false);
showDashboard(
user,
rememberMe.checked
);
showToast(
"Welcome back",
`Signed in successfully as ${user.username}.`,
"success"
);
} catch (error) {
console.error(error);
setLoading(false);
showToast(
"Something went wrong",
"Your browser could not complete the authentication process.",
"error"
);
}
}
);
/* =========================================================
DASHBOARD
========================================================= */
function showDashboard(
user,
persistent
) {
authContent.style.display =
"none";
dashboard.classList.add(
"active"
);
dashboardName.textContent =
user.username;
profileUsername.textContent =
user.username;
profileAvatar.textContent =
getInitials(
user.username
);
sessionStatus.textContent =
persistent
? "Persistent"
: "Session";
window.scrollTo({
top: 0,
behavior: "smooth"
});
}
function getInitials(name) {
const parts =
name
.trim()
.split(/\s+/);
if (
parts.length === 1
) {
return parts[0]
.substring(0, 2)
.toUpperCase();
}
return (
parts[0][0] +
parts[1][0]
).toUpperCase();
}
/* =========================================================
LOGOUT
========================================================= */
logoutButton.addEventListener(
"click",
() => {
sessionStorage.removeItem(
SESSION_KEY
);
localStorage.removeItem(
PERSISTENT_SESSION_KEY
);
dashboard.classList.remove(
"active"
);
authContent.style.display =
"";
setMode(true);
showToast(
"Signed out",
"Your session has been securely closed.",
"warning"
);
}
);
/* =========================================================
RESTORE SESSION
========================================================= */
function restoreSession() {
const rawSession =
getSession();
if (!rawSession) {
return;
}
try {
const session =
JSON.parse(
rawSession
);
const users =
getUsers();
const user =
users[
session.username
.toLowerCase()
];
if (!user) {
sessionStorage.removeItem(
SESSION_KEY
);
localStorage.removeItem(
PERSISTENT_SESSION_KEY
);
return;
}
showDashboard(
user,
Boolean(
session.persistent
)
);
} catch {
sessionStorage.removeItem(
SESSION_KEY
);
localStorage.removeItem(
PERSISTENT_SESSION_KEY
);
}
}
/* =========================================================
THEME
========================================================= */
function applyTheme(theme) {
body.classList.toggle(
"light",
theme === "light"
);
localStorage.setItem(
THEME_KEY,
theme
);
}
function toggleTheme() {
const light =
body.classList.contains(
"light"
);
applyTheme(
light
? "dark"
: "light"
);
}
themeToggle.addEventListener(
"click",
toggleTheme
);
dashboardThemeToggle.addEventListener(
"click",
toggleTheme
);
function restoreTheme() {
const saved =
localStorage.getItem(
THEME_KEY
);
if (saved) {
applyTheme(saved);
}
}
/* =========================================================
FORGOT PASSWORD MODAL
========================================================= */
function openRecoveryModal() {
modalBackdrop.classList.add(
"active"
);
modalBackdrop.setAttribute(
"aria-hidden",
"false"
);
recoveryUsername.value =
"";
recoveryContent.innerHTML = `
<input
type="text"
id="recoveryUsername"
placeholder="Your username"
autocomplete="username"
/>
<button
class="primary-button"
id="recoveryButton"
type="button"
>
Continue
</button>
`;
recoveryButton =
document.getElementById(
"recoveryButton"
);
recoveryUsername =
document.getElementById(
"recoveryUsername"
);
recoveryButton.addEventListener(
"click",
handleRecovery
);
setTimeout(
() =>
recoveryUsername.focus(),
100
);
}
function closeRecoveryModal() {
modalBackdrop.classList.remove(
"active"
);
modalBackdrop.setAttribute(
"aria-hidden",
"true"
);
}
async function handleRecovery() {
const username =
recoveryUsername.value.trim();
if (!username) {
showToast(
"Username required",
"Enter the username associated with your account.",
"warning"
);
return;
}
const users =
getUsers();
const user =
users[
username.toLowerCase()
];
if (!user) {
showToast(
"Account not found",
"No account matches that username.",
"error"
);
return;
}
/*
This is intentionally a demo flow.
A production system should send a
password-reset link through a backend
email service instead of exposing reset
functionality in the browser.
*/
modalTitle.textContent =
"Recovery available";
modalDescription.textContent =
`A production application would now send a password reset link to
${maskEmail(user.email)}.`;
recoveryContent.innerHTML = `
<div
style="
padding:14px;
border:1px solid rgba(39,216,173,.12);
border-radius:12px;
background:rgba(39,216,173,.035);
color:var(--muted);
font-size:10px;
line-height:1.7;
"
>
<strong style="display:block;color:var(--green);margin-bottom:5px;">
Recovery flow verified
</strong>
This frontend demo does not send real emails.
Connect this interface to a backend reset-token
service for production use.
</div>
<button
class="primary-button"
id="recoveryDone"
type="button"
>
Done
</button>
`;
document
.getElementById(
"recoveryDone"
)
.addEventListener(
"click",
closeRecoveryModal
);
}
function maskEmail(email) {
const parts =
email.split("@");
if (
parts.length !== 2
) {
return email;
}
const name =
parts[0];
const visible =
name.substring(
0,
Math.min(2, name.length)
);
return (
visible +
"•••@" +
parts[1]
);
}
forgotPassword.addEventListener(
"click",
openRecoveryModal
);
modalClose.addEventListener(
"click",
closeRecoveryModal
);
modalBackdrop.addEventListener(
"click",
event => {
if (
event.target ===
modalBackdrop
) {
closeRecoveryModal();
}
}
);
/* =========================================================
TOAST SYSTEM
========================================================= */
function showToast(
title,
message,
type = "success"
) {
clearTimeout(
toastTimer
);
toast.className =
`toast ${type}`;
toastTitle.textContent =
title;
toastMessage.textContent =
message;
if (
type === "error"
) {
toastIcon.textContent =
"!";
} else if (
type === "warning"
) {
toastIcon.textContent =
"•";
} else {
toastIcon.textContent =
"✓";
}
requestAnimationFrame(
() => {
toast.classList.add(
"active"
);
}
);
toastTimer =
setTimeout(
hideToast,
4200
);
}
function hideToast() {
toast.classList.remove(
"active"
);
}
toastClose.addEventListener(
"click",
hideToast
);
/* =========================================================
TERMS / PRIVACY
========================================================= */
document
.getElementById("termsButton")
.addEventListener(
"click",
() => {
showToast(
"Demo environment",
"Terms would normally open as a dedicated legal page.",
"warning"
);
}
);
document
.getElementById("privacyButton")
.addEventListener(
"click",
() => {
showToast(
"Demo environment",
"Privacy information would normally open as a dedicated page.",
"warning"
);
}
);
/* =========================================================
KEYBOARD SHORTCUTS
========================================================= */
document.addEventListener(
"keydown",
event => {
if (
event.key === "Escape"
) {
closeRecoveryModal();
hideToast();
}
}
);
/* =========================================================
INPUT CLEANUP
========================================================= */
usernameInput.addEventListener(
"input",
() => {
usernameInput.value =
usernameInput.value
.replace(/\s/g, "");
}
);
emailInput.addEventListener(
"input",
() => {
if (
emailInput.classList.contains(
"invalid"
)
) {
setError(
emailInput,
emailError,
validateEmail(
emailInput.value.trim()
)
);
}
}
);
confirmPasswordInput.addEventListener(
"input",
() => {
if (
confirmPasswordInput.classList.contains(
"invalid"
)
) {
const matches =
confirmPasswordInput.value ===
passwordInput.value;
setError(
confirmPasswordInput,
confirmError,
matches
? ""
: "Passwords do not match."
);
}
}
);
/* =========================================================
INITIALIZATION
========================================================= */
restoreTheme();
restoreSession();
setMode(true);

/* =========================================================
SERVICE WORKER
========================================================= */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.warn("Service worker registration skipped:", error));
  });
}
