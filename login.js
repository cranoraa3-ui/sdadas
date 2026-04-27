/* =============================================
   KNHS Portal — Login JS
   Connects to Express backend at /login
============================================= */

let selectedRole = null;

/* ── ROLE SELECTION ── */
document.querySelectorAll(".role-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedRole = btn.dataset.role;
    document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    clearError("roleErr");
    document.body.dataset.role = selectedRole;
  });
});

/* ── SHOW / HIDE PASSWORD ── */
const passwordInput = document.getElementById("password");
const togglePw = document.getElementById("togglePw");
const eyeIcon = document.getElementById("eyeIcon");

togglePw.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  eyeIcon.textContent = isHidden ? "🙈" : "👁";
});

/* ── REMEMBER ME (pre-fill on load) ── */
window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("knhs_remember");
  if (saved) {
    try {
      const { identifier, role } = JSON.parse(saved);
      if (identifier) document.getElementById("identifier").value = identifier;
      if (role) {
        const btn = document.querySelector(`.role-btn[data-role="${role}"]`);
        if (btn) btn.click();
      }
      document.getElementById("rememberMe").checked = true;
    } catch (_) {}
  }
});

/* ── HELPERS ── */
function showMsg(text, type = "error") {
  const box = document.getElementById("msgBox");
  box.textContent = text;
  box.className = "msg-box " + type;
}

function clearMsg() {
  const box = document.getElementById("msgBox");
  box.textContent = "";
  box.className = "msg-box";
}

function showError(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
  if (id === "identifierErr") document.getElementById("identifier").classList.add("invalid");
  if (id === "passwordErr") document.getElementById("password").classList.add("invalid");
}

function clearError(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = "";
  if (id === "identifierErr") document.getElementById("identifier").classList.remove("invalid");
  if (id === "passwordErr") document.getElementById("password").classList.remove("invalid");
}

function setLoading(loading) {
  const btn = document.getElementById("loginBtn");
  const text = document.querySelector(".btn-text");
  const spinner = document.getElementById("loginSpinner");
  btn.disabled = loading;
  if (loading) {
    text.textContent = "Signing in...";
    spinner.classList.remove("hidden");
  } else {
    text.textContent = "Sign In";
    spinner.classList.add("hidden");
  }
}

/* ── VALIDATION ── */
function validate() {
  let valid = true;
  clearMsg();
  clearError("identifierErr");
  clearError("passwordErr");
  clearError("roleErr");

  const identifier = document.getElementById("identifier").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!identifier) {
    showError("identifierErr", "Please enter your email or name.");
    valid = false;
  }
  if (!password) {
    showError("passwordErr", "Password is required.");
    valid = false;
  }
  if (!selectedRole) {
    showError("roleErr", "Please select a role to continue.");
    valid = false;
  }
  return valid;
}

/* ── LOGIN ── */
async function login() {
  if (!validate()) return;

  const identifier = document.getElementById("identifier").value.trim();
  const password = document.getElementById("password").value.trim();
  const rememberMe = document.getElementById("rememberMe").checked;

  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password, role: selectedRole })
    });

    const data = await res.json();

    if (!res.ok) {
      showMsg(data.message || "Invalid credentials. Please try again.", "error");
      setLoading(false);
      return;
    }

    if (rememberMe) {
      localStorage.setItem("knhs_remember", JSON.stringify({ identifier, role: selectedRole }));
    } else {
      localStorage.removeItem("knhs_remember");
    }

    localStorage.setItem("user", JSON.stringify(data.user));
    showMsg("Login successful! Redirecting...", "success");

    setTimeout(() => {
      if (data.user.role === "admin") window.location.href = "admin-dashboard.html";
      else if (data.user.role === "teacher") window.location.href = "teacher-dashboard.html";
      else window.location.href = "student-dashboard.html";
    }, 800);

  } catch (err) {
    console.error(err);
    showMsg("Cannot connect to server. Please try again.", "error");
    setLoading(false);
  }
}

/* ── ENTER KEY ── */
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") login();
});

/* ── CLEAR ERRORS ON INPUT ── */
document.getElementById("identifier").addEventListener("input", () => clearError("identifierErr"));
document.getElementById("password").addEventListener("input", () => clearError("passwordErr"));