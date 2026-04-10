var watchData = {
  "TW-1001": {
    watchId: "TW-1001",
    model: "Titan Smart Pro",
    serial: "TSN-987654",
    imei: "356789012345678",
    firmware: "v2.4.1",
    purchase: "10-Jan-2024",
    warranty: "10-Jan-2026",

    assignedTo: "Rahul Sharma",
    department: "Operations",
    issued: "15-Feb-2024",
    return: "15-Feb-2025",
    status: "ACTIVE",

    lastMovement: "02-Feb-2026 11:45 AM",
    deviceStatus: "Active / In Safe Zone",
    alerts: 3,

    battery: 78,
    cycles: 142,

    location: "Mumbai Office",
    safeZone: "Mumbai HQ",

    lastAlert: "Safe Zone Breach",
    alertTime: "01-Feb-2026 09:32 PM"
  },

  "TW-1002": {
    watchId: "TW-1002",
    model: "Titan Neo",
    serial: "TSN-456321",
    imei: "356789019876543",
    firmware: "v2.2.9",
    purchase: "05-Mar-2024",
    warranty: "05-Mar-2026",

    assignedTo: "Anita Verma",
    department: "HR",
    issued: "20-Mar-2024",
    return: "20-Mar-2025",
    status: "ACTIVE",

    lastMovement: "01-Feb-2026 04:10 PM",
    deviceStatus: "Active / In Safe Zone",
    alerts: 1,

    battery: 54,
    cycles: 88,

    location: "Delhi Office",
    safeZone: "Delhi HQ",

    lastAlert: "Low Battery",
    alertTime: "29-Jan-2026 06:15 PM"
  },

  "TW-1003": {
    watchId: "TW-1003",
    model: "Titan Edge",
    serial: "TSN-112233",
    imei: "356789014785236",
    firmware: "v2.5.0",
    purchase: "12-Jan-2025",
    warranty: "12-Jan-2027",

    assignedTo: "Rajni Pandey",
    department: "Inventory",
    issued: "—",
    return: "—",
    status: "IN_STOCK",

    lastMovement: "31-Jan-2026 02:20 PM",
    deviceStatus: "Idle / Warehouse",
    alerts: 0,

    battery: 92,
    cycles: 22,

    location: "Central Warehouse",
    safeZone: "Warehouse Zone",

    lastAlert: "—",
    alertTime: "—"
  }
};

//global variables
let alertBoxInterval = null;
let fullScreenAlertInterval = null;
let alertSoundInterval = null;

$(document).ready(function () {

    /* ---------------- EVENTS ---------------- */

    $("#demoAlertBtn").on("click", function () {
        var watchId = $("#wi_watchId").text() || "TW-1001";

        showFullScreenAlert();

        if (Notification.permission === "granted") {
            showBrowserNotification(watchId);
        }
    });

    $("#cancelAlertBtn").on("click", function () {
        stopFullScreenAlert();
        stopAlertBox();
    });

    $("#fullScreenAlert").on("dblclick", function () {
        stopFullScreenAlert();
    });

    /* ---------------- INIT ---------------- */
    handleNotificationPermission(); // Check + show/hide UI + request permission

    //Default first watch data render
    var defaultWatchId = "TW-1001";
    renderWatchDetails(defaultWatchId);

    $(".track").on("click", function () {
        var watchId = $(this).data("watch");
        renderWatchDetails(watchId);
    });

});

/* ---------------- ALERT BOX ---------------- */

function showAlertBox() {
    $("#alertBox").fadeIn(800);

    stopAlertBox();
    alertBoxInterval = setInterval(() => {
        $("#alertBox").fadeToggle(600);
    }, 2000);
}

function stopAlertBox() {
    clearInterval(alertBoxInterval);
    $("#alertBox").stop(true, true).hide();
}

/* ---------------- FULL SCREEN ALERT ---------------- */

/*function showFullScreenAlert() {
    $("#fullScreenAlert").fadeIn(500);

    stopFullScreenAlert(); // safety
    fullScreenAlertInterval = setInterval(() => {
        $("#fullScreenAlert").fadeToggle(800);
    }, 2000);

    stopAlertBox(); // stop top alert when fullscreen alert shows
}*/

function showFullScreenAlert() {
    $("#fullScreenAlert").fadeIn(500);

    stopFullScreenAlert(); // safety
    stopAlertSound();      // safety

    // 🔁 Blink + Beep every 2 seconds
    fullScreenAlertInterval = setInterval(() => {
        $("#fullScreenAlert").fadeToggle(800);
    }, 2000);

    alertSoundInterval = setInterval(() => {
        playAlertBeep();
    }, 2000);

    stopAlertBox(); // stop top alert when fullscreen alert shows
}


/*function stopFullScreenAlert() {
    clearInterval(fullScreenAlertInterval);
    $("#fullScreenAlert").stop(true, true).hide();
}*/

function stopFullScreenAlert() {
    clearInterval(fullScreenAlertInterval);
    clearInterval(alertSoundInterval);

    $("#fullScreenAlert").stop(true, true).hide();
}


/* ---------------- NOTIFICATION PERMISSION ---------------- */

function handleNotificationPermission() {

    if (!("Notification" in window)) {
        console.warn("Browser does not support notifications");
        hideAlertUI();
        return;
    }

    var permission = Notification.permission;

    if (permission === "default") {
        // 🔹 Show UI by default, browser will show native modal
        showAlertUI();

        // Request native notification permission
        Notification.requestPermission().then(p => {
            if (p === "denied") {
                hideAlertUI();
            } else {
                showAlertUI();
                showAlertBox();
            }
        });
    } else if (permission === "granted") {
        // 🔹 Already allowed → show UI + blinking
        showAlertUI();
        showAlertBox();
    } else if (permission === "denied") {
        // 🔹 User blocked notifications → hide everything
        hideAlertUI();
    }
}

/* ---------------- UI SHOW/HIDE ---------------- */

function showAlertUI() {
    $("#alertBox").show();
    $("#demoAlertBtn").show();
}

function hideAlertUI() {
    $("#alertBox").hide();
    $("#demoAlertBtn").hide();
    stopAlertBox();
}

/* ---------------- BROWSER NOTIFICATION ---------------- */

function showBrowserNotification(watchId) {
    if (Notification.permission !== "granted") return;

    var d = watchData[watchId];

    new Notification("🚨 Titan Security Alert", {
        body: `${d.model} (${d.watchId}) moved outside ${d.safeZone}`,
        icon: "images/titanSymbol.png",
        tag: d.watchId
    });
}
function renderWatchDetails(watchId) {

    var d = watchData[watchId];
    if (!d) return;

    // WATCH INFO
    $("#wi_watchId").text(d.watchId);
    $("#wi_model").text(d.model);
    $("#wi_serial").text(d.serial);
    $("#wi_imei").text(d.imei);
    $("#wi_firmware").text(d.firmware);
    $("#wi_purchase").text(d.purchase);
    $("#wi_warranty").text(d.warranty);

    // ASSIGNMENT
    $("#as_user").text(d.assignedTo);
    $("#as_dept").text(d.department);
    $("#as_issue").text(d.issued);
    $("#as_return").text(d.return);

    $("#as_status")
        .text(d.status)
        .removeClass("bg-success bg-secondary")
        .addClass(d.status === "ACTIVE" ? "bg-success" : "bg-secondary");

    // DEVICE ACTIVITY
    $("#da_movement").text(d.lastMovement);
    $("#da_status").text(d.deviceStatus);
    $("#da_lastUser").text(d.assignedTo);
    $("#da_alerts").text(d.alerts);

    // BATTERY
    $("#batteryBar")
        .css("width", d.battery + "%")
        .text(d.battery + "%")
        .toggleClass("bg-danger", d.battery < 30)
        .toggleClass("bg-success", d.battery >= 30);

    $("#batteryCycles").text(d.cycles);

    // LOCATION
    $("#loc_current").text(d.location);
    $("#loc_seen").text(d.lastMovement);
    $("#loc_safe").text(d.safeZone);

    // ALERT
    $("#al_type").text(d.lastAlert);
    $("#al_time").text(d.alertTime);
}

function playAlertBeep() {
    var beep = $("#alertBeep");

    if (beep.length === 0) return;
	console.log('entered in beeping sound');
    var beepEl = beep.get(0); // get actual audio element

    beepEl.currentTime = 0; // restart sound
    beepEl.play().catch(err => {
        console.warn("Beep blocked:", err);
    });
}

function stopAlertSound() {
    clearInterval(alertSoundInterval);
}

