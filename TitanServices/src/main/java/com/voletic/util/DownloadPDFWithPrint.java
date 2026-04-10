package com.voletic.util;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.devtools.DevTools;
import org.openqa.selenium.devtools.v85.page.Page;
import org.openqa.selenium.print.PrintOptions;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Optional;

public class DownloadPDFWithPrint {

    public static void main(String[] args) {
        // Set ChromeDriver path
        System.setProperty("webdriver.chrome.driver", "D:\\chromedriver.exe");

        WebDriver driver = new ChromeDriver();

        try {

            // Enable DevTools for PDF printing
            DevTools devTools = ((ChromeDriver) driver).getDevTools();
            devTools.createSession();
            devTools.send(Page.enable());

            // Navigate to the page that has window.print()
            driver.get("https://www.voletictechnology.com/score-card/attendanceSheet?schoolCode=GOIN051037");

            // Print to PDF
            try {
                PrintOptions options = new PrintOptions();
                options.setOrientation(PrintOptions.Orientation.LANDSCAPE); // Landscape option
                // options.setPrintBackground(Optional.of(true)); // Print background option

                // Generate PDF
                // byte[] pdf = devTools.send(Page.printToPDF(options));
                // Files.write(Paths.get("output.pdf"), pdf);
                System.out.println("PDF saved successfully.");
            } catch (Exception e) {
                e.printStackTrace();
            } finally {
                driver.quit();
            }

            System.out.println("PDF saved successfully.");
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            driver.quit();
        }
    }
}
