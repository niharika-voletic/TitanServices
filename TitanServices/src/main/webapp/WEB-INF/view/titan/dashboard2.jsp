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

    <div id="alertBox" class="titan-alert">
        ⚠ ALERT: Watch moved outside safe zone!
    </div>

    <!-- HEADER -->
    <div class="header">
        <h2>📦 Titan Watch Inventory</h2>

        <!-- 🚨 DEMO ALERT BUTTON -->
        <div style="text-align:right; margin-bottom:10px;">
            <button id="demoAlertBtn" class="btn btn-danger">🚨 Trigger Security Alert</button>
        </div>
        
		<audio id="alertBeep" src="sounds/alertSound.mp3.mpeg" preload="auto"></audio>

        <div class="stats">
            <div class="stat">Total: 25</div>
            <div class="stat">Assigned: 18</div>
            <div class="stat">In Stock: 7</div>
        </div>
    </div>

    <!-- INVENTORY TABLE -->
    <table class="mt-4">
        <tr>
            <th class="asset-tag">Asset Tag</th>
            <th>Watch ID</th>
            <th>Model</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Battery</th>
            <th>Location</th>
            <th>Action</th>
        </tr>

        <tr>
            <td class="asset-tag">AST-001</td>
            <td>TW-1001</td>
            <td>Titan Smart Pro</td>
            <td>Rahul Sharma</td>
            <td>ACTIVE</td>
            <td>78%</td>
            <td>Mumbai Office</td>
            <td class="actions">
                <button class="track" data-watch="TW-1001">Track</button>
                <button class="lock">Lock</button>
            </td>
        </tr>

        <tr>
            <td class="asset-tag">AST-002</td>
            <td>TW-1002</td>
            <td>Titan Neo</td>
            <td>Anita Verma</td>
            <td>ACTIVE</td>
            <td>54%</td>
            <td>Delhi Office</td>
            <td class="actions">
                <button class="track" data-watch="TW-1002">Track</button>
                <button class="lock">Lock</button>
            </td>
        </tr>

        <tr>
            <td class="asset-tag">AST-003</td>
            <td>TW-1003</td>
            <td>Titan Edge</td>
            <td>—</td>
            <td>IN_STOCK</td>
            <td>92%</td>
            <td>Warehouse</td>
            <td class="actions">
                <button class="track" data-watch="TW-1003">Track</button>
                <button class="lock">Lock</button>
            </td>
        </tr>
    </table>

    <!-- WATCH INFO -->
    <div class="row align-items-stretch">

        <div class="col-md-4 d-flex">
            <div class="device-section text-start h-100 w-100">
                <h5>⌚ Watch Information</h5>
                <p><b>Watch ID:</b> <span id="wi_watchId"></span></p>
                <p><b>Model:</b> <span id="wi_model"></span></p>
                <p><b>Serial No:</b> <span id="wi_serial"></span></p>
                <p><b>IMEI / UID:</b> <span id="wi_imei"></span></p>
                <p><b>Firmware:</b> <span id="wi_firmware"></span></p>
                <p><b>Purchase Date:</b> <span id="wi_purchase"></span></p>
                <p><b>Warranty Expiry:</b> <span id="wi_warranty"></span></p>
            </div>
        </div>

        <!-- ASSIGNMENT INFO -->
        <div class="col-md-4 d-flex">
            <div class="device-section text-start h-100 w-100">
                <h5>👤 Assignment Details</h5>
                <p><b>Assigned To:</b> <span id="as_user"></span></p>
                <p><b>Department:</b> <span id="as_dept"></span></p>
                <p><b>Issued Date:</b> <span id="as_issue"></span></p>
                <p><b>Return Due:</b> <span id="as_return"></span></p>
                <p><b>Status:</b> <span id="as_status" class="badge"></span></p>
            </div>
        </div>

        <!-- DEVICE ACTIVITY / INVENTORY INFO -->
        <div class="col-md-4 d-flex">
            <div class="device-section p-3 border text-start w-100 h-100">
                <h5>📊 Device Activity</h5>
                <p><b>Last Movement:</b> <span id="da_movement"></span></p>
                <p><b>Current Status:</b> <span id="da_status"></span></p>
                <p><b>Last Assigned To:</b> <span id="da_lastUser"></span></p>
                <p><b>Total Alerts:</b> <span id="da_alerts"></span></p>
                <a href="movementHistory" class="btn btn-outline-primary mt-2">View Movement History</a>
            </div>
        </div>

    </div>

    <!-- HEALTH -->
    <div class="row mt-4">

        <div class="col-md-4 d-flex">
            <div class="device-section w-100 h-100 text-center shadow p-4 rounded bg-white">
                <h5>🔋 Battery Health</h5>
                <div class="progress" style="height: 25px;">
                    <div class="progress-bar bg-success" id="batteryBar"></div>
                </div>
                    <p class="mt-2">Charge Cycles: <span id="batteryCycles"></span></p>
            </div>
        </div>

        <div class="col-md-4 d-flex">
            <div class="device-section w-100 h-100 text-center shadow p-4 rounded bg-white">
                <h5>📍 Location</h5>
                <p><b>Current:</b> <span id="loc_current"></span></p>
                <p><b>Last Seen:</b> <span id="loc_seen"></span></p>
                <p><b>Safe Zone:</b> <span id="loc_safe"></span></p>
            </div>
        </div>

        <div class="col-md-4 d-flex">
            <div class="device-section w-100 h-100 text-center shadow p-4 rounded bg-white">
                <h5>🚨 Alerts</h5>
                <p><b>Last Alert:</b> <span id="al_type"></span></p>
                <p><b>Alert Time:</b> <span id="al_time"></span></p>
            </div>
        </div>

        <!-- 🚨 FULL SCREEN ALERT OVERLAY -->
        <div id="fullScreenAlert">
            <div class="alert-content">
                🚨 SECURITY ALERT 🚨<br>
                Watch moved outside Office Safe Zone!
                <br><br>
                <button id="cancelAlertBtn" class="btn btn-light">❌ Cancel Alert</button>
            </div>
        </div>

    </div>

</div>

<jsp:include page="footer.jsp" />

<script src="js/jquery.min.js"></script>
<script src="js/main.js"></script>
<script src="js/alert.js"></script>

</body>
</html>
