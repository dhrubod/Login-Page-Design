// Neumorphism Auth Form JavaScript
class NeumorphismLoginForm {
    constructor() {
        this.mode = 'login';
        this.form = document.getElementById('loginForm');
        this.card = document.querySelector('.login-card');
        this.formTitle = document.getElementById('formTitle');
        this.formSubtitle = document.getElementById('formSubtitle');
        this.modeSwitchText = document.getElementById('modeSwitchText');
        this.modeSwitchLink = document.getElementById('modeSwitchLink');
        this.rememberLabel = document.getElementById('rememberLabel');
        this.rememberText = document.getElementById('rememberText');
        this.forgotLink = document.getElementById('forgotLink');
        this.submitText = document.getElementById('submitText');
        this.submitButton = this.form.querySelector('.login-btn');
        this.successMessage = document.getElementById('successMessage');
        this.socialButtons = document.querySelectorAll('.neu-social');
        this.tabButtons = document.querySelectorAll('.auth-tab');
        this.signupFields = document.querySelectorAll('[data-mode="signup"]');
        this.formOptions = document.querySelector('.form-options');

        this.emailInput = document.getElementById('email');
        this.passwordInput = document.getElementById('password');
        this.fullNameInput = document.getElementById('fullName');
        this.confirmPasswordInput = document.getElementById('confirmPassword');

        this.passwordToggle = document.getElementById('passwordToggle');
        this.confirmPasswordToggle = document.getElementById('confirmPasswordToggle');

        this.inputs = [
            this.fullNameInput,
            this.emailInput,
            this.passwordInput,
            this.confirmPasswordInput
        ].filter(Boolean);

        this.init();
    }

    init() {
        this.bindEvents();
        this.setupPasswordToggle(this.passwordInput, this.passwordToggle);
        this.setupPasswordToggle(this.confirmPasswordInput, this.confirmPasswordToggle);
        this.setupSocialButtons();
        this.setupNeumorphicEffects();
        this.updateModeUI();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        this.tabButtons.forEach((button) => {
            button.addEventListener('click', () => this.switchMode(button.dataset.mode));
        });

        this.modeSwitchLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchMode(this.mode === 'login' ? 'signup' : 'login');
        });

        this.forgotLink.addEventListener('click', (e) => {
            if (this.mode === 'signup') {
                e.preventDefault();
            }
        });

        this.emailInput.addEventListener('blur', () => this.validateEmail());
        this.passwordInput.addEventListener('blur', () => this.validatePassword());
        this.fullNameInput.addEventListener('blur', () => {
            if (this.mode === 'signup') {
                this.validateFullName();
            }
        });
        this.confirmPasswordInput.addEventListener('blur', () => {
            if (this.mode === 'signup') {
                this.validateConfirmPassword();
            }
        });

        this.emailInput.addEventListener('input', () => this.clearError('email'));
        this.passwordInput.addEventListener('input', () => {
            this.clearError('password');
            if (this.mode === 'signup' && this.confirmPasswordInput.value) {
                this.validateConfirmPassword();
            }
        });
        this.fullNameInput.addEventListener('input', () => this.clearError('fullName'));
        this.confirmPasswordInput.addEventListener('input', () => this.clearError('confirmPassword'));

        this.inputs.forEach((input) => {
            input.addEventListener('focus', (e) => this.addSoftPress(e));
            input.addEventListener('blur', (e) => this.removeSoftPress(e));
        });
    }

    setupPasswordToggle(input, toggle) {
        if (!input || !toggle) {
            return;
        }

        toggle.addEventListener('click', () => {
            const type = input.type === 'password' ? 'text' : 'password';
            input.type = type;
            toggle.classList.toggle('show-password', type === 'text');
            this.animateSoftPress(toggle);
        });
    }

    setupSocialButtons() {
        this.socialButtons.forEach((button) => {
            button.addEventListener('click', () => {
                this.animateSoftPress(button);

                const svgPath = button.querySelector('svg path').getAttribute('d');
                let provider = 'Social';
                if (svgPath.includes('22.56')) {
                    provider = 'Google';
                } else if (svgPath.includes('github')) {
                    provider = 'GitHub';
                } else if (svgPath.includes('23.953')) {
                    provider = 'Twitter';
                }

                this.handleSocialLogin(provider, button);
            });
        });
    }

    setupNeumorphicEffects() {
        const neuElements = document.querySelectorAll('.neu-icon, .neu-checkbox, .neu-social, .auth-tab');
        neuElements.forEach((element) => {
            element.addEventListener('mouseenter', () => {
                if (!element.classList.contains('active')) {
                    element.style.transform = 'scale(1.05)';
                }
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = 'scale(1)';
            });
        });

        document.addEventListener('mousemove', (e) => {
            this.updateAmbientLight(e);
        });
    }

    updateAmbientLight(e) {
        const rect = this.card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const angleX = (x - centerX) / centerX;
        const angleY = (y - centerY) / centerY;

        const shadowX = angleX * 30;
        const shadowY = angleY * 30;

        this.card.style.boxShadow = `
            ${shadowX}px ${shadowY}px 60px #bec3cf,
            ${-shadowX}px ${-shadowY}px 60px #ffffff
        `;
    }

    switchMode(mode) {
        if (mode === this.mode) {
            return;
        }

        this.mode = mode;
        this.resetFormState();
        this.updateModeUI();
    }

    updateModeUI() {
        const isSignup = this.mode === 'signup';

        this.tabButtons.forEach((button) => {
            const isActive = button.dataset.mode === this.mode;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-selected', String(isActive));
        });

        this.signupFields.forEach((field) => {
            field.classList.toggle('is-hidden', !isSignup);
        });

        this.formTitle.textContent = isSignup ? 'Create account' : 'Welcome back';
        this.formSubtitle.textContent = isSignup
            ? 'Set up your profile and get started'
            : 'Please sign in to continue';
        this.submitText.textContent = isSignup ? 'Create Account' : 'Sign In';
        this.rememberText.textContent = isSignup ? 'Accept terms' : 'Remember me';
        this.forgotLink.style.display = isSignup ? 'none' : 'inline-block';
        this.formOptions.classList.toggle('signup-mode', isSignup);
        this.modeSwitchText.innerHTML = isSignup
            ? 'Already have an account? <a href="#" id="modeSwitchLink">Sign in</a>'
            : 'Don\'t have an account? <a href="#" id="modeSwitchLink">Sign up</a>';

        this.modeSwitchLink = document.getElementById('modeSwitchLink');
        this.modeSwitchLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchMode(isSignup ? 'login' : 'signup');
        });

        this.passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
        this.form.setAttribute('data-mode', this.mode);
    }

    resetFormState() {
        this.form.reset();
        ['fullName', 'email', 'password', 'confirmPassword'].forEach((field) => this.clearError(field));
        this.successMessage.classList.remove('show');
        this.form.style.display = '';
        this.form.style.transform = 'scale(1)';
        this.form.style.opacity = '1';
        document.querySelector('.social-login').style.display = 'flex';
        document.querySelector('.signup-link').style.display = 'block';
        [this.passwordToggle, this.confirmPasswordToggle].forEach((toggle) => {
            if (toggle) {
                toggle.classList.remove('show-password');
            }
        });
        this.passwordInput.type = 'password';
        this.confirmPasswordInput.type = 'password';
    }

    addSoftPress(e) {
        const inputGroup = e.target.closest('.neu-input');
        if (inputGroup) {
            inputGroup.style.transform = 'scale(0.98)';
        }
    }

    removeSoftPress(e) {
        const inputGroup = e.target.closest('.neu-input');
        if (inputGroup) {
            inputGroup.style.transform = 'scale(1)';
        }
    }

    animateSoftPress(element) {
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 150);
    }

    validateFullName() {
        const fullName = this.fullNameInput.value.trim();

        if (!fullName) {
            this.showError('fullName', 'Full name is required');
            return false;
        }

        if (fullName.length < 3) {
            this.showError('fullName', 'Please enter your full name');
            return false;
        }

        this.clearError('fullName');
        return true;
    }

    validateEmail() {
        const email = this.emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            this.showError('email', 'Email is required');
            return false;
        }

        if (!emailRegex.test(email)) {
            this.showError('email', 'Please enter a valid email');
            return false;
        }

        this.clearError('email');
        return true;
    }

    validatePassword() {
        const password = this.passwordInput.value;

        if (!password) {
            this.showError('password', 'Password is required');
            return false;
        }

        if (password.length < 6) {
            this.showError('password', 'Password must be at least 6 characters');
            return false;
        }

        this.clearError('password');
        return true;
    }

    validateConfirmPassword() {
        const confirmPassword = this.confirmPasswordInput.value;

        if (!confirmPassword) {
            this.showError('confirmPassword', 'Please confirm your password');
            return false;
        }

        if (confirmPassword !== this.passwordInput.value) {
            this.showError('confirmPassword', 'Passwords do not match');
            return false;
        }

        this.clearError('confirmPassword');
        return true;
    }

    showError(field, message) {
        const input = document.getElementById(field);
        if (!input) {
            return;
        }

        const formGroup = input.closest('.form-group');
        const errorElement = document.getElementById(`${field}Error`);

        formGroup.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');

        input.style.animation = 'gentleShake 0.5s ease-in-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }

    clearError(field) {
        const input = document.getElementById(field);
        const errorElement = document.getElementById(`${field}Error`);
        if (!input || !errorElement) {
            return;
        }

        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
        errorElement.classList.remove('show');
        setTimeout(() => {
            if (!errorElement.classList.contains('show')) {
                errorElement.textContent = '';
            }
        }, 300);
    }

    async handleSubmit(e) {
        e.preventDefault();

        const validations = [
            this.validateEmail(),
            this.validatePassword()
        ];

        if (this.mode === 'signup') {
            validations.unshift(this.validateFullName());
            validations.push(this.validateConfirmPassword());
        }

        if (validations.some((isValid) => !isValid)) {
            this.animateSoftPress(this.submitButton);
            return;
        }

        this.setLoading(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 1800));
            this.showNeumorphicSuccess();
        } catch (error) {
            this.showError('password', `${this.mode === 'signup' ? 'Sign up' : 'Login'} failed. Please try again.`);
        } finally {
            this.setLoading(false);
        }
    }

    async handleSocialLogin(provider, button) {
        console.log(`Initiating ${provider} ${this.mode}...`);

        button.style.pointerEvents = 'none';
        button.style.opacity = '0.7';

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log(`Redirecting to ${provider} authentication...`);
        } catch (error) {
            console.error(`${provider} authentication failed: ${error.message}`);
        } finally {
            button.style.pointerEvents = 'auto';
            button.style.opacity = '1';
        }
    }

    setLoading(loading) {
        this.submitButton.classList.toggle('loading', loading);
        this.submitButton.disabled = loading;

        this.socialButtons.forEach((button) => {
            button.style.pointerEvents = loading ? 'none' : 'auto';
            button.style.opacity = loading ? '0.6' : '1';
        });
    }

    showNeumorphicSuccess() {
        const successTitle = this.successMessage.querySelector('h3');
        const successCopy = this.successMessage.querySelector('p');

        successTitle.textContent = this.mode === 'signup' ? 'Account created!' : 'Success!';
        successCopy.textContent = this.mode === 'signup'
            ? 'Your profile is ready. Taking you to your workspace...'
            : 'Redirecting to your dashboard...';

        this.form.style.transform = 'scale(0.95)';
        this.form.style.opacity = '0';

        setTimeout(() => {
            this.form.style.display = 'none';
            document.querySelector('.social-login').style.display = 'none';
            document.querySelector('.signup-link').style.display = 'none';
            this.successMessage.classList.add('show');

            const successIcon = this.successMessage.querySelector('.neu-icon');
            successIcon.style.animation = 'successPulse 0.6s ease-out';
        }, 300);

        setTimeout(() => {
            console.log(this.mode === 'signup' ? 'Redirecting to onboarding...' : 'Redirecting to dashboard...');
        }, 2500);
    }
}

if (!document.querySelector('#neu-keyframes')) {
    const style = document.createElement('style');
    style.id = 'neu-keyframes';
    style.textContent = `
        @keyframes gentleShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-3px); }
            75% { transform: translateX(3px); }
        }

        @keyframes successPulse {
            0% { transform: scale(0.8); opacity: 0; }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', () => {
    new NeumorphismLoginForm();
});
