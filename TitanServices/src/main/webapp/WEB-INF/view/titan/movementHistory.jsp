<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Movement History - Titan Watch Inventory</title>

    <link href="images/titanSymbol.png" rel="icon" type="image/png" />
    <link href="css/bootstrap.min.css" rel="stylesheet">
    <link href="css/bootstrap-icons.css" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
    <link href="css/dashboard.css" rel="stylesheet">
</head>

<body>

<jsp:include page="sidebar.jsp" />
<jsp:include page="header.jsp" />

<div class="content wrapper_main">

    <div class="header mb-4">
        <h2>📍 Movement History</h2>
        <p>Track the location changes and alerts for a specific Titan Watch.</p>
        <a href="javascript:history.back()" class="btn btn-secondary">⬅ Back to Inventory</a>
    </div>

    <!-- Search / Filter -->
    <div class="mb-3">
        <input type="text" id="searchInput" class="form-control" placeholder="Search by location, status or date...">
    </div>

    <!-- Movement History Table -->
    <table class="table table-striped table-bordered">
        <thead class="table-dark">
            <tr>
                <th>#</th>
                <th>Date & Time</th>
                <th>Location</th>
                <th>Status</th>
                <th>Alert Triggered</th>
                <th>Remarks</th>
            </tr>
        </thead>
        <tbody id="movementTable">
            <tr>
                <td>1</td>
                <td>05-Feb-2026 09:20 AM</td>
                <td>Mumbai Office - 4th Floor</td>
                <td>In Safe Zone</td>
                <td>No</td>
                <td>Routine movement within office</td>
            </tr>
            <tr>
                <td>2</td>
                <td>04-Feb-2026 05:45 PM</td>
                <td>Warehouse - Sector 12</td>
                <td>In Safe Zone</td>
                <td>No</td>
                <td>Inventory check in progress</td>
            </tr>
            <tr>
                <td>3</td>
                <td>03-Feb-2026 08:15 AM</td>
                <td>Delhi Office - Reception</td>
                <td>In Safe Zone</td>
                <td>No</td>
                <td>Normal movement</td>
            </tr>
            <tr>
                <td>4</td>
                <td>02-Feb-2026 02:50 PM</td>
                <td>Outside Safe Zone - Parking Lot</td>
                <td>Alert</td>
                <td>Yes</td>
                <td>Possible unauthorized exit</td>
            </tr>
            <tr>
                <td>5</td>
                <td>01-Feb-2026 11:30 AM</td>
                <td>Bangalore Office - Conference Room</td>
                <td>In Safe Zone</td>
                <td>No</td>
                <td>Meeting attendance</td>
            </tr>
            <tr>
                <td>6</td>
                <td>31-Jan-2026 06:10 PM</td>
                <td>Transit - En route to Chennai Office</td>
                <td>In Transit</td>
                <td>No</td>
                <td>Device transfer between offices</td>
            </tr>
            <tr>
                <td>7</td>
                <td>30-Jan-2026 10:45 AM</td>
                <td>Chennai Office - IT Department</td>
                <td>In Safe Zone</td>
                <td>No</td>
                <td>Scheduled maintenance</td>
            </tr>
            <tr>
                <td>8</td>
                <td>29-Jan-2026 04:00 PM</td>
                <td>Outside Safe Zone - Public Area</td>
                <td>Alert</td>
                <td>Yes</td>
                <td>Unauthorized access suspected</td>
            </tr>
        </tbody>

    </table>

</div>

<jsp:include page="footer.jsp" />

<script src="js/jquery.min.js"></script>
<script>
    // Optional: Search / filter functionality
    $(document).ready(function () {
        $("#searchInput").on("keyup", function () {
            var value = $(this).val().toLowerCase();
            $("#movementTable tr").filter(function () {
                $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
            });
        });
    });
</script>

<script src="js/main.js"></script>
<script src="js/alert.js"></script>

</body>
</html>
