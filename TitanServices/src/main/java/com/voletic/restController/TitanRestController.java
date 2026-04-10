package com.voletic.restController;

import com.voletic.model.APIResponse;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/titanRest")
@CrossOrigin("*")

public class TitanRestController {

	@PostMapping("/loginAction")
	public APIResponse login(@RequestBody Map<String, Object> requestParams) {

	    System.out.println("requestParams : " + requestParams);

	    String username = requestParams.get("username") != null
	            ? requestParams.get("username").toString()
	            : "";

	    String password = requestParams.get("password") != null
	            ? requestParams.get("password").toString()
	            : "";

	    APIResponse response = new APIResponse();

	    if ("admin".equals(username) && "admin@123".equals(password)) {
	        response.setStatus("SUCCESS");
	        response.setMessage("You are Login successfully");
	        
	        Map<String, Object> result = new HashMap<>();
	        result.put("username", username);
	        result.put("role", "ADMIN");
	        
	        response.setResult(result);
	    } else {
	        response.setStatus("FAIL");
	        response.setMessage("Invalid login details. Authentication failed due to invalid username or password.");
	        response.setResult(null);
	    }

	    return response;
	}


}
