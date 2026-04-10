package com.voletic.util;

import java.util.Date;

public class PrintUtil {

    public static void print(String text) {
        Date currentDate = new Date();
        System.out.print(currentDate +" : "+ text);
    }

    public static void println(String text) {
        Date currentDate = new Date();
        System.out.println(currentDate +" : "+ text);
    }

    public static void print(String text, String value) {
        Date currentDate = new Date();
        System.out.print(currentDate +" : "+ text +" : "+ value);
    }

    public static void println(String text, String value) {
        Date currentDate = new Date();
        System.out.println(currentDate +" : "+ text +" : "+ value);
    }

    public static void print(String text, Object value) {
        Date currentDate = new Date();
        System.out.print(currentDate +" : "+ text +" : "+ value);
    }

    public static void println(String text, Object value) {
        Date currentDate = new Date();
        System.out.println(currentDate +" : "+ text +" : "+ value);
    }

    public static void main(String[] args) {
        print("Name", "Deepak");
    }

}
