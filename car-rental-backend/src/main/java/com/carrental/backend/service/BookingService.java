
package com.carrental.backend.service;
import java.util.List;
import com.carrental.backend.entity.Booking;
import com.carrental.backend.entity.Car;
import com.carrental.backend.repository.BookingRepository;
import com.carrental.backend.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.Objects;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;

    public BookingService(
            BookingRepository bookingRepository,
            CarRepository carRepository) {
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
    }


    public Booking createBooking(Booking booking) {
        System.out.println("Pickup Date: " + booking.getPickupDate());
        System.out.println("Return Date: " + booking.getReturnDate());
        // 1. Validate booking dates
        if (booking.getPickupDate() == null ||
                booking.getReturnDate() == null ||
                !booking.getReturnDate().isAfter(booking.getPickupDate())) {
            throw new IllegalArgumentException(
                    "Return date must be after pickup date");
        }

        // 2. Check whether car details are provided
        if (booking.getCar() == null || booking.getCar().getId() == null) {
            throw new IllegalArgumentException("Car ID is required");
        }

        // 3. Find the car
        Long carId = booking.getCar().getId();

        Car car = carRepository.findById(carId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Car not found"));

        // 4. Check overlapping dates against confirmed bookings
        boolean alreadyBooked =
                bookingRepository
                        .existsByCar_IdAndStatusAndPickupDateLessThanAndReturnDateGreaterThan(
                                carId,
                                "CONFIRMED",
                                booking.getReturnDate(),
                                booking.getPickupDate()
                        );

        if (alreadyBooked) {
            throw new IllegalArgumentException(
                    "Car is already booked for the selected dates");
        }

        // 5. Calculate rental price
        long days = ChronoUnit.DAYS.between(
                booking.getPickupDate(),
                booking.getReturnDate());

        double totalPrice = days * car.getPricePerDay();

        // 6. Set booking details
        booking.setCar(car);
        booking.setTotalPrice(totalPrice);
        booking.setStatus("CONFIRMED");

        booking.setPaymentOption(booking.getPaymentOption() == null
                ? "PAY_LATER"
                : booking.getPaymentOption());
        // 7. Save booking
        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }


    public Booking cancelBooking(Long bookingId, String userEmail) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        if (!Objects.equals(
                booking.getCustomerEmail() == null
                        ? null
                        : booking.getCustomerEmail().toLowerCase(),
                userEmail == null ? null : userEmail.toLowerCase())) {
            throw new IllegalArgumentException(
                    "You are not allowed to cancel this booking");
        }

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new IllegalArgumentException(
                    "Booking is already cancelled");
        }

        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }
    public Booking adminCancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new IllegalArgumentException(
                    "Booking is already cancelled");
        }

        booking.setStatus("CANCELLED");
        return bookingRepository.save(booking);
    }



}
