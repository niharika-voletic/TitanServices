$(document).ready(function() {
	
	$('#login').click(function() {
        /* ---------------check login details through Ajax Post request---------------------*/
		var username = $("#username").val();
		var password = $("#password").val();

		if(username.length == 0) {
			$("#username").attr("placeholder", "Enter your username");
			$("#username").css('border-color', 'red');
			$("#username").focus();
			return;
		} else if(password.length == 0) {
			$("#username").css('border-color', '');
			
			$("#password").attr("placeholder", "Enter your password");
			$("#password").css('border-color', 'red');
			$("#password").focus();
			return;
		}
		//console.log('helloo login');

		if(username != "" && username != 'undefined' && password != "" && password != 'undefined') {
			
			var inputParams = {};
			inputParams['username']=username;
			inputParams['password']=password;
			console.log('inputParams : '+JSON.stringify(inputParams));

			$.ajax({
			    type: "POST",
			    url: "/titan-ui/titanRest/loginAction",
			    data: JSON.stringify(inputParams),
			    dataType: 'json',
			    contentType: "application/json; charset=utf-8",
			    success: function(result) {
					console.log('result :  '+JSON.stringify(result));
			        if (result.status === "SUCCESS") {
			            showAlert('Success', result.message);
			            console.log("User Data:", result.result);
			        } else {
			            $("#errorMessage")
			                .text(result.message)
			                .css("color", "red")
			                .show()
			                .delay(5000)
			                .fadeOut();

			            console.log('Invalid login');
			        }
			    },
			    error: function(err) {
			        console.log("Server error", err);
			    }
			});

		}
	});

    /*	---------------Show Error or success message in modal---------------------	*/
    function showAlert(status, message) {
      $('.modal-title').text(status);
      $('.alert-message').text(message);

      $('#alert').modal('show');

      // Redirect after 3 seconds
      setTimeout(function () {
        $('#alert').modal('hide');
        window.location.href = '/titan-ui/titan/titanDashboard2';
      }, 2000);
    }

});
