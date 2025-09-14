// Authentication JavaScript
// Handles login, registration, and form validation

// Local User Data Storage Manager
class UserDataManager {
    constructor() {
        this.storageKey = 'campuscare-users';
        this.currentUserKey = 'campuscare-current-user';
        this.initializeDefaultUsers();
    }

    // Initialize with some default users for testing
    initializeDefaultUsers() {
        const existingUsers = this.getUsers();
        if (existingUsers.length === 0) {
            const defaultUsers = [
                {
                    id: 1,
                    fullName: 'John Doe',
                    email: 'john.doe@campus.edu',
                    password: 'Password123!',
                    department: 'it',
                    role: 'staff',
                    createdAt: new Date().toISOString(),
                    isActive: true
                },
                {
                    id: 2,
                    fullName: 'Jane Smith',
                    email: 'jane.smith@campus.edu',
                    password: 'Password123!',
                    department: 'academic',
                    role: 'student',
                    createdAt: new Date().toISOString(),
                    isActive: true
                },
                {
                    id: 3,
                    fullName: 'Admin User',
                    email: 'admin@campus.edu',
                    password: 'Admin123!',
                    department: 'it',
                    role: 'staff',
                    createdAt: new Date().toISOString(),
                    isActive: true
                }
            ];
            this.saveUsers(defaultUsers);
        }
    }

    // Get all users from localStorage
    getUsers() {
        try {
            const users = localStorage.getItem(this.storageKey);
            return users ? JSON.parse(users) : [];
        } catch (error) {
            console.error('Error loading users:', error);
            return [];
        }
    }

    // Save users to localStorage
    saveUsers(users) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(users));
            return true;
        } catch (error) {
            console.error('Error saving users:', error);
            return false;
        }
    }

    // Add a new user
    addUser(userData) {
        const users = this.getUsers();
        const newUser = {
            id: this.generateUserId(),
            ...userData,
            createdAt: new Date().toISOString(),
            isActive: true
        };
        
        // Check if email already exists
        if (this.getUserByEmail(userData.email)) {
            throw new Error('User with this email already exists');
        }
        
        users.push(newUser);
        if (this.saveUsers(users)) {
            return newUser;
        } else {
            throw new Error('Failed to save user data');
        }
    }

    // Get user by email
    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(user => user.email.toLowerCase() === email.toLowerCase());
    }

    // Get user by ID
    getUserById(id) {
        const users = this.getUsers();
        return users.find(user => user.id === id);
    }

    // Authenticate user
    authenticateUser(email, password) {
        const user = this.getUserByEmail(email);
        console.log('Attempting to authenticate:', { email, password: '***' });
        console.log('Found user:', user);
        
        if (user && user.password === password && user.isActive) {
            console.log('Authentication successful');
            return user;
        }
        console.log('Authentication failed');
        return null;
    }

    // Set current user session
    setCurrentUser(user) {
        try {
            localStorage.setItem(this.currentUserKey, JSON.stringify({
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                department: user.department,
                role: user.role,
                loginTime: new Date().toISOString()
            }));
            return true;
        } catch (error) {
            console.error('Error setting current user:', error);
            return false;
        }
    }

    // Get current user session
    getCurrentUser() {
        try {
            const user = localStorage.getItem(this.currentUserKey);
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    }

    // Clear current user session (logout)
    clearCurrentUser() {
        try {
            localStorage.removeItem(this.currentUserKey);
            return true;
        } catch (error) {
            console.error('Error clearing current user:', error);
            return false;
        }
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    }

    // Generate unique user ID
    generateUserId() {
        const users = this.getUsers();
        const maxId = users.length > 0 ? Math.max(...users.map(user => user.id)) : 0;
        return maxId + 1;
    }

    // Update user data
    updateUser(userId, updateData) {
        const users = this.getUsers();
        const userIndex = users.findIndex(user => user.id === userId);
        
        if (userIndex === -1) {
            throw new Error('User not found');
        }
        
        users[userIndex] = { ...users[userIndex], ...updateData };
        return this.saveUsers(users);
    }

    // Delete user
    deleteUser(userId) {
        const users = this.getUsers();
        const filteredUsers = users.filter(user => user.id !== userId);
        return this.saveUsers(filteredUsers);
    }

    // Get users by department
    getUsersByDepartment(department) {
        const users = this.getUsers();
        return users.filter(user => user.department === department);
    }

    // Get users by role
    getUsersByRole(role) {
        const users = this.getUsers();
        return users.filter(user => user.role === role);
    }

    // Get user statistics
    getUserStats() {
        const users = this.getUsers();
        const activeUsers = users.filter(user => user.isActive);
        
        return {
            totalUsers: users.length,
            activeUsers: activeUsers.length,
            inactiveUsers: users.length - activeUsers.length,
            usersByRole: {
                student: users.filter(user => user.role === 'student').length,
                staff: users.filter(user => user.role === 'staff').length
            },
            usersByDepartment: users.reduce((acc, user) => {
                acc[user.department] = (acc[user.department] || 0) + 1;
                return acc;
            }, {})
        };
    }

    // Reset all user data
    resetUserData() {
        try {
            // Clear all user-related data
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.currentUserKey);
            
            // Reinitialize with default users
            this.initializeDefaultUsers();
            
            console.log('User data reset successfully');
            return true;
        } catch (error) {
            console.error('Error resetting user data:', error);
            return false;
        }
    }

    // Clear all data and logout
    clearAllData() {
        try {
            localStorage.clear();
            console.log('All data cleared');
            return true;
        } catch (error) {
            console.error('Error clearing all data:', error);
            return false;
        }
    }
}

// Create global user data manager instance
const userDataManager = new UserDataManager();

// Theme Manager for Auth Pages
class AuthThemeManager {
    constructor() {
        this.theme = this.getStoredTheme() || this.getSystemTheme();
        this.init();
    }

    init() {
        this.applyTheme();
        this.updateThemeIcon();
        this.setupEventListeners();
    }

    getStoredTheme() {
        return localStorage.getItem('campuscare-theme');
    }

    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    applyTheme() {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(this.theme);
        localStorage.setItem('campuscare-theme', this.theme);
    }

    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.setAttribute('data-lucide', this.theme === 'dark' ? 'sun' : 'moon');
            lucide.createIcons();
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.updateThemeIcon();
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
}

// Form Validation Manager
class FormValidationManager {
    constructor() {
        this.rules = {
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address'
            },
            password: {
                required: true,
                minLength: 8,
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character'
            },
            fullName: {
                required: true,
                minLength: 2,
                pattern: /^[a-zA-Z\s]+$/,
                message: 'Please enter a valid full name'
            },
            department: {
                required: true,
                message: 'Please select a department'
            },
            role: {
                required: true,
                message: 'Please select a role'
            }
        };
    }

    validateField(fieldName, value) {
        const rule = this.rules[fieldName];
        if (!rule) return { valid: true };

        // Required check
        if (rule.required && (!value || value.trim() === '')) {
            return { valid: false, message: `${fieldName} is required` };
        }

        // Skip other validations if not required and empty
        if (!rule.required && (!value || value.trim() === '')) {
            return { valid: true };
        }

        // Pattern check
        if (rule.pattern && !rule.pattern.test(value)) {
            return { valid: false, message: rule.message };
        }

        // Min length check
        if (rule.minLength && value.length < rule.minLength) {
            return { valid: false, message: `${fieldName} must be at least ${rule.minLength} characters` };
        }

        return { valid: true };
    }

    validateForm(formData) {
        const errors = {};
        let isValid = true;

        for (const [fieldName, value] of Object.entries(formData)) {
            const validation = this.validateField(fieldName, value);
            if (!validation.valid) {
                errors[fieldName] = validation.message;
                isValid = false;
            }
        }

        return { isValid, errors };
    }
}

// Password Strength Checker
class PasswordStrengthChecker {
    constructor() {
        this.levels = {
            weak: { min: 0, max: 2, color: 'destructive', text: 'Weak' },
            fair: { min: 3, max: 4, color: 'warning', text: 'Fair' },
            good: { min: 5, max: 6, color: 'accent', text: 'Good' },
            strong: { min: 7, max: 8, color: 'success', text: 'Strong' }
        };
    }

    checkStrength(password) {
        let score = 0;
        const checks = {
            length: password.length >= 8,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            numbers: /\d/.test(password),
            symbols: /[@$!%*?&]/.test(password),
            noCommon: !this.isCommonPassword(password),
            noRepeats: !/(.)\1{2,}/.test(password),
            noSequential: !this.hasSequentialChars(password)
        };

        score = Object.values(checks).filter(Boolean).length;

        for (const [level, config] of Object.entries(this.levels)) {
            if (score >= config.min && score <= config.max) {
                return { level, score, color: config.color, text: config.text };
            }
        }

        return { level: 'weak', score, color: 'destructive', text: 'Weak' };
    }

    isCommonPassword(password) {
        const commonPasswords = [
            'password', '123456', '123456789', 'qwerty', 'abc123',
            'password123', 'admin', 'letmein', 'welcome', 'monkey'
        ];
        return commonPasswords.includes(password.toLowerCase());
    }

    hasSequentialChars(password) {
        const sequences = ['123', 'abc', 'qwe', 'asd', 'zxc'];
        return sequences.some(seq => password.toLowerCase().includes(seq));
    }

    updateStrengthDisplay(password) {
        const strengthFill = document.getElementById('strength-fill');
        const strengthText = document.getElementById('strength-text');

        if (!strengthFill || !strengthText) return;

        const result = this.checkStrength(password);
        
        // Reset classes
        strengthFill.className = 'strength-fill';
        strengthText.className = 'strength-text';

        // Apply new classes
        strengthFill.classList.add(result.level);
        strengthText.textContent = result.text;
        strengthText.classList.add(`text-${result.color}`);
    }
}

// Password Match Checker
class PasswordMatchChecker {
    constructor() {
        this.passwordField = null;
        this.confirmField = null;
    }

    init(passwordFieldId, confirmFieldId) {
        this.passwordField = document.getElementById(passwordFieldId);
        this.confirmField = document.getElementById(confirmFieldId);

        if (this.passwordField && this.confirmField) {
            this.passwordField.addEventListener('input', () => this.checkMatch());
            this.confirmField.addEventListener('input', () => this.checkMatch());
        }
    }

    checkMatch() {
        const password = this.passwordField.value;
        const confirm = this.confirmField.value;
        const matchContainer = document.getElementById('password-match');
        
        if (!matchContainer) return;

        const checkIcon = matchContainer.querySelector('.text-success');
        const xIcon = matchContainer.querySelector('.text-destructive');
        const matchText = matchContainer.querySelector('.match-text');

        if (confirm === '') {
            checkIcon?.classList.add('hidden');
            xIcon?.classList.add('hidden');
            matchText.textContent = 'Passwords must match';
            return;
        }

        if (password === confirm) {
            checkIcon?.classList.remove('hidden');
            xIcon?.classList.add('hidden');
            matchText.textContent = 'Passwords match';
            matchText.classList.remove('text-destructive');
            matchText.classList.add('text-success');
        } else {
            checkIcon?.classList.add('hidden');
            xIcon?.classList.remove('hidden');
            matchText.textContent = 'Passwords do not match';
            matchText.classList.remove('text-success');
            matchText.classList.add('text-destructive');
        }
    }
}

// Authentication Manager
class AuthenticationManager {
    constructor() {
        this.validationManager = new FormValidationManager();
        this.passwordStrengthChecker = new PasswordStrengthChecker();
        this.passwordMatchChecker = new PasswordMatchChecker();
        this.init();
    }

    init() {
        this.setupFormHandlers();
        this.setupPasswordStrength();
        this.setupPasswordMatch();
        this.setupSocialLogin();
    }

    setupFormHandlers() {
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }
    }

    setupPasswordStrength() {
        const passwordField = document.getElementById('password');
        if (passwordField) {
            passwordField.addEventListener('input', (e) => {
                this.passwordStrengthChecker.updateStrengthDisplay(e.target.value);
            });
        }
    }

    setupPasswordMatch() {
        this.passwordMatchChecker.init('password', 'confirmPassword');
    }

    setupSocialLogin() {
        // Social login handlers would be implemented here
        // For now, they show demo messages
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Validate form
        const validation = this.validationManager.validateForm(data);
        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        // Show loading state
        this.setSubmitButtonLoading(e.target, true);

        try {
            // Simulate API call delay
            await this.simulateApiCall(1000);
            
            // Authenticate user with local data
            const user = userDataManager.authenticateUser(data.email, data.password);
            
            if (user) {
                // Set current user session
                userDataManager.setCurrentUser(user);
                
                // Show success message
                await Swal.fire({
                    title: 'Login Successful!',
                    text: `Welcome back, ${user.fullName}!`,
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false
                });

                // Redirect to dashboard
                window.location.href = 'index.html';
            } else {
                throw new Error('Invalid credentials');
            }
            
        } catch (error) {
            await Swal.fire({
                title: 'Login Failed',
                text: 'Invalid email or password. Please try again.',
                icon: 'error',
                confirmButtonText: 'OK'
            });
        } finally {
            this.setSubmitButtonLoading(e.target, false);
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Check password match
        if (data.password !== data.confirmPassword) {
            await Swal.fire({
                title: 'Password Mismatch',
                text: 'Passwords do not match. Please check and try again.',
                icon: 'error',
                confirmButtonText: 'OK'
            });
            return;
        }

        // Check terms acceptance
        if (!data.terms) {
            await Swal.fire({
                title: 'Terms Required',
                text: 'Please accept the Terms of Service and Privacy Policy to continue.',
                icon: 'warning',
                confirmButtonText: 'OK'
            });
            return;
        }

        // Validate form
        const validation = this.validationManager.validateForm(data);
        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        // Show loading state
        this.setSubmitButtonLoading(e.target, true);

        try {
            // Simulate API call delay
            await this.simulateApiCall(1500);
            
            // Prepare user data for registration
            const userData = {
                fullName: data.fullName,
                email: data.email,
                password: data.password,
                department: data.department,
                role: data.role
            };
            
            // Add user to local storage
            const newUser = userDataManager.addUser(userData);
            
            // Show success message
            await Swal.fire({
                title: 'Account Created!',
                text: `Welcome to CampusCare, ${newUser.fullName}! Your account has been created successfully.`,
                icon: 'success',
                timer: 3000,
                showConfirmButton: false
            });

            // Redirect to login
            window.location.href = 'login.html';
            
        } catch (error) {
            let errorMessage = 'There was an error creating your account. Please try again.';
            
            if (error.message === 'User with this email already exists') {
                errorMessage = 'An account with this email already exists. Please use a different email or try logging in.';
            }
            
            await Swal.fire({
                title: 'Registration Failed',
                text: errorMessage,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        } finally {
            this.setSubmitButtonLoading(e.target, false);
        }
    }

    showValidationErrors(errors) {
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        document.querySelectorAll('.form-input, .form-select').forEach(el => {
            el.classList.remove('error', 'success');
        });

        // Show new errors
        Object.entries(errors).forEach(([field, message]) => {
            const fieldElement = document.getElementById(field);
            if (fieldElement) {
                fieldElement.classList.add('error');
                
                const errorDiv = document.createElement('div');
                errorDiv.className = 'error-message';
                errorDiv.innerHTML = `<i data-lucide="alert-circle" class="h-3 w-3"></i>${message}`;
                
                fieldElement.parentNode.appendChild(errorDiv);
            }
        });

        lucide.createIcons();
    }

    setSubmitButtonLoading(form, loading) {
        const submitBtn = form.querySelector('.auth-submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        if (loading) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
        } else {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }

    async simulateApiCall(duration) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demo
                if (Math.random() > 0.1) { // 90% success rate
                    resolve();
                } else {
                    reject(new Error('Simulated API error'));
                }
            }, duration);
        });
    }
}


// Password Toggle Function
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggle = field.parentNode.querySelector('.password-toggle');
    const icon = toggle.querySelector('i');

    if (field.type === 'password') {
        field.type = 'text';
        icon.setAttribute('data-lucide', 'eye-off');
    } else {
        field.type = 'password';
        icon.setAttribute('data-lucide', 'eye');
    }

    lucide.createIcons();
}

// Logout Function
function logout() {
    userDataManager.clearCurrentUser();
    window.location.href = 'login.html';
}

// Check if user is logged in and redirect if not
function checkAuth() {
    if (!userDataManager.isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

// Get current user info
function getCurrentUser() {
    return userDataManager.getCurrentUser();
}

// Reset user data function
function resetUserData() {
    if (confirm('This will reset all user data and clear any existing accounts. Are you sure?')) {
        userDataManager.resetUserData();
        alert('User data has been reset. You can now use the default demo accounts.');
    }
}

// Clear all data function
function clearAllData() {
    if (confirm('This will clear ALL data including user accounts and settings. Are you sure?')) {
        userDataManager.clearAllData();
        alert('All data has been cleared. Please refresh the page.');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    new AuthThemeManager();
    
    // Initialize authentication manager
    new AuthenticationManager();
    
    // Initialize AOS animations
    if (window.AOS) {
        AOS.init({
            duration: 600,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }
    
    // Initialize Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }
});

// Export for debugging
window.AuthenticationManager = AuthenticationManager;