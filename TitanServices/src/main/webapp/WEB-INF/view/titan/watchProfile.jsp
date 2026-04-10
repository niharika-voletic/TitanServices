<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>Watch Profile | Titan Inventory</title>

    <link href="images/titanSymbol.png" rel="icon" type="image/png" />
    <link href="css/bootstrap.min.css" rel="stylesheet" />
    <link href="css/bootstrap-icons.css" rel="stylesheet" />
    <link href="css/style.css" rel="stylesheet" />
    <link href="css/dashboard.css" rel="stylesheet" />

    <style>
        /* Card hover effect */
        .device-section {
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .device-section:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        }

        /* Tab styling */
        .nav-tabs .nav-link.active {
            background-color: #0d6efd;
            color: #fff;
            border-color: #0d6efd #0d6efd #fff;
        }

        .tab-content .device-section {
            background-color: #f8f9fa;
        }

        /* Table hover */
        table.table tbody tr:hover {
            background-color: #e9f5ff;
        }

        /* Badge styles */
        .badge-status {
            padding: 0.35em 0.7em;
            font-size: 0.85rem;
        }

        /* QR card */
        .qr-card {
            background-color: #fff;
            padding: 15px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        /* Table fixed layout with wider Date column */
        .table-fixed {
            table-layout: fixed;
            width: 100%;
        }

        /* Date column width & no cut-off */
        .table-fixed th:nth-child(1),
        .table-fixed td:nth-child(1) {
            width: 25%;
            white-space: nowrap;
            padding-left: 1.25rem;
        }

        /* Left align Date cells */
        .table-fixed tbody td:nth-child(1) {
            text-align: left;
        }

        /* Other columns flexible width */
        .table-fixed th:not(:nth-child(1)),
        .table-fixed td:not(:nth-child(1)) {
            width: auto;
        }
    </style>
</head>
<body>

<jsp:include page="sidebar.jsp" />
<jsp:include page="header.jsp" />

<div class="content wrapper_main">

    <!-- Page Header -->
    <div class="header mb-4">
        <h2 class="mb-1">⌚ Watch Profile: TW-1001</h2>
        <span class="badge bg-primary badge-status">Asset Tag: AST-001</span>
    </div>

    <!-- QR Code + Hardware Specs -->
    <div class="row d-flex align-items-stretch mb-4">
        <!-- QR Code column -->
        <div class="col-md-4 d-flex justify-content-center">
            <div class="qr-card text-center p-4 rounded shadow-sm bg-white h-100 d-flex flex-column justify-content-center">
                <img src="images/qrPlaceholder.png" alt="QR Code" class="img-fluid mx-auto" style="max-width: 180px;" />
                <h6 class="fw-bold mt-3 mb-1 text-success">TW-1001</h6>
                <p class="text-muted mb-0">Asset Tag: AST-001</p>
            </div>
        </div>

        <!-- Hardware Specs column -->
        <div class="col-md-8 d-flex">
            <div class="device-section p-4 rounded shadow-sm bg-white h-100 w-100">
                <h5 class="mb-3">Hardware Specs</h5>
                <div class="row">
                    <div class="col-md-6 mb-2"><b>CPU:</b> Snapdragon Wear 4100+</div>
                    <div class="col-md-6 mb-2"><b>RAM:</b> 1.5GB LPDDR4X</div>
                    <div class="col-md-6 mb-2"><b>Storage:</b> 16GB UFS 2.1</div>
                    <div class="col-md-6 mb-2"><b>Sensors:</b> Heart Rate, GPS, Accelerometer, Gyroscope, Barometer</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Tabs: Firmware | Ownership | Repair -->
    <ul class="nav nav-tabs mb-3" id="profileTabs" role="tablist">
        <li class="nav-item" role="presentation">
            <button class="nav-link active" id="firmware-tab" data-bs-toggle="tab" data-bs-target="#firmware" type="button" role="tab" aria-controls="firmware" aria-selected="true">
                Firmware
            </button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="ownership-tab" data-bs-toggle="tab" data-bs-target="#ownership" type="button" role="tab" aria-controls="ownership" aria-selected="false">
                Ownership History
            </button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="repair-tab" data-bs-toggle="tab" data-bs-target="#repair" type="button" role="tab" aria-controls="repair" aria-selected="false">
                Repair / Service
            </button>
        </li>
    </ul>

    <div class="tab-content">
        <!-- Firmware History -->
        <div class="tab-pane fade show active" id="firmware" role="tabpanel" aria-labelledby="firmware-tab">
            <div class="device-section p-3 border rounded">
                <h5 class="mb-3">Firmware Update History</h5>
                <table class="table table-hover table-striped mt-2 table-fixed">
                    <thead class="table-dark">
                        <tr>
                            <th>Date</th>
                            <th>Version</th>
                            <th>Release Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2023-10-12</td>
                            <td>v1.0.0</td>
                            <td>Initial release with basic functionality</td>
                        </tr>
                        <tr>
                            <td>2024-03-05</td>
                            <td>v1.2.4</td>
                            <td>Added sleep tracking and heart rate improvements</td>
                        </tr>
                        <tr>
                            <td>2024-11-20</td>
                            <td>v1.5.0</td>
                            <td>GPS accuracy enhanced, battery optimization</td>
                        </tr>
                        <tr>
                            <td>2025-06-15</td>
                            <td>v2.0.0</td>
                            <td>Major UI overhaul and security patches</td>
                        </tr>
                        <tr>
                            <td>2026-01-22</td>
                            <td>v2.1.3</td>
                            <td>Firmware stability improvements and sensor calibration</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Ownership History -->
        <div class="tab-pane fade" id="ownership" role="tabpanel" aria-labelledby="ownership-tab">
            <div class="device-section p-3 border rounded">
                <h5 class="mb-3">Ownership History</h5>
                <table class="table table-hover table-striped mt-2 table-fixed">
                    <thead class="table-dark">
                        <tr>
                            <th>Owner</th>
                            <th>Department</th>
                            <th>Assigned Date</th>
                            <th>Returned Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Vikram Singh</td>
                            <td>IT Support</td>
                            <td>2025-08-01</td>
                            <td><span class="badge bg-success">Current</span></td>
                        </tr>
                        <tr>
                            <td>Neha Joshi</td>
                            <td>Marketing</td>
                            <td>2024-11-15</td>
                            <td>2025-07-30</td>
                        </tr>
                        <tr>
                            <td>Amitabh Kapoor</td>
                            <td>Finance</td>
                            <td>2023-10-20</td>
                            <td>2024-11-14</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Repair / Service Logs -->
        <div class="tab-pane fade" id="repair" role="tabpanel" aria-labelledby="repair-tab">
            <div class="device-section p-3 border rounded">
                <h5 class="mb-3">Repair / Service Logs</h5>
                <table class="table table-hover table-striped mt-2 table-fixed">
                    <thead class="table-dark">
                        <tr>
                            <th>Date</th>
                            <th>Issue</th>
                            <th>Service Center</th>
                            <th>Action Taken</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2025-04-12</td>
                            <td>Battery Drain</td>
                            <td>Titan Service Center, Bangalore</td>
                            <td>Replaced battery module with OEM part</td>
                        </tr>
                        <tr>
                            <td>2025-09-05</td>
                            <td>Screen Flickering</td>
                            <td>Titan Service Center, Bangalore</td>
                            <td>Recalibrated display drivers and sensors</td>
                        </tr>
                        <tr>
                            <td>2025-12-10</td>
                            <td>Firmware update failure</td>
                            <td>Titan Service Center, Bangalore</td>
                            <td>Manual firmware flash via service tool</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

</div>

<jsp:include page="footer.jsp" />

<script src="js/jquery.min.js"></script>
<script src="js/bootstrap.bundle.min.js"></script>
<script src="js/main.js"></script>

</body>
</html>
