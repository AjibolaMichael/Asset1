// DOM Elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.querySelector('.toggle-password');
const themeToggle = document.querySelector('.theme-toggle');
const forgotPassword = document.getElementById('forgotPassword');

// Check if modal elements exist before selecting them
const forgotModal = document.getElementById('forgotModal');
const modalClose = document.querySelector('.modal-close');
const resetForm = document.getElementById('resetForm');
const googleBtn = document.querySelector('.alt-btn.google');
const microsoftBtn = document.querySelector('.alt-btn.microsoft');

// Theme Management
function initTheme() {
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let theme = 'light';
    if (savedTheme) {
        theme = savedTheme;
    } else if (prefersDark) {
        theme = 'dark';
    }
    
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update theme toggle icon
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle icon
    updateThemeIcon(newTheme);
    
    // Add animation effect
    if (themeToggle) {
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    }
}

function updateThemeIcon(theme) {
    const themeIcon = themeToggle?.querySelector('i');
    if (!themeIcon) return;
    
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
        themeIcon.setAttribute('title', 'Switch to light theme');
    } else {
        themeIcon.className = 'fas fa-moon';
        themeIcon.setAttribute('title', 'Switch to dark theme');
    }
}

// Password Visibility Toggle
function togglePasswordVisibility() {
    if (!passwordInput || !togglePassword) return;
    
    const type = passwordInput.getAttribute('type');
    const newType = type === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', newType);
    passwordInput.focus(); // Keep focus on password field
    
    // Update icon
    const icon = togglePassword.querySelector('i');
    if (icon) {
        if (newType === 'text') {
            icon.className = 'fas fa-eye-slash';
            icon.setAttribute('title', 'Hide password');
        } else {
            icon.className = 'fas fa-eye';
            icon.setAttribute('title', 'Show password');
        }
    }
}

// Form Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// Form Submission
async function handleLogin(e) {
    e.preventDefault();
    
    if (!emailInput || !passwordInput) return;
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const remember = document.getElementById('remember') ? document.getElementById('remember').checked : false;
    
    // Clear any existing errors
    clearErrors();
    
    // Basic validation
    let hasError = false;
    
    if (!email) {
        showError(emailInput, 'Email is required');
        hasError = true;
    } else if (!validateEmail(email)) {
        showError(emailInput, 'Please enter a valid email address');
        hasError = true;
    }
    
    if (!password) {
        showError(passwordInput, 'Password is required');
        hasError = true;
    } else if (!validatePassword(password)) {
        showError(passwordInput, 'Password must be at least 6 characters');
        hasError = true;
    }
    
    if (hasError) {
        // Focus on first error field
        if (!validateEmail(email) || !email) {
            emailInput.focus();
        } else {
            passwordInput.focus();
        }
        return;
    }
    
    // Show loading state
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        const span = loginBtn.querySelector('span');
        const icon = loginBtn.querySelector('i');
        
        if (span && icon) {
            const originalText = span.textContent;
            const originalIcon = icon.className;
            
            span.textContent = 'Signing in...';
            icon.className = 'fas fa-spinner fa-spin';
            loginBtn.disabled = true;
            loginBtn.style.opacity = '0.7';
            loginBtn.style.cursor = 'not-allowed';
            
            // Simulate API call
            try {
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Demo credentials check (for demo purposes only)
                const isDemo = (email === 'demo@kupedwash.com' || email === 'admin@example.com') && password === 'demo123';
                
                if (isDemo) {
                    showMessage('success', 'Login successful! Redirecting to dashboard...');
                    
                    // Store session if remember me is checked
                    if (remember) {
                        localStorage.setItem('user_session', JSON.stringify({
                            email: email,
                            timestamp: Date.now()
                        }));
                    } else {
                        // Clear any existing session
                        localStorage.removeItem('user_session');
                    }
                    
                    // Store session for demo (even if remember is not checked, for demo purposes)
                    sessionStorage.setItem('demo_logged_in', 'true');
                    sessionStorage.setItem('demo_user', email);
                    
                    // Redirect to dashboard after 2 seconds
                    setTimeout(() => {
                        // Save authentication state
                        localStorage.setItem('isAuthenticated', 'true');
                        localStorage.setItem('userEmail', email);
                        
                        // Redirect to dashboard.html
                        window.location.href = 'Dashboard.html';
                    }, 2000);
                } else {
                    showMessage('error', 'Invalid email or password. Please try again.');
                    
                    // Shake animation
                    if (loginForm) {
                        loginForm.classList.add('shake');
                        setTimeout(() => {
                            loginForm.classList.remove('shake');
                        }, 500);
                    }
                    
                    // Clear password for security
                    passwordInput.value = '';
                    passwordInput.focus();
                }
            } catch (error) {
                console.error('Login error:', error);
                showMessage('error', 'An error occurred. Please try again.');
            } finally {
                // Reset button
                span.textContent = originalText;
                icon.className = originalIcon;
                loginBtn.disabled = false;
                loginBtn.style.opacity = '';
                loginBtn.style.cursor = '';
            }
        }
    }
}

// Clear all errors
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.input-group input').forEach(input => {
        input.style.borderColor = '';
    });
}

// Error Display
function showError(input, message) {
    if (!input) return;
    
    const inputGroup = input.closest('.input-group');
    if (!inputGroup) return;
    
    // Remove existing error for this input
    const existingError = inputGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: var(--error-color);
        font-size: 14px;
        margin-top: 5px;
        padding-left: 5px;
    `;
    
    inputGroup.appendChild(errorElement);
    input.style.borderColor = 'var(--error-color)';
    
    // Remove error on input
    const clearError = () => {
        errorElement.remove();
        input.style.borderColor = '';
        input.removeEventListener('input', clearError);
    };
    
    input.addEventListener('input', clearError, { once: true });
}

// Message Display (Toast Notifications)
function showMessage(type, message) {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => {
        toast.remove();
    });
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    
    // Style based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    
    toast.style.cssText = `
        position: fixed;
        top: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(-100px);
        background: var(--bg-primary);
        color: var(--text-primary);
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        opacity: 0;
        transition: all 0.4s ease;
        border-left: 4px solid ${colors[type] || colors.info};
        font-weight: 500;
        max-width: 90%;
        text-align: center;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(toast);
    
    // Show toast with animation
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    
    // Auto hide after 4 seconds
    const hideTimeout = setTimeout(() => {
        hideToast(toast);
    }, 4000);
    
    // Allow manual dismissal
    toast.addEventListener('click', () => {
        clearTimeout(hideTimeout);
        hideToast(toast);
    });
}

function hideToast(toast) {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(-100px)';
    setTimeout(() => {
        if (toast.parentNode) {
            document.body.removeChild(toast);
        }
    }, 400);
}

// Modal Functions
function showModal(modal) {
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Focus on first input in modal
        const firstInput = modal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

function hideModal(modal) {
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Forgot Password
function handleForgotPassword(e) {
    e.preventDefault();
    if (forgotModal) {
        showModal(forgotModal);
    } else {
        showMessage('info', 'Forgot password functionality coming soon!');
    }
}

async function handlePasswordReset(e) {
    e.preventDefault();
    
    if (!resetForm) return;
    
    const resetEmailInput = document.getElementById('resetEmail');
    if (!resetEmailInput) return;
    
    const email = resetEmailInput.value.trim();
    
    if (!validateEmail(email)) {
        showError(resetEmailInput, 'Please enter a valid email address');
        resetEmailInput.focus();
        return;
    }
    
    // Simulate API call
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showMessage('success', `Reset link sent to ${email}. Check your email.`);
            hideModal(forgotModal);
            
            // Clear form
            resetForm.reset();
        } catch (error) {
            console.error('Password reset error:', error);
            showMessage('error', 'Failed to send reset link. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '';
        }
    }
}

// Social Login
function handleSocialLogin(provider) {
    showMessage('info', `Connecting with ${provider}...`);
    
    // Disable social buttons during login
    if (googleBtn) googleBtn.disabled = true;
    if (microsoftBtn) microsoftBtn.disabled = true;
    
    // Simulate social login
    setTimeout(() => {
        showMessage('success', `${provider} authentication successful!`);
        
        // Re-enable buttons
        if (googleBtn) googleBtn.disabled = false;
        if (microsoftBtn) microsoftBtn.disabled = false;
        
        // Redirect to dashboard
        setTimeout(() => {
            // Save authentication state
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userEmail', `${provider.toLowerCase()}@demo.com`);
            
            // Redirect to dashboard.html
            window.location.href = 'Dashboard.html';
        }, 1000);
    }, 1500);
}

// Event Listeners
function initEventListeners() {
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        themeToggle.setAttribute('title', 'Toggle theme');
        themeToggle.setAttribute('aria-label', 'Toggle theme');
    }
    
    // Password visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', togglePasswordVisibility);
        togglePassword.setAttribute('title', 'Show/hide password');
        togglePassword.setAttribute('aria-label', 'Show/hide password');
        
        // Add keyboard support
        togglePassword.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePasswordVisibility();
            }
        });
    }
    
    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Enter key to submit form
    if (passwordInput) {
        passwordInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && loginForm) {
                handleLogin(e);
            }
        });
    }
    
    // Forgot password
    if (forgotPassword) {
        forgotPassword.addEventListener('click', handleForgotPassword);
    }
    
    // Modal close
    if (modalClose && forgotModal) {
        modalClose.addEventListener('click', () => hideModal(forgotModal));
    }
    
    // Reset form
    if (resetForm) {
        resetForm.addEventListener('submit', handlePasswordReset);
    }
    
    // Social login buttons
    if (googleBtn) {
        googleBtn.addEventListener('click', () => handleSocialLogin('Google'));
        googleBtn.setAttribute('title', 'Sign in with Google');
    }
    
    if (microsoftBtn) {
        microsoftBtn.addEventListener('click', () => handleSocialLogin('Microsoft'));
        microsoftBtn.setAttribute('title', 'Sign in with Microsoft');
    }
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (forgotModal && e.target === forgotModal) {
            hideModal(forgotModal);
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (forgotModal && forgotModal.classList.contains('show')) {
                hideModal(forgotModal);
            }
        }
    });
    
    // Clear validation on input
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const error = emailInput.closest('.input-group')?.querySelector('.error-message');
            if (error) error.remove();
            emailInput.style.borderColor = '';
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const error = passwordInput.closest('.input-group')?.querySelector('.error-message');
            if (error) error.remove();
            passwordInput.style.borderColor = '';
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEventListeners();
    
    // Add shake animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        .error-message {
            color: var(--error-color) !important;
            font-size: 14px !important;
            margin-top: 5px !important;
            padding-left: 5px !important;
        }
        
        .toast {
            position: fixed !important;
            top: 30px !important;
            left: 50% !important;
            transform: translateX(-50%) translateY(-100px) !important;
            background: var(--bg-primary) !important;
            color: var(--text-primary) !important;
            padding: 16px 24px !important;
            border-radius: 12px !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2) !important;
            z-index: 1000 !important;
            opacity: 0 !important;
            transition: all 0.4s ease !important;
            font-weight: 500 !important;
            max-width: 90% !important;
            text-align: center !important;
            backdrop-filter: blur(10px) !important;
            cursor: pointer !important;
        }
        
        .toast:hover {
            transform: translateX(-50%) translateY(-2px) !important;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25) !important;
        }
    `;
    document.head.appendChild(style);
    
    // Check for saved session
    try {
        const savedSession = localStorage.getItem('user_session');
        if (savedSession) {
            const session = JSON.parse(savedSession);
            const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
            
            if (session.timestamp > oneDayAgo && emailInput) {
                emailInput.value = session.email;
                const rememberCheckbox = document.getElementById('remember');
                if (rememberCheckbox) {
                    rememberCheckbox.checked = true;
                }
            }
        }
    } catch (error) {
        console.error('Error loading saved session:', error);
        localStorage.removeItem('user_session');
    }
    
    // Auto-focus email input if empty
    if (emailInput && !emailInput.value.trim()) {
        setTimeout(() => emailInput.focus(), 100);
    }
    
    // Add system theme change listener
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    darkModeMediaQuery.addEventListener('change', (e) => {
        // Only auto-switch if user hasn't set a preference
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        }
    });
});