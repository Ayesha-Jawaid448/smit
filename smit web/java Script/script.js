document.addEventListener('DOMContentLoaded', function () {
    const studentBtn = document.getElementById('studentBtn');
    const adminBtn = document.getElementById('adminBtn');
    const roleInput = document.getElementById('roleInput');
    const loginForm = document.getElementById('loginForm');

    // Toggle Role Functionality
    function setRole(role) {
        if (role === 'student') {
            studentBtn.classList.add('active');
            adminBtn.classList.remove('active');
            roleInput.value = 'student';
        } else {
            adminBtn.classList.add('active');
            studentBtn.classList.remove('active');
            roleInput.value = 'admin';
        }
    }

    studentBtn.addEventListener('click', () => setRole('student'));
    adminBtn.addEventListener('click', () => setRole('admin'));

    // Handle Form Submission (just a placeholder)
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const role = roleInput.value;

        if (email && password) {
            // alert(`Logging in as ${role.toUpperCase()} with email: ${email}`);
            // Redirect to Dashboard
            window.location.href = "dashboard.html";
        } else {
            alert('Please fill in all fields');
        }
    });

    // Google Sign-in button (Placeholder)
    document.querySelector('.google-btn').addEventListener('click', function () {
        alert('Google Sign-in clicked');
    });
});
