$(document).ready(function () {
    // Function to display the current date
    function updateDate() {
        var dateElement = document.getElementById('current-date');
        var now = new Date();
        var formattedDate = now.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        dateElement.textContent = formattedDate;
    }

    // Function to display the current time
    function updateTime() {
        var timeElement = document.getElementById('current-time');
        var now = new Date();
        var formattedTime = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeElement.textContent = formattedTime;
    }

    // Update the date and time every second
    setInterval(updateTime, 1000);
    updateDate();
    updateTime();

    // LogOut functionality
    $('#logoutBtn').on('click', function () {
        alert("You have logged out.");
        window.location.href = 'login'; // Change this URL if necessary
    });

});