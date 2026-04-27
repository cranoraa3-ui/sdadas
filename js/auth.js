// ============ AUTH LOGIC ============

class AuthManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.otpStorage = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        if (this.currentUser) {
            this.showDashboard();
        }
    }

    setupEventListeners() {
        // Login Form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Signup Form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        }

        // OTP Form
        const otpForm = document.getElementById('otpForm');
        if (otpForm) {
            otpForm.addEventListener('submit', (e) => this.handleOTPVerification(e));
        }

        // Forgot Password Form
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        if (forgotPasswordForm) {
            forgotPasswordForm.addEventListener('submit', (e) => this.handleForgotPassword(e));
        }

        // Reset Password Form
        const resetPasswordForm = document.getElementById('resetPasswordForm');
        if (resetPasswordForm) {
            resetPasswordForm.addEventListener('submit', (e) => this.handleResetPassword(e));
        }

        // OTP Input Auto-focus
        this.setupOTPInputs();

        // Logout Button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    setupOTPInputs() {
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('otp-input')) {
                if (e.target.value.length === 1 && e.target.nextElementSibling) {
                    e.target.nextElementSibling.focus();
                }
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.target.classList.contains('otp-input') && e.key === 'Backspace') {
                if (e.target.previousElementSibling && e.target.previousElementSibling.classList.contains('otp-input')) {
                    e.target.previousElementSibling.focus();
                }
            }
        });
    }

    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const user = this.users.find(u => u.email === email);

        if (!user) {
            showToast('User not found', 'error');
            return;
        }

        if (user.password !== password) {
            showToast('Incorrect password', 'error');
            return;
        }

        if (!user.emailVerified) {
            showToast('Please verify your email first', 'warning');
            switchForm('otp');
            this.otpStorage.email = email;
            return;
        }

        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast('Login successful!', 'success');
        setTimeout(() => this.showDashboard(), 1500);
    }

    handleSignup(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        // Validation
        if (password.length < 8) {
            showToast('Password must be at least 8 characters', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            showToast('Email already registered', 'error');
            return;
        }

        // Generate OTP and store user
        const otp = this.generateOTP();
        const tempUser = { name, email, password, id: Date.now(), emailVerified: false };
        this.otpStorage[email] = otp;
        this.otpStorage.email = email;
        this.otpStorage.tempUser = tempUser;

        showToast(`OTP sent to ${email}. OTP: ${otp} (for demo)`, 'success');
        switchForm('otp');
    }

    handleOTPVerification(e) {
        e.preventDefault();
        const otpInputs = document.querySelectorAll('#otpForm .otp-input');
        const otp = Array.from(otpInputs).map(input => input.value).join('');

        if (otp.length !== 6) {
            showToast('Please enter all 6 digits', 'error');
            return;
        }

        const email = this.otpStorage.email;
        const storedOTP = this.otpStorage[email];

        if (otp !== storedOTP) {
            showToast('Incorrect OTP', 'error');
            return;
        }

        // If signup verification
        if (this.otpStorage.tempUser) {
            const newUser = this.otpStorage.tempUser;
            newUser.emailVerified = true;
            this.users.push(newUser);
            localStorage.setItem('users', JSON.stringify(this.users));
            this.otpStorage = {};
            showToast('Email verified successfully!', 'success');
            setTimeout(() => switchForm('login'), 1500);
            return;
        }

        // If password reset verification
        if (this.otpStorage.resetEmail) {
            switchForm('reset-password');
            return;
        }
    }

    handleForgotPassword(e) {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value;

        const user = this.users.find(u => u.email === email);
        if (!user) {
            showToast('Email not found', 'error');
            return;
        }

        const otp = this.generateOTP();
        this.otpStorage[email] = otp;
        this.otpStorage.resetEmail = email;

        showToast(`Reset code sent to ${email}. OTP: ${otp} (for demo)`, 'success');
        switchForm('reset-password');
    }

    handleResetPassword(e) {
        e.preventDefault();
        const otpInputs = document.querySelectorAll('#resetPasswordForm .otp-input');
        const otp = Array.from(otpInputs).map(input => input.value).join('');
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-new-password').value;

        if (otp.length !== 6) {
            showToast('Please enter all 6 digits', 'error');
            return;
        }

        if (newPassword.length < 8) {
            showToast('Password must be at least 8 characters', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        const email = this.otpStorage.resetEmail;
        const storedOTP = this.otpStorage[email];

        if (otp !== storedOTP) {
            showToast('Incorrect OTP', 'error');
            return;
        }

        const user = this.users.find(u => u.email === email);
        user.password = newPassword;
        localStorage.setItem('users', JSON.stringify(this.users));
        this.otpStorage = {};

        showToast('Password reset successfully!', 'success');
        setTimeout(() => switchForm('login'), 1500);
    }

    showDashboard() {
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('dashboard-container').classList.remove('hidden');
        document.getElementById('user-name').textContent = this.currentUser.name;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        document.getElementById('auth-container').classList.remove('hidden');
        document.getElementById('dashboard-container').classList.add('hidden');
        switchForm('login');
        showToast('Logged out successfully', 'success');
    }
}

// ============ UTILITY FUNCTIONS ============

function switchForm(formId) {
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => form.classList.remove('active'));
    document.getElementById(formId).classList.add('active');
    clearFormInputs();
}

function clearFormInputs() {
    const inputs = document.querySelectorAll('.auth-form.active input');
    inputs.forEach(input => input.value = '');
}

function resendOTP() {
    const email = authManager.otpStorage.email;
    const otp = authManager.generateOTP();
    authManager.otpStorage[email] = otp;
    showToast(`New OTP sent: ${otp} (for demo)`, 'success');
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize Auth Manager
const authManager = new AuthManager();
