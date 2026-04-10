<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/functions" prefix="fn" %>
<header id="header" class="header fixed-top d-flex align-items-center" style="background: #fff; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); border-bottom: 1px solid #ddd; position: fixed; top: -2px; right: 0px; left: 0px; z-index: 1030;">
    <!-- Menu and Rack Filter -->
    <div class="d-flex align-items-center gap-3">
        <div class="menuClick">
            <button class="menuClickbtn">
                <img src="images/menu.png" alt="Menu">
            </button>
        </div>
    </div>
    <!-- Default Button, render only on dashboard.jsp -->
    <c:if test="${fn:contains(pageContext.request.requestURI, 'dashboard.jsp')}">
        <button class="btn btn-outline-primary" id="defaultBtn" style="margin-left: 170px; margin-top: -5px;">Set Default Values</button>
    </c:if>
    <!-- Header Navigation -->
    <nav class="header-nav ms-auto">
        <ul class="d-flex align-items-center m-0">
            <!-- Calendar (Date Picker) -->
            <li class="nav-item d-flex align-items-center" style="margin-left: 15px;">
                <span data-icon="heroicons-outline:calendar" class="iconify" id="current-date" style="color: #555; font-weight: bold;"></span>
            </li>
            <!-- Time Watch (Clock) -->
            <li class="nav-item d-flex align-items-center" style="margin-left: 15px;">
                <span id="current-time" style="color: #555; font-weight: bold; margin-right: 20px;"></span>
            </li><br>
            <!-- PROFILE ICON -->
            <li class="nav-item dropdown">
                <!--   <i class="fas fa-user-circle"
                   id="profileDropdown"
                   data-bs-toggle="dropdown"
                   aria-expanded="false"
                   style="font-size:26px; cursor:pointer; color:#333;">
                </i> -->

                <img src="images/logout.png"
                     id="profileDropdown"
                     data-bs-toggle="dropdown"
                     aria-expanded="false"
                     alt="Profile"
                     style="width:26px; height:26px; cursor:pointer;">


                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="profileDropdown">
                    <li>
                        <a class="dropdown-item" href="logOut">Logout</a>
                    </li>
                </ul>
            </li>
        </ul>
    </nav>
</header>
<!-- Include Bootstrap and Font Awesome CDN for styles and icons -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<!-- <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"></script>-->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" rel="stylesheet">
<script src="js/header.js"></script>