package com.carrental.backend.controller;

import com.carrental.backend.entity.Review;
import com.carrental.backend.service.ReviewService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/{bookingId}")
    public Review addReview(
            @PathVariable Long bookingId,
            @RequestBody ReviewRequest request,
            Authentication authentication) {

        return reviewService.addReview(
                bookingId,
                authentication.getName(),
                request.rating(),
                request.comment()
        );
    }

    @GetMapping("/car/{carId}")
    public List<Review> getReviewsByCar(@PathVariable Long carId) {
        return reviewService.getReviewsByCar(carId);
    }

    public record ReviewRequest(int rating, String comment) {}
}