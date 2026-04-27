/* =============================================
   KNHS Portal — Signup JS
   Connects to Express backend at /signup
============================================= */

let selectedRole = null;

/* ── ROLE SELECTION ── */
document.querySelectorAll(".role-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedRole = btn.dataset.role;
    document.getElementById("roleInput").value = selectedRole;
    document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    clearError("roleErr");
    updateStep(3);
  });
});

/* ── STEP INDICATOR ── */
function updateStep(active) {
  document.querySelectorAll(".step").forEach((s, i) => {
    s.classList.remove("active", "done");
    if (i + 1 < active) s.classList.add("done");
    if (i + 1 === active) s.classList.add("active");
  });
}

document.getElementById("name")?.addEventListener("input", () => {
  if (document.getElementById("name").value.trim()) updateStep(2);
  else updateStep(1);
});
document.getElementById("password")?.addEventListener("input", () => {
  const hasName = document.getElementById("name").value.trim();
  const hasEmail = document.getElementById("email").value.trim();
  if (hasName && hasEmail) updateStep(2);
  checkPasswordStrength();
});

/* ── SHOW / HIDE PASSWORD ── */
function setupToggle(btnId, eyeId, inputId) {
  const btn = document.getElementById(btnId);
  const eye = document.getElementById(eyeId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;
  btn.addEventListener("click", () => {
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    eye.textContent = hidden ? "🙈" : "👁";
  });
}
setupToggle("togglePw1", "eye1", "password");
setupToggle("togglePw2", "eye2", "confirmPassword");

/* ── PASSWORD STRENGTH ── */
function checkPasswordStrength() {
  const val = document.getElementById("password").value;
  const fill = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");
  if (!val) { fill.style.width = "0%"; label.textContent = ""; return; }

  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: "25%", color: "#f0546a", text: "Weak" },
    { pct: "50%", color: "#fbbf24", text: "Fair" },
    { pct: "75%", color: "#60a5fa", text: "Good" },
    { pct: "100%", color: "#34d399", text: "Strong" }
  ];
  const lvl = levels[Math.max(score - 1, 0)];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
}

/* ── HELPERS ── */
function showMsg(text, type = "error") {
  const box = document.getElementById("msgBox");
  box.textContent = text;
  box.className = "msg-box " + type;
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showError(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
  const map = { nameErr: "name", emailErr: "email", passwordErr: "password", confirmErr: "confirmPassword" };
  if (map[id]) document.getElementById(map[id])?.classList.add("invalid");
}

function clearError(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = "";
  const map = { nameErr: "name", emailErr: "email", passwordErr: "password", confirmErr: "confirmPassword" };
  if (map[id]) document.getElementById(map[id])?.classList.remove("invalid");
}

function clearAllErrors() {
  ["nameErr","emailErr","passwordErr","confirmErr","roleErr","termsErr"].forEach(clearError);
  const box = document.getElementById("msgBox");
  box.textContent = ""; box.className = "msg-box";
}

function setLoading(loading) {
  const btn = document.getElementById("signupBtn");
  const text = btn.querySelector(".btn-text");
  const spinner = document.getElementById("signupSpinner");
  btn.disabled = loading;
  text.textContent = loading ? "Creating account..." : "Create Account";
  spinner.classList.toggle("hidden", !loading);
}

/* ── VALIDATION ── */
function validate() {
  clearAllErrors();
  let valid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("termsCheck").checked;

  if (!name) { showError("nameErr", "Full name is required."); valid = false; }
  else if (name.length < 3) { showError("nameErr", "Name must be at least 3 characters."); valid = false; }

  if (!email) { showError("emailErr", "Email address is required."); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("emailErr", "Enter a valid email address."); valid = false; }

  if (!password) { showError("passwordErr", "Password is required."); valid = false; }
  else if (password.length < 6) { showError("passwordErr", "Password must be at least 6 characters."); valid = false; }

  if (!confirm) { showError("confirmErr", "Please confirm your password."); valid = false; }
  else if (password !== confirm) { showError("confirmErr", "Passwords do not match."); valid = false; }

  if (!selectedRole) { showError("roleErr", "Please select a role to continue."); valid = false; }

  if (!terms) { showError("termsErr", "You must agree to the Terms & Conditions."); valid = false; }

  return valid;
}

/* ── SIGNUP ── */
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const yearLevel = document.getElementById("yearLevel").value;

  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role: selectedRole, yearLevel })
    });

    const data = await res.json();

    if (!res.ok) {
      showMsg(data.message || "Signup failed. Please try again.", "error");
      setLoading(false);
      return;
    }

    showMsg(`✓ Account created! Your Student ID is ${data.idNumber}. Redirecting to login...`, "success");
    document.querySelectorAll(".step").forEach(s => { s.classList.remove("active"); s.classList.add("done"); });

    setTimeout(() => { window.location.href = "login.html"; }, 2200);

  } catch (err) {
    console.error(err);
    showMsg("Cannot connect to server. Please try again.", "error");
    setLoading(false);
  }
});

/* ── LIVE VALIDATION ── */
["name","email","password","confirmPassword"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", () => {
    const map = { name: "nameErr", email: "emailErr", password: "passwordErr", confirmPassword: "confirmErr" };
    clearError(map[id]);
  });
});

document.getElementById("confirmPassword")?.addEventListener("input", () => {
  const pw = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (confirm && pw !== confirm) showError("confirmErr", "Passwords do not match.");
  else clearError("confirmErr");
});