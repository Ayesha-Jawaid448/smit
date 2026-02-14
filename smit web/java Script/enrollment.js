document.addEventListener('DOMContentLoaded', function () {
    const enrollmentForm = document.getElementById('enrollmentForm');

    enrollmentForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Basic Validation (HTML5 handled most, but adding custom check)
        const studentName = document.getElementById('firstName').value;
        const confirmCheck = document.getElementById('confirmCheck');

        if (!confirmCheck.checked) {
            alert("Please confirm the information is true by checking the box.");
            return;
        }

        alert(`Application Submitted for ${studentName}! We will contact you shortly.`);

        // Optional: Redirect back to dashboard or show success message properly
        // window.location.href = "dashboard.html";
    });
});
