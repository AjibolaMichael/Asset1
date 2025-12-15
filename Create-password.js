document.addEventListener('DOMContentLoaded', function() {
    // ===== INITIALIZATION =====
    initializeTheme();
    initializeParticles();
    initializeFormFunctionality();
    initializeWaterDrops();
});

// ===== THEME MANAGEMENT =====
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
        console.warn('Theme toggle button not found');
        return;
    }

    const themeIcon = themeToggle.querySelector('i');
    if (!themeIcon) {
        console.warn('Theme icon not found');
        return;
    }

    // Get saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    applyTheme(savedTheme, themeIcon);
    
    // Set up theme toggle event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme, themeIcon);
        localStorage.setItem('theme', newTheme);
    });

    // Listen for system theme changes
    listenForSystemThemeChanges(themeIcon);
}

function applyTheme(theme, themeIcon) {
    // Remove both themes first to ensure clean state
    document.documentElement.removeAttribute('data-theme');
    
    // Apply the new theme
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update theme icon
    updateThemeIcon(themeIcon, theme);
    
    // Update meta theme color for mobile browsers
    updateThemeColor(theme);
    
    // Dispatch custom event for theme change
    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    
    console.log(`Theme applied: ${theme}`);
}

function updateThemeIcon(icon, theme) {
    if (!icon) return;
    
    // Remove all possible icon classes
    icon.classList.remove('fa-moon', 'fa-sun', 'fa-adjust');
    
    // Add the appropriate icon class
    if (theme === 'dark') {
        icon.classList.add('fa-sun');
        icon.setAttribute('aria-label', 'Switch to light mode');
    } else {
        icon.classList.add('fa-moon');
        icon.setAttribute('aria-label', 'Switch to dark mode');
    }
}

function updateThemeColor(theme) {
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const color = theme === 'dark' ? '#121212' : '#ffffff';
    
    if (themeColorMeta) {
        themeColorMeta.setAttribute('content', color);
    } else {
        // Create theme-color meta tag if it doesn't exist
        const meta = document.createElement('meta');
        meta.name = 'theme-color';
        meta.content = color;
        document.head.appendChild(meta);
    }
}

function listenForSystemThemeChanges(themeIcon) {
    // Check if the browser supports prefers-color-scheme
    if (!window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme based on system preference if no saved preference
    const savedTheme = localStorage.getItem('theme');
    if (!savedTheme) {
        const systemTheme = mediaQuery.matches ? 'dark' : 'light';
        applyTheme(systemTheme, themeIcon);
    }
    
    // Listen for system theme changes
    mediaQuery.addEventListener('change', (e) => {
        const savedTheme = localStorage.getItem('theme');
        // Only apply system theme if user hasn't explicitly set a preference
        if (!savedTheme) {
            const systemTheme = e.matches ? 'dark' : 'light';
            applyTheme(systemTheme, themeIcon);
        }
    });
}

// ===== PARTICLES.JS INITIALIZATION =====
function initializeParticles() {
    if (typeof particlesJS === 'undefined') {
        console.warn('Particles.js not loaded');
        return;
    }

    // Get current theme for particle colors
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const particleColor = currentTheme === 'dark' ? '#4895ef' : '#4361ee';
    const lineColor = currentTheme === 'dark' ? '#4cc9f0' : '#4895ef';
    
    particlesJS('particles-js', {
        particles: {
            number: { 
                value: 80, 
                density: { 
                    enable: true, 
                    value_area: 800 
                } 
            },
            color: { 
                value: particleColor
            },
            shape: { 
                type: "circle" 
            },
            opacity: { 
                value: currentTheme === 'dark' ? 0.6 : 0.5, 
                random: true 
            },
            size: { 
                value: 3, 
                random: true 
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: lineColor,
                opacity: currentTheme === 'dark' ? 0.6 : 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { 
                    enable: true, 
                    mode: "grab" 
                },
                onclick: { 
                    enable: true, 
                    mode: "push" 
                },
                resize: true
            }
        },
        retina_detect: true
    });

    // Update particles when theme changes
    document.addEventListener('themeChanged', (e) => {
        const theme = e.detail.theme;
        const particleColor = theme === 'dark' ? '#4895ef' : '#4361ee';
        const lineColor = theme === 'dark' ? '#4cc9f0' : '#4895ef';
        
        if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
            const pJS = window.pJSDom[0].pJS;
            pJS.particles.color.value = particleColor;
            pJS.particles.line_linked.color = lineColor;
            pJS.particles.opacity.value = theme === 'dark' ? 0.6 : 0.5;
            pJS.particles.line_linked.opacity = theme === 'dark' ? 0.6 : 0.4;
            pJS.fn.particlesRefresh();
        }
    });
}

// ===== FORM FUNCTIONALITY =====
function initializeFormFunctionality() {
    // DOM Elements
    const elements = {
        signupForm: document.getElementById('signupForm'),
        progressFill: document.getElementById('progressFill'),
        step1: document.getElementById('step1'),
        step2: document.getElementById('step2'),
        step3: document.getElementById('step3'),
        step1Form: document.getElementById('step1-form'),
        step2Form: document.getElementById('step2-form'),
        step3Form: document.getElementById('step3-form'),
        nextToStep2Btn: document.getElementById('nextToStep2'),
        nextToStep3Btn: document.getElementById('nextToStep3'),
        prevToStep1Btn: document.getElementById('prevToStep1'),
        prevToStep2Btn: document.getElementById('prevToStep2'),
        fullNameInput: document.getElementById('fullName'),
        emailInput: document.getElementById('email'),
        phoneInput: document.getElementById('phone'),
        passwordInput: document.getElementById('password'),
        confirmPasswordInput: document.getElementById('confirmPassword'),
        togglePassword: document.getElementById('togglePassword'),
        toggleConfirmPassword: document.getElementById('toggleConfirmPassword'),
        signupBtn: document.getElementById('signupBtn'),
        strengthMeter: document.getElementById('strengthMeter'),
        strengthText: document.getElementById('strengthText'),
        successMessage: document.getElementById('successMessage'),
        lengthReq: document.getElementById('lengthReq'),
        numberReq: document.getElementById('numberReq'),
        specialReq: document.getElementById('specialReq'),
        nameError: document.getElementById('nameError'),
        emailError: document.getElementById('emailError'),
        phoneError: document.getElementById('phoneError'),
        passwordError: document.getElementById('passwordError'),
        confirmPasswordError: document.getElementById('confirmPasswordError'),
        address: document.getElementById('address'),
        city: document.getElementById('city'),
        zipcode: document.getElementById('zipcode')
    };

    // Check if all required elements exist
    if (!validateFormElements(elements)) {
        console.error('Required form elements are missing');
        return;
    }

    // Current step tracking
    let currentStep = 1;

    // ===== PROGRESS BAR MANAGEMENT =====
    function updateProgressBar() {
        const progressPercentage = (currentStep / 3) * 100;
        if (elements.progressFill) {
            elements.progressFill.style.width = `${progressPercentage}%`;
        }
        
        // Update step indicators
        [elements.step1, elements.step2, elements.step3].forEach((step, index) => {
            if (step) {
                step.classList.remove('active', 'completed');
                if (currentStep > index + 1) {
                    step.classList.add('completed');
                } else if (currentStep === index + 1) {
                    step.classList.add('active');
                }
            }
        });
    }

    // ===== STEP NAVIGATION =====
    function goToStep(step) {
        // Hide all form steps
        [elements.step1Form, elements.step2Form, elements.step3Form].forEach(formStep => {
            if (formStep) {
                formStep.classList.remove('active');
                formStep.setAttribute('hidden', 'true');
            }
        });
        
        // Show current step
        const currentForm = document.getElementById(`step${step}-form`);
        if (currentForm) {
            currentForm.classList.add('active');
            currentForm.removeAttribute('hidden');
        }
        
        currentStep = step;
        updateProgressBar();
        
        // Update ARIA attributes for accessibility
        updateAriaAttributes(step);
    }

    function updateAriaAttributes(step) {
        // Update progress bar ARIA attributes
        if (elements.progressFill) {
            const progressContainer = elements.progressFill.closest('.progress-container');
            if (progressContainer) {
                progressContainer.setAttribute('aria-valuenow', Math.round((step / 3) * 100));
            }
        }
        
        // Focus on first input of current step for better UX
        setTimeout(() => {
            const currentForm = document.getElementById(`step${step}-form`);
            if (currentForm) {
                const firstInput = currentForm.querySelector('input, select, textarea');
                if (firstInput) {
                    firstInput.focus();
                }
            }
        }, 300);
    }

    // ===== EVENT LISTENER SETUP =====
    function setupEventListeners() {
        // Navigation event listeners
        if (elements.nextToStep2Btn) {
            elements.nextToStep2Btn.addEventListener('click', function(e) {
                e.preventDefault();
                if (validateStep1(elements)) {
                    goToStep(2);
                }
            });
        }

        if (elements.nextToStep3Btn) {
            elements.nextToStep3Btn.addEventListener('click', function(e) {
                e.preventDefault();
                if (validateStep2(elements)) {
                    goToStep(3);
                }
            });
        }

        if (elements.prevToStep1Btn) {
            elements.prevToStep1Btn.addEventListener('click', function(e) {
                e.preventDefault();
                goToStep(1);
            });
        }

        if (elements.prevToStep2Btn) {
            elements.prevToStep2Btn.addEventListener('click', function(e) {
                e.preventDefault();
                goToStep(2);
            });
        }

        // ===== PASSWORD VISIBILITY TOGGLE =====
        if (elements.togglePassword) {
            elements.togglePassword.addEventListener('click', function() {
                togglePasswordVisibility(elements.passwordInput, this);
            });
        }

        if (elements.toggleConfirmPassword) {
            elements.toggleConfirmPassword.addEventListener('click', function() {
                togglePasswordVisibility(elements.confirmPasswordInput, this);
            });
        }

        // ===== REAL-TIME VALIDATION =====
        if (elements.fullNameInput) {
            elements.fullNameInput.addEventListener('input', () => validateName(elements));
        }
        if (elements.emailInput) {
            elements.emailInput.addEventListener('input', () => validateEmail(elements));
        }
        if (elements.phoneInput) {
            elements.phoneInput.addEventListener('input', () => validatePhone(elements));
        }
        if (elements.passwordInput) {
            elements.passwordInput.addEventListener('input', () => validatePassword(elements));
        }
        if (elements.confirmPasswordInput) {
            elements.confirmPasswordInput.addEventListener('input', () => validateConfirmPassword(elements));
        }

        // ===== FORM SUBMISSION =====
        if (elements.signupForm) {
            elements.signupForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm(elements)) {
                    handleFormSubmission(elements);
                }
            });
        }

        // ===== KEYBOARD NAVIGATION =====
        document.addEventListener('keydown', function(e) {
            // Enter key to navigate through steps
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                if (currentStep < 3) {
                    const nextButton = document.getElementById(`nextToStep${currentStep + 1}`);
                    if (nextButton) nextButton.click();
                }
            }
            
            // Escape key to go back
            if (e.key === 'Escape' && currentStep > 1) {
                e.preventDefault();
                const prevButton = document.getElementById(`prevToStep${currentStep - 1}`);
                if (prevButton) prevButton.click();
            }
        });
    }

    function togglePasswordVisibility(input, button) {
        if (!input || !button) return;
        
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        
        const icon = button.querySelector('i');
        if (icon) {
            icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        }
        
        button.setAttribute('aria-label', 
            isPassword ? 'Hide password' : 'Show password'
        );
        button.setAttribute('aria-pressed', isPassword ? 'true' : 'false');
    }

    // ===== VALIDATION FUNCTIONS =====
    function validateStep1(elements) {
        return validateName(elements) && 
               validateEmail(elements) && 
               validatePhone(elements);
    }

    function validateStep2(elements) {
        // Step 2 fields are optional, so we don't validate them as required
        return true;
    }

    function validateStep3(elements) {
        return validatePassword(elements) && 
               validateConfirmPassword(elements);
    }

    function validateName(elements) {
        if (!elements.fullNameInput || !elements.nameError) return false;
        
        const name = elements.fullNameInput.value.trim();
        const nameRegex = /^[a-zA-Z\s]{3,50}$/;
        
        if (!name) {
            showError(elements.fullNameInput, elements.nameError, 'Full name is required');
            return false;
        } else if (!nameRegex.test(name)) {
            showError(elements.fullNameInput, elements.nameError, 
                'Name must be 3-50 characters and contain only letters and spaces');
            return false;
        } else {
            clearError(elements.fullNameInput, elements.nameError);
            return true;
        }
    }

    function validateEmail(elements) {
        if (!elements.emailInput || !elements.emailError) return false;
        
        const email = elements.emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showError(elements.emailInput, elements.emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(elements.emailInput, elements.emailError, 'Please enter a valid email address');
            return false;
        } else {
            clearError(elements.emailInput, elements.emailError);
            return true;
        }
    }

    function validatePhone(elements) {
        if (!elements.phoneInput || !elements.phoneError) return false;
        
        const phone = elements.phoneInput.value.trim();
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        
        if (!phone) {
            showError(elements.phoneInput, elements.phoneError, 'Phone number is required');
            return false;
        } else if (!phoneRegex.test(phone)) {
            showError(elements.phoneInput, elements.phoneError, 'Please enter a valid phone number');
            return false;
        } else {
            clearError(elements.phoneInput, elements.phoneError);
            return true;
        }
    }

    function validatePassword(elements) {
        if (!elements.passwordInput || !elements.passwordError) return false;
        
        const password = elements.passwordInput.value;
        let isValid = true;
        
        // Check requirements
        const requirements = [
            { element: elements.lengthReq, test: password.length >= 8, message: 'At least 8 characters' },
            { element: elements.numberReq, test: /\d/.test(password), message: 'Contains a number' },
            { element: elements.specialReq, test: /[!@#$%^&*(),.?":{}|<>]/.test(password), message: 'Contains a special character' }
        ];
        
        requirements.forEach(req => {
            if (req.element) {
                if (req.test) {
                    req.element.classList.add('met');
                    const icon = req.element.querySelector('i');
                    if (icon) {
                        icon.className = 'fas fa-check-circle';
                        icon.style.color = '#4cc9f0';
                    }
                } else {
                    req.element.classList.remove('met');
                    const icon = req.element.querySelector('i');
                    if (icon) {
                        icon.className = 'fas fa-circle';
                        icon.style.color = '';
                    }
                    isValid = false;
                }
            }
        });
        
        // Update password strength
        updatePasswordStrength(password, elements);
        
        if (!password) {
            showError(elements.passwordInput, elements.passwordError, 'Password is required');
            return false;
        } else if (!isValid) {
            showError(elements.passwordInput, elements.passwordError, 'Password does not meet all requirements');
            return false;
        } else {
            clearError(elements.passwordInput, elements.passwordError);
            return true;
        }
    }

    function validateConfirmPassword(elements) {
        if (!elements.confirmPasswordInput || !elements.confirmPasswordError) return false;
        
        const password = elements.passwordInput ? elements.passwordInput.value : '';
        const confirmPassword = elements.confirmPasswordInput.value;
        
        if (!confirmPassword) {
            showError(elements.confirmPasswordInput, elements.confirmPasswordError, 'Please confirm your password');
            return false;
        } else if (password !== confirmPassword) {
            showError(elements.confirmPasswordInput, elements.confirmPasswordError, 'Passwords do not match');
            return false;
        } else {
            clearError(elements.confirmPasswordInput, elements.confirmPasswordError);
            return true;
        }
    }

    function validateForm(elements) {
        return validateStep1(elements) && validateStep3(elements);
    }

    // ===== PASSWORD STRENGTH CALCULATION =====
    function updatePasswordStrength(password, elements) {
        if (!elements.strengthMeter || !elements.strengthText) return;
        
        let strength = 0;
        
        // Length checks
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        
        // Character variety checks
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        // Update UI
        elements.strengthMeter.className = 'strength-meter-fill';
        
        if (strength <= 2) {
            elements.strengthMeter.classList.add('strength-weak');
            elements.strengthText.textContent = 'Weak';
        } else if (strength <= 4) {
            elements.strengthMeter.classList.add('strength-medium');
            elements.strengthText.textContent = 'Medium';
        } else {
            elements.strengthMeter.classList.add('strength-strong');
            elements.strengthText.textContent = 'Strong';
        }
    }

    // ===== ERROR HANDLING =====
    function showError(input, errorElement, message) {
        if (!input || !errorElement) return;
        
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', errorElement.id);
        errorElement.textContent = message;
        errorElement.style.display = 'flex';
        input.classList.add('error');
        updateSignupButton(elements);
    }

    function clearError(input, errorElement) {
        if (!input || !errorElement) return;
        
        input.setAttribute('aria-invalid', 'false');
        input.removeAttribute('aria-describedby');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        input.classList.remove('error');
        updateSignupButton(elements);
    }

    function updateSignupButton(elements) {
        if (!elements.signupBtn) return;
        
        const hasErrors = document.querySelectorAll('.error-message[style*="display: flex"]').length > 0;
        const requiredFields = document.querySelectorAll('input[required]');
        const emptyFields = Array.from(requiredFields).filter(input => !input.value.trim());
        
        elements.signupBtn.disabled = hasErrors || emptyFields.length > 0;
    }

    // ===== FORM SUBMISSION HANDLER =====
    function handleFormSubmission(elements) {
        // Show loading state
        elements.signupBtn.classList.add('loading');
        elements.signupBtn.disabled = true;
        elements.signupBtn.setAttribute('aria-label', 'Creating account...');
        
        // Collect form data
        const formData = {
            fullName: elements.fullNameInput ? elements.fullNameInput.value : '',
            email: elements.emailInput ? elements.emailInput.value : '',
            phone: elements.phoneInput ? elements.phoneInput.value : '',
            address: elements.address ? elements.address.value : '',
            city: elements.city ? elements.city.value : '',
            zipcode: elements.zipcode ? elements.zipcode.value : '',
            password: elements.passwordInput ? elements.passwordInput.value : ''
        };
        
        console.log('Form data:', formData);
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            if (elements.successMessage) {
                elements.successMessage.style.display = 'block';
                elements.successMessage.setAttribute('aria-live', 'polite');
                elements.successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            // Simulate redirect
            setTimeout(() => {
                const transition = document.getElementById('pageTransition');
                if (transition) {
                    transition.classList.add('active');
                    transition.removeAttribute('hidden');
                    
                    setTimeout(() => {
                        // In a real application, you would redirect to the actual dashboard
                        console.log('Form submitted successfully! Redirecting to dashboard...');
                        // window.location.href = 'dashboard.html';
                        
                        // For demo purposes, show success message
                        showToast('Account Created!', 'Your account has been created successfully. Redirecting to login...', 'success');
                    }, 1500);
                }
            }, 2000);
        }, 1500);
    }

    // ===== TOAST NOTIFICATION =====
    function showToast(title, message, type = 'success') {
        // Create toast container if it doesn't exist
        let toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toastContainer';
            toastContainer.className = 'toast-container';
            document.body.appendChild(toastContainer);
        }
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}-circle toast-icon"></i>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        toastContainer.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 5000);
        
        // Close button
        const closeButton = toast.querySelector('.toast-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            });
        }
    }

    // ===== ELEMENT VALIDATION =====
    function validateFormElements(elements) {
        const requiredElements = [
            'signupForm', 'progressFill', 'step1', 'step2', 'step3',
            'step1Form', 'step2Form', 'step3Form', 'fullNameInput',
            'emailInput', 'phoneInput', 'passwordInput', 'confirmPasswordInput'
        ];
        
        return requiredElements.every(key => {
            if (!elements[key]) {
                console.warn(`Missing required element: ${key}`);
                return false;
            }
            return true;
        });
    }

    // Initialize form
    setupEventListeners();
    updateProgressBar();
    updateSignupButton(elements);
    goToStep(1); // Start with step 1
}

// ===== WATER DROPS ANIMATION =====
function initializeWaterDrops() {
    const waterDropsContainer = document.getElementById('waterDrops');
    if (!waterDropsContainer) return;

    let waterDropInterval;

    function createWaterDrop() {
        const waterDrop = document.createElement('div');
        waterDrop.classList.add('water-drop');
        
        // Random position and size
        const posX = Math.random() * window.innerWidth;
        const size = Math.random() * 15 + 5;
        const animationDuration = Math.random() * 2 + 2; // 2-4 seconds
        
        waterDrop.style.left = `${posX}px`;
        waterDrop.style.top = '-20px';
        waterDrop.style.width = `${size}px`;
        waterDrop.style.height = `${size}px`;
        waterDrop.style.animationDuration = `${animationDuration}s`;
        
        waterDropsContainer.appendChild(waterDrop);
        
        // Remove after animation completes
        setTimeout(() => {
            if (waterDrop.parentNode === waterDropsContainer) {
                waterDrop.remove();
            }
        }, animationDuration * 1000);
    }
    
    // Create water drops periodically
    waterDropInterval = setInterval(createWaterDrop, 300);
    
    // Initial water drops
    for (let i = 0; i < 5; i++) {
        setTimeout(createWaterDrop, i * 300);
    }
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (waterDropInterval) {
            clearInterval(waterDropInterval);
        }
    });
    
    // Pause animation when page is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            clearInterval(waterDropInterval);
        } else {
            waterDropInterval = setInterval(createWaterDrop, 300);
        }
    });
}

// ===== PERFORMANCE OPTIMIZATIONS =====
// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized resize handler
const optimizedResizeHandler = debounce(() => {
    // Handle any resize-specific logic
}, 250);

window.addEventListener('resize', optimizedResizeHandler);

// ===== ERROR BOUNDARY =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
});

console.log('Signup form functionality initialized successfully!');