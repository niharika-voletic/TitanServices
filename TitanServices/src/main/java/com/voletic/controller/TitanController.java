package com.voletic.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/titan")
public class TitanController {

    @GetMapping({ "/", "/login" })
    public String login() {
        return "titan/login";
    }

    @GetMapping( "/logOut" )
    public String logout() {
        return "titan/login";
    }

    @GetMapping("/titanDashboard2")
    public String titanDashboard2() {
        return "titan/dashboard2";
    }

    @GetMapping("/movementHistory")
    public String movementHistory() {
        return "titan/movementHistory";
    }

    @GetMapping("/watchProfile")
    public String watchProfile() {
        return "titan/watchProfile";
    }

    @GetMapping("/mainDashboard")
    public String mainDashboard() {
        return "titan/mainDashboard";
    }
}
