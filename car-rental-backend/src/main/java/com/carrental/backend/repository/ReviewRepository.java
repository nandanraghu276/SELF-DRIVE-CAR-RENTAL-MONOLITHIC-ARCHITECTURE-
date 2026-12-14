package com.carrental.backend.repository;

import com.carrental.backend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    boolean existsByBooking_Id(Long bookingId);

    List<Review> findByCar_Id(Long carId);

    Optional<Review> findByBooking_Id(Long bookingId);
}