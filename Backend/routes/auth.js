// Base URL for the backend
const BASE_URL = 'http://localhost:5001';

// Register User
async function registerUser(fullName, email, password, role, dateOfBirth, phone) {
    try {
        const response = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName, email, password, role, dateOfBirth, phone }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('Registration successful!');
        } else {
            alert(`Error: ${data.message}`);
        }
    } catch (error) {
        console.error('Error during registration:', error);
    }
}

// Login User
async function loginUser(email, password) {
    try {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('Login successful!');
        } else {
            alert(`Error: ${data.message}`);
        }
    } catch (error) {
        console.error('Error during login:', error);
    }
}


// Event Listeners for Forms
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');

    // Handle registration form submission
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('registerName').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value.trim();
            const dateOfBirth = document.getElementById('registerDOB').value.trim();
            const phone = document.getElementById('registerPhone').value.trim();
            const role = document.getElementById('registerRole').value.trim(); 

            // Basic validation
            if (!fullName || !email || !password || !dateOfBirth || !phone || !role) {
                alert('All fields are required!');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            if (!validatePhone(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }

            registerUser(fullName, email, password, role, dateOfBirth, phone);
        });
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();

            // Basic validation
            if (!email || !password) {
                alert('Email and password are required!');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            loginUser(email, password);
        });
    }
});

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function validatePhone(phone) {
    const phoneRegex = /^\d{3}-\d{3}-\d{4}$/; // Format: 123-456-7890
    return phoneRegex.test(phone);
}
