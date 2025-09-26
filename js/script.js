// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Initialize Application
function initApp() {
    setWelcomeMessage();
    setupNavigation();
    setupProfileTabs();
    setupFormValidation();
    setupScrollEffects();
}

// Set Welcome Message
function setWelcomeMessage() {
    const userName = localStorage.getItem('userName') || prompt("Please enter your name", "Visitor");
    if (userName) {
        localStorage.setItem('userName', userName);
        const welcomeMessage = document.getElementById('welcome-message');
        if (welcomeMessage) {
            welcomeMessage.textContent = `Hi ${userName}, Welcome to InnovateTech Solutions`;
        }
    }
}

// Navigation Setup
function setupNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
            
            // Scroll to target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Check each section
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Profile Tabs Setup
function setupProfileTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Form Validation Setup
function setupFormValidation() {
    const messageForm = document.getElementById('message-form');
    const formResults = document.getElementById('form-results');
    
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Reset errors
            resetErrors();
            
            // Validate form
            let isValid = true;
            
            if (name === '') {
                showError('name-error');
                isValid = false;
            }
            
            if (email === '' || !isValidEmail(email)) {
                showError('email-error');
                isValid = false;
            }
            
            if (phone === '' || !isValidPhone(phone)) {
                showError('phone-error');
                isValid = false;
            }
            
            if (message === '') {
                showError('message-error');
                isValid = false;
            }
            
            // If valid, show results
            if (isValid) {
                showFormResults(name, email, phone, message);
            }
        });
    }
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone Validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Show Error Message
function showError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.style.display = 'block';
    }
}

// Reset Error Messages
function resetErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => {
        error.style.display = 'none';
    });
}

// Show Form Results
function showFormResults(name, email, phone, message) {
    const formResults = document.getElementById('form-results');
    const resultName = document.getElementById('result-name');
    const resultEmail = document.getElementById('result-email');
    const resultPhone = document.getElementById('result-phone');
    const resultMessage = document.getElementById('result-message');
    
    if (resultName) resultName.textContent = name;
    if (resultEmail) resultEmail.textContent = email;
    if (resultPhone) resultPhone.textContent = phone;
    if (resultMessage) resultMessage.textContent = message;
}