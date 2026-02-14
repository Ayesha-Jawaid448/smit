document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.getElementById('sidebar');
    const mainWrapper = document.getElementById('mainWrapper');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const closeSidebar = document.getElementById('closeSidebar');

    // Function to toggle sidebar
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        mainWrapper.classList.toggle('sidebar-open');
    }

    // Event Listeners
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function (e) {
            e.preventDefault();
            toggleSidebar();
        });
    }

    // Close on click outside (optional, good UX)
    document.addEventListener('click', function (e) {
        if (window.innerWidth < 768 && sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                mainWrapper.classList.remove('sidebar-open');
            }
        }
    });
});
