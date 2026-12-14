
package com.carrental.backend.service;

import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpService {

    private final EmailService emailService;

    private final SecureRandom random = new SecureRandom();

    private final Map<String, OtpData> otpStorage =
            new ConcurrentHashMap<>();
    private final Map<String, Instant> verifiedEmails =
            new ConcurrentHashMap<>();

    public OtpService(EmailService emailService) {
        this.emailService = emailService;
    }


    public void generateAndSendOtp(String email) {

        String otp = String.format("%06d", random.nextInt(1000000));

        Instant expiryTime = Instant.now().plusSeconds(300);

        otpStorage.put(email, new OtpData(otp, expiryTime));

        emailService.sendOtpEmail(email, otp);
    }

    public boolean verifyOtp(String email, String otp) {

        OtpData data = otpStorage.get(email);

        if (data == null) {
            return false;
        }

        if (!Instant.now().isBefore(data.expiryTime())) {
            otpStorage.remove(email);
            return false;
        }

        if (data.otp().equals(otp)) {
            otpStorage.remove(email);

            verifiedEmails.put(
                    email.toLowerCase(),
                    Instant.now().plusSeconds(300)
            );

            return true;
        }

        return false;
    }

    private record OtpData(String otp, Instant expiryTime) {
    }
    public boolean consumeVerifiedEmail(String email) {

        Instant expiry = verifiedEmails.remove(email.toLowerCase());

        return expiry != null && Instant.now().isBefore(expiry);
    }
}
