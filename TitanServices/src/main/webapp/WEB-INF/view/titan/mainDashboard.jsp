<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta content="width=device-width, initial-scale=1.0" name="viewport">
    <title>Titan Watch Inventory</title>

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

    <!-- HEADER -->
    <div class="header mb-4 d-flex justify-content-between align-items-center">
        <div>
            <h2>📊 Dashboard</h2>
            <small class="text-muted">Real-time overview of Titan Watch Inventory</small>
        </div>
        <button class="btn btn-dark" id="refreshBtn">🔄 Refresh</button>
    </div>

    <!-- KPI CARDS -->
    <div class="row text-center">

        <div class="col-md-3">
            <div class="card shadow p-3">
                <h6>Total Devices</h6>
                <h3 id="totalDevices">25</h3>
            </div>
        </div>

        <div class="col-md-3">
            <div class="card shadow p-3 border-success">
                <h6>Active Devices</h6>
                <h3 class="text-success" id="activeDevices">18</h3>
            </div>
        </div>

        <div class="col-md-3">
            <div class="card shadow p-3 border-danger">
                <h6>Active Alerts</h6>
                <h3 class="text-danger" id="activeAlerts">2</h3>
            </div>
        </div>

        <div class="col-md-3">
            <div class="card shadow p-3 border-warning">
                <h6>Low Battery</h6>
                <h3 class="text-warning" id="lowBattery">3</h3>
            </div>
        </div>

    </div>

    <!-- CHART + ALERTS -->
    <div class="row mb-4">

        <!-- CHART -->
        <div class="col-md-6">
            <div class="card p-3 shadow">
                <h5>📈 Device Status</h5>
                <canvas id="statusChart"></canvas>
            </div>
        </div>

        <!-- ALERT PANEL -->
        <div class="col-md-6">
            <div class="card p-3 shadow">
                <h5>🚨 Recent Alerts</h5>

                <ul class="list-group" id="alertList">
                    <li class="list-group-item text-danger">
                        ⚠ TW-1001 moved outside safe zone
                    </li>
                    <li class="list-group-item text-warning">
                        🔋 TW-1002 low battery
                    </li>
                </ul>

                <a href="alerts.jsp" class="btn btn-outline-danger mt-3">
                    View All Alerts
                </a>
            </div>
        </div>

    </div>

    <!-- ACTIVITY + MOVEMENTS -->
    <div class="row">

        <!-- LIVE ACTIVITY -->
        <div class="col-md-4">
            <div class="card p-3 shadow">
                <h5>📡 Live Activity</h5>

                <ul id="activityFeed" class="list-group small">
                    <li class="list-group-item">TW-1001 updated location</li>
                    <li class="list-group-item">TW-1002 battery at 54%</li>
                    <li class="list-group-item">TW-1003 idle in warehouse</li>
                </ul>

            </div>
        </div>

        <!-- RECENT MOVEMENTS -->
        <div class="col-md-8">
            <div class="card p-3 shadow">
                <h5>📍 Recent Movements</h5>

                <table class="table table-sm table-striped">
                    <thead class="table-dark">
                        <tr>
                            <th>Watch</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody id="movementTable">
                        <tr>
                            <td>TW-1001</td>
                            <td>Mumbai Office</td>
                            <td class="text-success">Safe</td>
                            <td>2 mins ago</td>
                        </tr>
                        <tr>
                            <td>TW-1002</td>
                            <td>Delhi Office</td>
                            <td class="text-warning">Low Battery</td>
                            <td>10 mins ago</td>
                        </tr>
                        <tr>
                            <td>TW-1003</td>
                            <td>Warehouse</td>
                            <td class="text-secondary">Idle</td>
                            <td>30 mins ago</td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </div>

    </div>

</div>

<jsp:include page="footer.jsp" />
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="js/jquery.min.js"></script>
<script src="js/main.js"></script>
<script>const ctx = document.getElementById('statusChart');

new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Active', 'In Stock', 'Alerts'],
        datasets: [{
            data: [18, 7, 2],
            backgroundColor: ['green', 'gray', 'red']
        }]
    }
});

</script>
</body>
</html>
