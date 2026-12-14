package com.carrental.backend.repository;

import com.carrental.backend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

import java.time.LocalDate;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    boolean existsByCar_IdAndStatusAndPickupDateLessThanAndReturnDateGreaterThan(
            Long carId,
            String status,
            LocalDate requestedReturnDate,
            LocalDate requestedPickupDate
    );
    Optional<Booking> findByIdAndCustomerEmailIgnoreCaseAndStatusAndReturnDateBefore(
            Long id,
            String customerEmail,
            String status,
            LocalDate date
    );
}
