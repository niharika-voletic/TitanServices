package com.voletic.util;

import java.awt.Color;
import java.awt.Font;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.util.HashMap;
import java.util.Map;

import javax.imageio.ImageIO;

import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;

// import com.sun.org.apache.xerces.internal.impl.dv.util.Base64;

@RestController
public class SecurityCodeRestController {
	
	@Autowired
	private HttpSession session;

	public static void main(String[] args) {
		new SecurityCodeRestController().generateSecurityCode();
	}
	
	@PostMapping("/generateSecurityCode")
	public Map<String,Object> generateSecurityCode() {
		
		Map<String,Object> securityCodeImageStringMap = null;

		try {

			int width = 90;
			int height = 22;

			//As per security best practices recommended by the Security Audit team, the SecurityCode should be alpha numeric with minimum length of 6 characters
			String securityCode = RandomGeneratorUtil.getRandomSecurityCode();

			session.setAttribute("securityCode", securityCode);

			Color backgroundColor = new Color(255, 0, 0);
			Color textColor = new Color(255, 255, 255);
			Font font = new Font("Verdana", Font.HANGING_BASELINE, 18);

			BufferedImage securityCodeImage = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);

			Graphics2D g = securityCodeImage.createGraphics();
			g.setColor(backgroundColor);
			g.fillRect(0, 0, width, height);

			g.setColor(textColor);
			g.setFont(font);
			g.drawString(securityCode, 2, 18);

			ByteArrayOutputStream securityCodeOutputStream = new ByteArrayOutputStream();

			ImageIO.write(securityCodeImage, "png", securityCodeOutputStream);
			
			byte[] securityCodeImageByteArray = securityCodeOutputStream.toByteArray();
			
			securityCodeImageStringMap = new HashMap<>();
			// securityCodeImageStringMap.put("imageString", Base64.encode(securityCodeImageByteArray));
			securityCodeImageStringMap.put("imageString", Base64.getEncoder().encodeToString(securityCodeImageByteArray));
						
		} catch (Exception e) {
			e.printStackTrace();
		}
		
		return securityCodeImageStringMap;

	}

}