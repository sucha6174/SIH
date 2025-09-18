document.addEventListener('DOMContentLoaded', () => {
    // Check if the user is "logged in" by looking for a session flag
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const header = document.querySelector('header');
    
    if (header) {
        const authButtons = header.querySelector('.auth-buttons');
        
        if (isLoggedIn) {
            // If logged in, replace login/register buttons with a logout button
            authButtons.innerHTML = `
                <a href="#" class="logout-btn">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            `;
            
            // Add event listener to the new logout button
            const logoutBtn = authButtons.querySelector('.logout-btn');
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                window.location.href = 'index.html';
            });
        } else {
            // If not logged in, ensure the login/register buttons are present
            authButtons.innerHTML = `
                <a href="login.html" class="login-btn">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
                <a href="register.html" class="register-btn">Register</a>
            `;
        }
    }

    // Handle the login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you would send this data to a server for verification
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation for demonstration purposes
            if (email && password) {
                // Simulate a successful login
                localStorage.setItem('isLoggedIn', 'true');
                alert('Login successful! Redirecting to home page.');
                window.location.href = 'index.html';
            } else {
                alert('Please enter your email and password.');
            }
        });
    }

    // Handle the register form submission
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const termsChecked = document.getElementById('terms').checked;

            if (password !== confirmPassword) {
                alert("Passwords don't match.");
                return;
            }

            if (!termsChecked) {
                alert("You must agree to the Terms and Privacy Policy.");
                return;
            }
            
            // In a real app, you would send this data to a server for account creation
            alert('Registration successful! Redirecting to login page.');
            window.location.href = 'login.html';
        });
    }
});