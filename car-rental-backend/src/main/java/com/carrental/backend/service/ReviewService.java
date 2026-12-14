package com.carrental.backend.service;

import com.carrental.backend.entity.Booking;
import com.carrental.backend.entity.Review;
import com.carrental.backend.repository.BookingRepository;
import com.carrental.backend.repository.ReviewRepository;
import com.carrental.backend.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            BookingRepository bookingRepository,
            CarRepository carRepository) {
        this.reviewRepository = reviewRepository;
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
    }

    public Review addReview(
            Long bookingId,
            String customerEmail,
            int rating,
            String comment) {

        if (rating < 1 || rating > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        Booking booking = bookingRepository
                .findByIdAndCustomerEmailIgnoreCaseAndStatusAndReturnDateBefore(
                        bookingId,
                        customerEmail,
                        "CONFIRMED",
                        LocalDate.now()
                )
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Review allowed only after completing your booking"));

        if (reviewRepository.existsByBooking_Id(bookingId)) {
            throw new IllegalArgumentException(
                    "You have already reviewed this booking");
        }

        Review review = new Review();
        review.setBooking(booking);
        review.setCar(booking.getCar());
        review.setCustomerEmail(customerEmail);
        review.setRating(rating);
        review.setComment(comment);

        return reviewRepository.save(review);
    }

    public List<Review> getReviewsByCar(Long carId) {

        if (!carRepository.existsById(carId)) {
            throw new IllegalArgumentException("Car not found");
        }

        return reviewRepository.findByCar_Id(carId);
    }
}