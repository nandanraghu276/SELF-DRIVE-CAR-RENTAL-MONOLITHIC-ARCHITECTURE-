
package com.carrental.backend.controller;

import com.carrental.backend.service.OtpService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class OtpController {

    private final OtpService otpService;


    public OtpController(OtpService otpService) {
        this.otpService = otpService;
    }

    @PostMapping("/send-otp")
    public ResponseEntity<String> sendOtp(
            @RequestBody OtpRequest request) {

        otpService.generateAndSendOtp(request.email());

        return ResponseEntity.ok("OTP sent successfully!");
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(
            @RequestBody OtpRequest request) {

        boolean verified = otpService.verifyOtp(
                request.email(), request.otp());

        if (verified) {
            return ResponseEntity.ok("OTP verified successfully!");
        }

        return ResponseEntity.badRequest()
                .body("Invalid or expired OTP!");
    }

    public record OtpRequest(String email, String otp) {
    }
}
