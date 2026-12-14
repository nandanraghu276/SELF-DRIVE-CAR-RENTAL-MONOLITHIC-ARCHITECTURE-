
package com.carrental.backend.controller;
import java.util.List;
import com.carrental.backend.entity.Booking;
import com.carrental.backend.service.BookingService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import com.carrental.backend.service.OtpService;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController

@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    private final OtpService otpService;

    public BookingController(
            BookingService bookingService,
            OtpService otpService) {
        this.bookingService = bookingService;
        this.otpService = otpService;
    }

    @PostMapping
    public Booking createBooking(
            @RequestBody Booking booking,
            Authentication authentication) {

        String email = authentication.getName();
        System.out.println("Logged-in email: " + email);
        if (!otpService.consumeVerifiedEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Please verify your email before booking!"
            );
        }

        booking.setCustomerEmail(email);

        return bookingService.createBooking(booking);
    }
    @GetMapping
    public List<Booking> getAllBookings(Authentication authentication) {
        String email = authentication.getName();

        return bookingService.getAllBookings()
                .stream()
                .filter(booking ->
                        booking.getCustomerEmail() != null
                                && booking.getCustomerEmail().equalsIgnoreCase(email))
                .toList();
    }
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin")
    public List<Booking> getAllBookingsForAdmin() {
        return bookingService.getAllBookings();
    }

    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(
            @PathVariable Long id,
            Authentication authentication) {

        return bookingService.cancelBooking(
                id, authentication.getName());
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/admin/{id}/cancel")
    public Booking adminCancelBooking(@PathVariable Long id) {
        return bookingService.adminCancelBooking(id);
    }
}
