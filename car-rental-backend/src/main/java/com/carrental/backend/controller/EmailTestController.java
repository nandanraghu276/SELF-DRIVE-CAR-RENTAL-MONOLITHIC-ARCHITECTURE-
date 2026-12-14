
package com.carrental.backend.controller;

import com.carrental.backend.service.EmailService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test-email")
public class EmailTestController {

    private final EmailService emailService;

    public EmailTestController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping
    public String testEmail(@RequestParam String email) {
        emailService.sendOtpEmail(email, "123456");
        return "Test email sent successfully!";
    }
}
