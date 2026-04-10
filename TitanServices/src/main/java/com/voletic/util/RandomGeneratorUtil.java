package com.voletic.util;

import java.util.Random;

public class RandomGeneratorUtil {
	
	public static String getRandomSecurityCode() {

		//As per security best practices recommended by the Security Audit team, the Security Code should be alpha numeric with minimum length of 6 characters
		int length = 6;

		//Difficult to identify characters like "1", "I", "O", "0" etc. are not used while generating SecurityCode
		char[] capitalAlphabetChoices = "ABCDEFGHJKLMNPQRSTUVWXYZ".toCharArray();
		char[] numberChoices = "23456789".toCharArray();

		char[] randomSecurityCodeArray = new char[length];

		Random random = new Random();

		for (int i = 0; i < 3; ++i) {

			randomSecurityCodeArray[i] = numberChoices[random.nextInt(numberChoices.length)];
		}

		for (int i = 3; i < length; ++i) {

			randomSecurityCodeArray[i] = capitalAlphabetChoices[random.nextInt(capitalAlphabetChoices.length)];
		}

		shuffleArray(randomSecurityCodeArray);

		return new String(randomSecurityCodeArray);
	}
	
	private static void shuffleArray(char[] array) {// Implementing Fisher�Yates shuffle

		Random random = new Random();

		for (int i = array.length - 1; i > 0; i--) {

			int index = random.nextInt(i + 1);

			// Simple swap
			char a = array[index];
			array[index] = array[i];
			array[i] = a;
		}
	}

}
