$(document).ready(function () {

    $('#rackSelect').change(function () {
        var selectedRackId = $(this).val();
        $('#selectRackId').val(selectedRackId);

        console.log('Selected Rack ID: ' + selectedRackId);
        var inputParams = {};
        inputParams['rackId'] = selectedRackId;

        fetchData(inputParams);

		$("#loader").show();
		// Simulate some delay
		setTimeout(function() {
		    $("#loader").hide();
		}, 2000);

        // ✅ Reset password section when rack changes
        $('#passwordSection').hide();
		$('#passwordInput').val('');
    });

    function getCommonRequestParams(options = {}) {
        var requestParams = {};
        var {
            includeRackId = true,
            includeFans = false,
            includeRelays = false,
			includeFanController = false,
		    includeAccessBypass = false
        } = options;

        if (includeRackId) {
            requestParams.rackId = $('#selectRackId').val();
        }

        if (includeFans) {
            requestParams.fan1OnOff = $('#fan1Toggle').is(':checked') ? 1 : 0;
            requestParams.fan2OnOff = $('#fan2Toggle').is(':checked') ? 1 : 0;
            requestParams.fan3OnOff = $('#fan3Toggle').is(':checked') ? 1 : 0;
            requestParams.fan4OnOff = $('#fan4Toggle').is(':checked') ? 1 : 0;
            requestParams.fan5OnOff = $('#fan5Toggle').is(':checked') ? 1 : 0;
            requestParams.fan6OnOff = $('#fan6Toggle').is(':checked') ? 1 : 0;
        }
        if (includeRelays) {
            requestParams.relay1OnOff = $('#relay1Toggle').is(':checked') ? 1 : 0;
            requestParams.relay2OnOff = $('#relay2Toggle').is(':checked') ? 1 : 0;
        }
        if (includeFanController) {
            requestParams.fanController = $('#fanControlToggle').is(':checked') ? 1 : 0;
        }
		if (includeAccessBypass) {
		    requestParams.accessBypass = $('#accessToggle').is(':checked') ? 1 : 0;
		}
        return requestParams;
    }

	// Access ByPass Toggle
	$('#accessToggle').on('change', function () {
	    console.log('Access ByPass entered');
        var newVal = $(this).is(':checked') ? "1" : "0";

	    updateAccessBypass(newVal);
	});

	function updateAccessBypass(newVal) {
	    var requestParams = getCommonRequestParams({
	        includeRackId: true
	    });
	    requestParams.accessBypass = newVal;

	    console.log("Sending to server Access ByPass: ", JSON.stringify(requestParams));

	    $.ajax({
	        url: "adminPanelRest/lockDetailsUpdate",
	        method: "POST",
	        contentType: "application/json",
	        data: JSON.stringify(requestParams),
	        success: function (response) {
	            console.log("Access ByPass successfully updated:", response);
	        },
	        error: function (error) {
	            console.error("Error in Access ByPass update:", error);
	        }
	    });
	}

    ////FanController
    var fanController = $('#fanControlToggle').is(':checked') ? 1 : 0;

	updateFanToggles();

    $("#fanControlToggle").off('change').on('change', function () {
        var newVal = $(this).is(":checked") ? 1 : 0;
        $(this).prop("checked", newVal === 1);
        updateFanController(rackId, newVal);
		updateFanToggles();
    });

    function updateFanController(rackId, newVal) {
        var requestParams = getCommonRequestParams({
            includeRackId: true,
            includeFanController: true
        });

        console.log("Sending requestParams (FanController):", JSON.stringify(requestParams));

        $.ajax({
            url: "adminPanelRest/fanToggleData",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(requestParams),
            success: function (response) {
                console.log("FanController status updated:", response);
            },
            error: function (error) {
                console.error("Error updating FanController status:", error);
            }
        });
    }

	function updateFanToggles() {
	    var isFanControlOn = $('#fanControlToggle').is(':checked');

	    for (let i = 1; i <= 6; i++) {
	        var toggle = $('#fan' + i + 'Toggle');

	        if (isFanControlOn) {
	            toggle.prop('disabled', false);
	        } else {
	            toggle.prop('disabled', true);
	            toggle.prop('checked', true); // ✅ visually turn ON
	        }
	    }

	    // ✅ Send ON status to backend for all fans when control is OFF
	    if (!isFanControlOn) {
	        var rackId = $('#selectRackId').val();
	        updateFanStatus(rackId, 1, 'all');
	    }
	}
    // AC/DC Non Critical Load (On page Load)

    // Relay Status
    var expectedRelay1OnOff = null;
    var expectedRelay2OnOff = null;
    var relay1OnOff = $('#relay1Toggle').is(':checked') ? 1 : 0;
    var relay2OnOff = $('#relay2Toggle').is(':checked') ? 1 : 0;

    // Relay1
    $("#relay1Toggle").off('change').on('change', function () {
        var newVal = $(this).is(":checked") ? 1 : 0;

        expectedRelay1OnOff = newVal;
        updateRelayStatus(rackId, newVal, 1);
    });

    //Relay2(DC Non Critical Load )
    $("#relay2Toggle").off('change').on('change', function () {
        var newVal = $(this).is(":checked") ? 1 : 0;

        expectedRelay2OnOff = newVal;
        updateRelayStatus(rackId, newVal, 2);
    });

    function updateRelayStatus(rackId, newVal, relayNumber) {
        var requestParams = getCommonRequestParams({
            includeRackId: true,
            includeRelays: true
        });

        console.log("RelayToggle "+ relayNumber +"requestParams:", requestParams);

        $.ajax({
            url: "adminPanelRest/fanToggleData",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(requestParams),
            success: function (response) {
                console.log("Status updated for RelayToggle" + relayNumber + " 1:", response);
            },
            error: function (error) {
                console.error("Error updating Relay Toggle" + relayNumber + " 1:", error);
            }
        });
    }

	$('#passwordInput').attr('type', 'password');
	$('#eyeIcon').removeClass('fa-eye').addClass('fa-eye-slash');

	// 👁️ Toggle password show/hide
	$('#togglePassword').on('click', function () {
	    var passwordInput = $('#passwordInput');
	    var eyeIcon = $('#eyeIcon');

	    if (passwordInput.attr('type') === 'password') {
	        // Show password
	        passwordInput.attr('type', 'text');
	        eyeIcon.removeClass('fa-eye-slash').addClass('fa-eye');
	    } else {
	        // Hide password
	        passwordInput.attr('type', 'password');
	        eyeIcon.removeClass('fa-eye').addClass('fa-eye-slash');
	    }
	});

	// 📦 Toggle password section on button click
	$('#setPassword').off('click').on('click', function () {
	    var section = $('#passwordSection');
	    if (section.is(':visible')) {
	        section.slideUp();
	        $('#passwordInput').val(''); // Clear input
	        $('#passwordInput').attr('type', 'password'); // Reset to hidden
	        $('#eyeIcon').removeClass('fa-eye').addClass('fa-eye-slash'); // Reset icon
	    } else {
	        section.slideDown();
	    }
	});

	// ✅ Submit Password
	$('#submitPassword').off('click').on('click', function (e) {
	    e.preventDefault();

	    var password = $('#passwordInput').val().trim();

		//^\d{4}$ means: only 4 digits (\d) from start (^) to end ($) — nothing more, nothing less.
	    if (!/^\d{4}$/.test(password)) {
	        alert('Password must be exactly 4 digits.');
	        return;
	    }

	    var requestParams = getCommonRequestParams({
	        includeRackId: true
	    });
	    requestParams.setNewPassword = password;

	    console.log("Sending SetNewPassword request:", JSON.stringify(requestParams));

	    $.ajax({
	        url: "adminPanelRest/lockDetailsUpdate",
	        method: "POST",
	        contentType: "application/json",
	        data: JSON.stringify(requestParams),
	        success: function (response) {
	            console.log("Password successfully updated:", response);
	        },
	        error: function (error) {
	            console.error("Error updating password:", error);
	        }
	    });

	    $('#passwordSection').slideUp();
	    $('#passwordInput').val('');
	    $('#passwordInput').attr('type', 'password'); // Reset after submit
	    $('#eyeIcon').removeClass('fa-eye').addClass('fa-eye-slash'); // Reset icon
	});

    // Keypad Reset Button
    $('#keypadResetBtn').on('click', function () {
        console.log('keypadResetBtn entered');

/*        $('#rackKeypadReset').val(1);
        var status = $('#rackKeypadReset').val();*/

        var status = '1';
        updateStatus(rackId, status);
    });

    function updateStatus(rackId, status) {
        var requestParams = getCommonRequestParams({
            includeRackId: true
        });
        requestParams.passwordReset = status;

        console.log("Sending to server Keypad Reset:", JSON.stringify(requestParams));

        $.ajax({
            url: "adminPanelRest/lockDetailsUpdate",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(requestParams),
            success: function (response) {
                console.log("Keypad Reset successfully updated:", response);
            },
            error: function (error) {
                console.error("Error in Keypad Reset update:", error);
            }
        });
    }

    // Fan (On Load)
    var expectedFan1OnOff = null;
    var expectedFan2OnOff = null;
    var expectedFan3OnOff = null;
    var expectedFan4OnOff = null;
    var expectedFan5OnOff = null;
    var expectedFan6OnOff = null;

    var fan1OnOff = $('#fan1Toggle').is(':checked') ? 1 : 0;
    var fan2OnOff = $('#fan2Toggle').is(':checked') ? 1 : 0;
    var fan3OnOff = $('#fan3Toggle').is(':checked') ? 1 : 0;
    var fan4OnOff = $('#fan4Toggle').is(':checked') ? 1 : 0;
    var fan5OnOff = $('#fan5Toggle').is(':checked') ? 1 : 0;
    var fan6OnOff = $('#fan6Toggle').is(':checked') ? 1 : 0;
    var passwordReset = $('#rackKeypadReset');

    function updateFanStatus(rackId, failStatus, fanNumber) {
        var requestParams = getCommonRequestParams({
            includeRackId: true,
            includeFans: true
        });

        console.log("Sending to server:", JSON.stringify(requestParams));

        $.ajax({
            url: "adminPanelRest/fanToggleData",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(requestParams),
            success: function (response) {
                console.log("Status updated for FAN " + fanNumber + ":", response);
            },
            error: function (error) {
                console.error("Error updating fan status for FAN " + fanNumber + ":", error);
            }
        });
    }

    var rackId = $(selectRackId).val();

    // Fan 1
    $("#fan1Toggle").off('change').on('change', function () {
        console.log('On load inside fan1Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;

        //expectedFan1OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 1);
    });

    // Fan 2
    $("#fan2Toggle").off('change').on('change', function () {
        console.log('On load inside fan2Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;

        //expectedFan2OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 2);
    });

    // Fan 3
    $("#fan3Toggle").off('change').on('change', function () {
        console.log('On load inside fan4Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;
        $(this).prop("checked", newVal === 1);
       // expectedFan3OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 3);
    });

    // Fan 4
    $("#fan4Toggle").off('change').on('change', function () {
        console.log('On load inside fan4Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;

        //expectedFan4OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 4);
    });

    // Fan 5
    $("#fan5Toggle").off('change').on('change', function () {
        console.log('On load inside fan5Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;

       // expectedFan5OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 5);
    });

    // Fan 6
    $("#fan6Toggle").off('change').on('change', function () {
        console.log('On load inside fan6Toggle');
        var newVal = $(this).is(":checked") ? 1 : 0;

        //expectedFan6OnOff = newVal;

        var rackId = $('#selectRackId').val();
        updateFanStatus(rackId, newVal, 6);
    });

	/*	for (let i = 1; i <= 6; i++) {
	    $('#fan' + i + 'Toggle').off('change').on('change', function () {
	        var newVal = $(this).is(':checked') ? 1 : 0;
	        $(this).prop('checked', newVal === 1);
	        var rackId = $('#selectRackId').val();
	        updateFanStatus(rackId, newVal, i);
	    });
	}*/

    // keyPadResetButtonACTIVE/BLOCKED
    var statusText = $('#rackKeypadStatus').text().trim();
    var rackId = $('#selectRackId').val();
    var Id = $('#uniqueId').val();

  //  updateLockStatus(rackId, statusText, Id);

    function updateLockStatus(rackId, keypadStatusText, id) {
        var requestParams = {};
        requestParams['rackId'] = rackId;
        requestParams['keypadStatus'] = keypadStatusText;
        requestParams['id'] = id;
        console.log("Sending updateLockStatus requestParams: ", requestParams);

        $.ajax({
            url: "adminPanelRest/updateKeypadStatus",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(requestParams),
            success: function (response) {
                console.log("updateLockStatus keyPadResetButtonACTIVE/BLOCKED successful:", response);
            },
            error: function (error) {
                console.error("Update failed:", error);
            }
        });
    }


    // Input Voltage
    var inputVoltage = parseFloat(document.getElementById("inputVoltage").innerText.trim());
    var inputVoltageImage = document.getElementById("inputVoltageImage");

    if (inputVoltage <= -20 || inputVoltage >= 99) {
        inputVoltageImage.src = "images/redInputVoltage.jpeg";
    } else {
        inputVoltageImage.src = "images/inputvoltage.png";
    }


	////////////////////// Last Updated Time /////////////////////

	var rawTime = document.getElementById("lastTimeRaw").innerText;
	formatAndDisplayTime(rawTime);

	function formatAndDisplayTime(rawTime) {
	    try {
	        var dt = new Date(rawTime);
	        var year = dt.getFullYear();
	        var month = String(dt.getMonth() + 1).padStart(2, '0');
	        var day = String(dt.getDate()).padStart(2, '0');
	        var hour = String(dt.getHours()).padStart(2, '0');
	        var minute = String(dt.getMinutes()).padStart(2, '0');
	        var second = String(dt.getSeconds()).padStart(2, '0');
	        var formatted = `${day}-${month}-${year} ${hour}:${minute}:${second}`;
	        $('#lastTimeFormatted').text(formatted);
	    } catch (err) {
	        $('#lastTimeFormatted').text('Invalid date');
	    }
	}

    function fetchData(inputParams) {
        console.log("inside fetch all function ");
        $.ajax({
            url: 'adminPanelRest/fetchDetailsByRackId',
            method: 'POST',
            data: JSON.stringify(inputParams),
            contentType: 'application/json',
            dataType: 'json',
            success: function (response) {
                var totalResult = response.result;
                console.log('totalResult: ' + JSON.stringify(totalResult));

                var rackContent = totalResult.responseRackDetails.result.content;
                var fanContent = totalResult.responseFanDetails.result.content;
                var lockContent = totalResult.responseLockDetails.result.content;
                var cameraContent = totalResult.responseCameraDetails.result.content;
				var updateOperationFetchAll = totalResult.responseFetchAllUpdate.result.content;
				var imageListFetchAll = totalResult.responseImageListFetchAll.result.content;

				console.log('imageListFetchAll: ' + imageListFetchAll);
				console.log('imageListFetchAll[0].imageList: ' + imageListFetchAll[0].imageList);

				var lastModified = rackContent[0].lastModifiedAt || '';
				$('#lastTimeRaw').text(lastModified);
				formatAndDisplayTime(lastModified);

				// Assign values from rackContent R, L, F, C CIRCLES
				var healthRack = rackContent[0].healthRack;
				var healthLock = rackContent[0].healthLock;
				var healthFan =  rackContent[0].healthFan;
				var healthCamera = rackContent[0].healthCamera;

				if (healthRack !== 'ACTIVE') {
				    healthLock = 'INACTIVE';
				    healthFan = 'INACTIVE';
				    healthCamera = 'INACTIVE';
				}

				// Helper function to convert status to class
				function getColorClass(status) {
				    return status === 'ACTIVE' ? 'green' : 'red';
				}

				// Update DOM using jQuery
				$('#circle5').removeClass('green red').addClass(getColorClass(healthRack));
				$('#circle6').removeClass('green red').addClass(getColorClass(healthLock));
				$('#circle7').removeClass('green red').addClass(getColorClass(healthFan));
				$('#circle8').removeClass('green red').addClass(getColorClass(healthCamera));


				// You can log the final values here if needed
				console.log('Processed Values:');
				console.log('healthLock: ' + healthLock);
				console.log('healthFan: ' + healthFan);
				console.log('healthCamera: ' + healthCamera);

                $('#deviceId').text(rackContent[0].rackId || 'N/A');
                /*$('#lastTimeRaw').text(rackContent[0].lastModifiedAt || 'N/A');*/
                $('#racklocation').text(rackContent[0].location || 'N/A');
                $('#rackKeypadStatus').text(rackContent[0].keypadStatus || 'N/A');
                $('#camera').attr('src', cameraContent[0].imageURL);

                $('#humidityStatus').html('<b>' + (fanContent[0].humidity || 'N/A') + '</b>');
                $('#tempAmbient').html('<b>' + (fanContent[0].tempAmbient || 'N/A') + '</b>');
                $('#tempCabinet').html('<b>' + (fanContent[0].tempCabinet || 'N/A') + '</b>');
                $('#doorStatus').html('<b>' + (fanContent[0].door || 'N/A') + '</b>');

                $('#outputVoltage').html('<b>' + (fanContent[0].usys || 'N/A') + '</b>');
                $('#inputVoltage').html('<b>' + (fanContent[0].usys || 'N/A') + '</b>');

                // Flood
                var floodVal = fanContent[0].waterLogging;
                $('#floodImage').attr('src', floodVal == 1 ? 'images/HighFlood.jpeg' : 'images/flood.png');

                // Smoke
                var smokeVal = fanContent[0].smoke;
                $('#smokeImage').attr('src', smokeVal == 1 ? 'images/fire.png' : 'images/Smoke2.jpeg');

                // High Voltage
                var highTempVal = fanContent[0].usysHigh;
                $('#highVoltage').attr('src', highTempVal == 1 ? 'images/highVoltageRed.png' : 'images/highVoltage.png');

                // Low Voltage
                var lowTempVal = fanContent[0].usysLow;
                $('#lowVoltage').attr('src', lowTempVal == 1 ? 'images/redlowVoltage.jpeg' : 'images/lowVoltage.jpeg');

                // Cabinet Temperature
                var hrt = fanContent[0].hrt;
                $('#highCabinetImage').attr('src', hrt == 1 ? 'images/redCabinet.png' : 'images/cabinet.png');

                var lrt = fanContent[0].lrt;
                $('#lowCabinetImage').attr('src', lrt == 1 ? 'images/blueCabinet.jpeg' : 'images/cabinet.png');

                // Water Leakage
                var waterLeakage = fanContent[0].waterLeakage;
                $('#waterImage').attr('src', waterLeakage == 1 ? 'images/redDroplets.jpeg' : 'images/Droplets.jpeg');

                // Wrong password attempts visual update + 		 //keyPadResetButtonACTIVE/BLOCKED
                $('#circle1').toggleClass('red', lockContent[0].wrongPasswordAttempts >= 1).toggleClass('gray', lockContent[0].wrongPasswordAttempts < 1);
                $('#circle2').toggleClass('red', lockContent[0].wrongPasswordAttempts >= 2).toggleClass('gray', lockContent[0].wrongPasswordAttempts < 2);
                $('#circle3').toggleClass('red', lockContent[0].wrongPasswordAttempts >= 3).toggleClass('gray', lockContent[0].wrongPasswordAttempts < 3);

                // Check if wrong attempts reached 3, then update keypad status
                let statusText = '';
                if (lockContent[0].wrongPasswordAttempts >= 3) {
                    $('#rackKeypadStatus').text('BLOCKED').removeClass('active').addClass('blocked');
                    statusText = 'BLOCKED';
					var rackId = rackContent[0].rackId;
	                var Id = rackContent[0].id;
					if(rackContent[0].keypadStatus != "BLOCKED") {
						updateLockStatus(rackId, statusText, Id);
					}
                } else {
                    $('#rackKeypadStatus').text('ACTIVE').removeClass('blocked').addClass('active');
                    statusText = 'ACTIVE';
					var rackId = rackContent[0].rackId;
	                var Id = rackContent[0].id;
					if(rackContent[0].keypadStatus != "ACTIVE") {
						updateLockStatus(rackId, statusText, Id);
					}
                }

                // Door Image
                var status = document.getElementById("doorStatus").innerText;

                function updateDoorImage(status) {
                    var doorImage = document.getElementById("doorImage");
                    var doorStatusDiv = document.querySelector(".door-status");
                    var trimmedStatus = status.trim();

                    doorImage.src = trimmedStatus === "1" ? "images/DoorOpen.jpeg" : "images/doorClosed.png";

                    doorStatusDiv.innerHTML = trimmedStatus === "1"
                        ? 'Door Status: <br><b><span style="color: red;">Open</span></b>'
                        : 'Door Status: <br><b><span style="color: green;">Closed</span></b>';
                }
                updateDoorImage(status);

                // Input Voltage Image Update
                function updateinputVoltage() {
                    var inputVoltage = parseFloat(document.getElementById("inputVoltage").innerText.trim());
                    var inputVoltageImage = document.getElementById("inputVoltageImage");
                    inputVoltageImage.src = (inputVoltage <= -20 || inputVoltage >= 99) ? "images/redInputVoltage.jpeg" : "images/inputvoltage.png";
                }
                updateinputVoltage();

				// AccessByPass Image
				var accessVal = lockContent[0].accessBypass;
				$('#accessImage').attr('src', accessVal == 1 ? 'images/icons8-access-50(black).png' : 'images/icons8-access-50(red).png');

				if (lockContent[0].accessBypass == 1) {
				    $('#accessToggle').prop("checked", true);
				} else {
				    $('#accessToggle').prop("checked", false);
				}

                // FAN IMAGE
                for (var i = 1; i <= 6; i++) {
                    var fanFailValue = fanContent[0][`fan${i}Fail`];
                    var imageSrc;

                    if (fanFailValue == 0) {
                        imageSrc = "images/fanGreen.jpeg";  // Fan Green when 0
                    } else if (fanFailValue == 1) {
                        imageSrc = "images/fanRed.jpeg";    // Fan Red when 1
                    } else if (fanFailValue == 2) {
                        imageSrc = "images/fanGrey.jpeg";  // Fan Black when 2
                    } else {
                        imageSrc = "images/fanBlue.jpeg"; // Default image when none of the above
                    }

                    $(`#fan${i}Icon`).attr("src", imageSrc);
                }

				// Relay IMAGE
				for (var i = 1; i <= 2; i++) {
				    var relayKey = `relay${i}OnOff`;
				    var relayVal = fanContent[0][relayKey];
				    $(`#relay${i}Icon`).attr("src", relayVal == 1 ? "images/load.png" : "images/redLoad.png");
				}

                 //FanControllerToggle Image
				var fanControlVal = updateOperationFetchAll[0].fanController;
				$('#icon1').attr('src', fanControlVal == 1 ? 'images/iconGreen.jpeg' : 'images/iconBlack.jpeg');

				$('#icon2').attr('src', fanControlVal == 1 ? 'images/iconBlack.jpeg' : 'images/iconGreen.jpeg');

                // FAN TOGGLE BUTTONS
                var fanData = updateOperationFetchAll[0];

                for (var i = 1; i <= 6; i++) {
                    (function (i) {
                        var toggleSelector = `#fan${i}Toggle`;
                        var key = `fan${i}OnOff`;

                        if (fanData.hasOwnProperty(key)) {
                            var isChecked = Number(fanData[key]) === 1;
                            console.log(`Setting ${toggleSelector} to ${isChecked} (from value ${fanData[key]})`);

                            if ($(toggleSelector).length) {
                                $(toggleSelector).prop("checked", isChecked);
                            } else {
                                console.warn(`Toggle not found: ${toggleSelector}`);
                            }
                        }

                    })(i);
                }

                // Relay TOGGLE
                var relayData = updateOperationFetchAll[0];

                for (var i = 1; i <= 2; i++) {
                    (function (i) {
                        var toggleSelector = `#relay${i}Toggle`;
                        var key = `relay${i}OnOff`;

                        if (relayData.hasOwnProperty(key)) {
                            var isChecked = Number(relayData[key]) === 1;
                            console.log(`Setting ${toggleSelector} to ${isChecked} (from value ${relayData[key]})`);

                            if ($(toggleSelector).length) {
                                $(toggleSelector).prop("checked", isChecked);
                            } else {
                                console.warn(`Toggle not found: ${toggleSelector}`);
                            }
                        }

                    })(i);
                }

                // FanController TOGGLE (Manual Mode)

                // Fetching the first element from the updateOperationFetchAll array and assigning it to fanData.
                var fanData = updateOperationFetchAll[0];

                // Defining the selector for the fan control toggle button (checkbox).
                var fanControlSelector = '#fanControlToggle';

                // Defining the key to access the fanController value in the fanData.
                var fanControlKey = 'fanController';

                // Checking if the fanData object contains the fanController key.
                if (fanData.hasOwnProperty(fanControlKey)) {
                    // If fanController exists, convert the value to a number and check if it's equal to 1 (on state).
                    var isFanChecked = Number(fanData[fanControlKey]) === 1;

                    // Log the value that is being set to the fan control toggle (for debugging purposes).
                    console.log(`Setting ${fanControlSelector} to ${isFanChecked} (from value ${fanData[fanControlKey]})`);

                    // Check if the fan control toggle exists in the DOM, and then set its checked property.
                    if ($(fanControlSelector).length) {
                        // Set the toggle to checked if isFanChecked is true (fan is on), or unchecked if false (fan is off).
                        $(fanControlSelector).prop("checked", isFanChecked);
                    } else {
                        // If the toggle element doesn't exist, log a warning.
                        console.warn(`Toggle not found: ${fanControlSelector}`);
                    }
                }

                // Attach a change event handler for the fan control toggle (when the user interacts with the toggle).
                $(fanControlSelector).off('change').on('change', function () {
                    // Log a message whenever the fanControlToggle state is changed (for debugging purposes).
                    console.log('fanControlToggle changed');

                    // Check whether the toggle is checked or unchecked. If checked, set newVal to 1, else to 0.
                    var newVal = $(this).is(":checked") ? 1 : 0;

                    // Retrieve the rack ID from the UI element (likely a dropdown or hidden input field).
                    var rackId = $('#selectRackId').val();

                    // Log a message indicating that the fan controller status is being updated (for debugging purposes).
                    console.log('Updating fan controller status...');

                    // Call the updateFanController function to send the new state (1 for on, 0 for off) and rackId to the backend.
                    updateFanController(rackId, newVal);
					updateFanToggles();
                });
				updateFanToggles();
            }
        });
    }
	setInterval(function () {
	    var selectedRackId = $('#rackSelect').val();
	    if (selectedRackId) {
	        fetchData({ rackId: selectedRackId });
	    }
	}, 5000);


});