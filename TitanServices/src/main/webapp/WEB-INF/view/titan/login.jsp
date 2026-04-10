<%@ page language="java" contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="utf-8">
   <meta content="width=device-width, initial-scale=1.0" name="viewport">
   <title>Login</title>
   <meta content="" name="description">
   <meta content="" name="keywords">
   <link rel="icon" type="image/png" href="images/titanSymbol.png" />  <!-- href="images/logoTitan.jpeg" -->

   <!-- Google Fonts -->
   <link href="https://fonts.gstatic.com" rel="preconnect">
   <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Nunito:300,300i,400,400i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i" rel="stylesheet">

   <!-- Vendor CSS Files -->
   <link href="css/bootstrap.min.css" rel="stylesheet">

   <!-- Template Main CSS File -->
   <link href="css/style.css" rel="stylesheet">

   <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
</head>

    <body>
        <main>
           <!--  <div class="Login_Box"></div> -->
           <div class="loginWrapper">
              <div class="container">
                 <section class="section register min-vh-100 d-flex flex-column align-items-center justify-content-center">
                    <div class="container">
                       <div class="row justify-content-center mt-0">
                          <div class="col-lg-5 col-md-6">
                             <div class="d-flex justify-content-center adminLogo">
                                <a href="index.html" class="logo d-flex align-items-center w-auto">
                                   <img src="images/logoTitan.jpeg" alt="">
                                </a>
                             </div>

                             <!-- Login Card -->
                             <div class="card shadow-lg">
                                <div class="card-body">
                                   <div>
                                      <h5 class="card-title text-center pb-0 fs-4">Login to Your Account</h5>
                                      <p class="text-center text-muted">Enter your UserName & Password to login</p>
                                   </div>

                                   <!-- Username Field -->
                                   <div class="mb-3">
                                      <label for="username" class="form-label">Username</label>
                                      <div class="input-group">
                                         <input type="text" class="form-control" id="username" placeholder="Enter User Name" required>
                                      </div>
                                   </div>

                                   <!-- Password Field -->
                                   <div class="mb-3">
                                      <label for="password" class="form-label">Password</label>
                                      <input type="password" class="form-control" id="password" placeholder="Enter Password" required>
                                   </div>

                                   <!-- Login Button -->
                                   <div>
                                      <button class="btn btn-primary w-100" id="login" type="submit">Login</button>
                                   </div>

                                   <!-- Error Message -->
                                   <div>
                                      <p id="errorMessage" style="color: red; display: none;"></p>
                                   </div>
                                </div>
                             </div>

                          </div>
                       </div>
                    </div>
                 </section>
              </div>
           </div>
        </main>

        <div class="modal fade modal-custom" id="alert" tabindex="-1">
           <div class="modal-dialog modal-dialog-centered modal-sm">
              <div class="modal-content alert-success-box">

                 <button type="button" class="close modern-close" data-dismiss="modal">
                    &times;
                 </button>

                 <div class="modal-body text-center">
                    <div class="alert-icon success">✓</div>

                    <h6 class="modal-title mt-3">Success</h6>

                    <p class="alert-message">
                       Login successful
                    </p>

                    <button type="button" class="btn btn-success btn-sm mt-3 px-4 close-modal">
                       OK
                    </button>
                 </div>

              </div>
           </div>
        </div>

        <a href="#" class="back-to-top d-flex align-items-center justify-content-center">
           <i class="bi bi-arrow-up-short"></i>
        </a>

        <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
        <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
        <script src="js/login.js"></script>
    </body>
</html>
