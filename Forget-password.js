document.addEventListener('DOMContentLoaded', function() {
            // Set current year
            document.getElementById('currentYear').textContent = new Date().getFullYear();
            
            // Hide page loader
            const pageLoader = document.getElementById('pageLoader');
            setTimeout(() => {
                pageLoader.classList.add('hidden');
            }, 1000);
            
            // Initialize particles.js
            if (typeof particlesJS !== 'undefined') {
                particlesJS('particles-js', {
                    particles: {
                        number: { value: 80, density: { enable: true, value_area: 800 } },
                        color: { value: "#ffffff" },
                        shape: { type: "circle" },
                        opacity: { value: 0.5, random: true },
                        size: { value: 3, random: true },
                        line_linked: {
                            enable: true,
                            distance: 150,
                            color: "#ffffff",
                            opacity: 0.4,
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
                            onhover: { enable: true, mode: "grab" },
                            onclick: { enable: true, mode: "push" },
                            resize: true
                        }
                    },
                    retina_detect: true
                });
            }
            
            // Theme toggle functionality
            const themeToggle = document.getElementById('themeToggle');
            const themeIcon = themeToggle.querySelector('i');
            
            themeToggle.addEventListener('click', function() {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                
                document.documentElement.setAttribute('data-theme', newTheme);
                
                // Update icon
                if (newTheme === 'dark') {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                } else {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
                
                // Save preference to localStorage
                localStorage.setItem('theme', newTheme);
            });
            
            // Check for saved theme preference
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                document.documentElement.setAttribute('data-theme', savedTheme);
                if (savedTheme === 'dark') {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            }
            
            // Create water drop animation
            function createWaterDrop() {
                const waterDrop = document.createElement('div');
                waterDrop.classList.add('water-drop');
                
                // Random position
                const posX = Math.random() * window.innerWidth;
                waterDrop.style.left = `${posX}px`;
                waterDrop.style.top = '-20px';
                
                // Random size
                const size = Math.random() * 15 + 5;
                waterDrop.style.width = `${size}px`;
                waterDrop.style.height = `${size}px`;
                
                document.getElementById('waterDrops').appendChild(waterDrop);
                
                // Remove after animation completes
                setTimeout(() => {
                    waterDrop.remove();
                }, 4000);
            }
            
            // Create water drops periodically
            setInterval(createWaterDrop, 300);
            
            // Initial water drops
            for (let i = 0; i < 5; i++) {
                setTimeout(createWaterDrop, i * 300);
            }
            
            // Form validation and submission
            const resetForm = document.getElementById('resetForm');
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const resetBtn = document.getElementById('resetBtn');
            const successMessage = document.getElementById('successMessage');
            const userEmail = document.getElementById('userEmail');
            const resendLink = document.getElementById('resendLink');
            const countdownElement = document.getElementById('countdown');
            
            // Email validation
            function validateEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(email);
            }
            
            // Update progress indicator
            function updateProgress(step) {
                const steps = document.querySelectorAll('.progress-step');
                steps.forEach((stepElement, index) => {
                    if (index + 1 < step) {
                        stepElement.classList.add('completed');
                        stepElement.classList.remove('active');
                    } else if (index + 1 === step) {
                        stepElement.classList.add('active');
                        stepElement.classList.remove('completed');
                    } else {
                        stepElement.classList.remove('active', 'completed');
                    }
                });
            }
            
            // Show toast notification
            function showToast(type, title, message) {
                const toastContainer = document.getElementById('toastContainer');
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                
                const icons = {
                    success: 'fa-check-circle',
                    error: 'fa-exclamation-circle',
                    warning: 'fa-exclamation-triangle'
                };
                
                toast.innerHTML = `
                    <i class="fas ${icons[type]} toast-icon"></i>
                    <div class="toast-content">
                        <div class="toast-title">${title}</div>
                        <div class="toast-message">${message}</div>
                    </div>
                    <button class="toast-close">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                toastContainer.appendChild(toast);
                
                // Show toast
                setTimeout(() => {
                    toast.classList.add('show');
                }, 100);
                
                // Auto remove after 5 seconds
                setTimeout(() => {
                    hideToast(toast);
                }, 5000);
                
                // Close button
                const closeBtn = toast.querySelector('.toast-close');
                closeBtn.addEventListener('click', () => {
                    hideToast(toast);
                });
            }
            
            function hideToast(toast) {
                toast.classList.remove('show');
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }
            
            // Real-time email validation
            emailInput.addEventListener('input', function() {
                const email = this.value.trim();
                
                if (email === '') {
                    this.classList.remove('valid', 'error');
                    emailError.style.display = 'none';
                } else if (validateEmail(email)) {
                    this.classList.add('valid');
                    this.classList.remove('error');
                    emailError.style.display = 'none';
                } else {
                    this.classList.add('error');
                    this.classList.remove('valid');
                    emailError.textContent = 'Please enter a valid email address';
                    emailError.style.display = 'block';
                }
            });
            
            // Form submission
            resetForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = emailInput.value.trim();
                
                // Validate email
                if (!validateEmail(email)) {
                    emailInput.classList.add('error');
                    emailError.textContent = 'Please enter a valid email address';
                    emailError.style.display = 'block';
                    emailInput.focus();
                    return;
                }
                
                // Show loading state
                resetBtn.classList.add('loading');
                
                // Simulate API call
                setTimeout(() => {
                    // Hide form and show success message
                    resetForm.style.display = 'none';
                    userEmail.textContent = email;
                    successMessage.style.display = 'block';
                    
                    // Update progress indicator
                    updateProgress(2);
                    
                    // Show success toast
                    showToast('success', 'Email Sent', 'Check your inbox for password reset instructions');
                    
                    // Start countdown for resend
                    let countdown = 60;
                    countdownElement.textContent = countdown;
                    
                    const countdownInterval = setInterval(() => {
                        countdown--;
                        countdownElement.textContent = countdown;
                        
                        if (countdown <= 0) {
                            clearInterval(countdownInterval);
                            resendLink.style.pointerEvents = 'auto';
                            resendLink.style.opacity = '1';
                        }
                    }, 1000);
                    
                    // Disable resend link initially
                    resendLink.style.pointerEvents = 'none';
                    resendLink.style.opacity = '0.5';
                    
                    // Reset button state
                    resetBtn.classList.remove('loading');
                }, 2000);
            });
            
            // Resend link functionality
            resendLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Show loading state
                resetBtn.classList.add('loading');
                
                // Simulate API call
                setTimeout(() => {
                    // Show success toast
                    showToast('success', 'Email Resent', 'A new password reset link has been sent to your email');
                    
                    // Reset countdown
                    let countdown = 60;
                    countdownElement.textContent = countdown;
                    
                    const countdownInterval = setInterval(() => {
                        countdown--;
                        countdownElement.textContent = countdown;
                        
                        if (countdown <= 0) {
                            clearInterval(countdownInterval);
                            resendLink.style.pointerEvents = 'auto';
                            resendLink.style.opacity = '1';
                        }
                    }, 1000);
                    
                    // Disable resend link
                    resendLink.style.pointerEvents = 'none';
                    resendLink.style.opacity = '0.5';
                    
                    // Reset button state
                    resetBtn.classList.remove('loading');
                }, 1500);
            });
            
            // Initialize progress indicator
            updateProgress(1);
        });