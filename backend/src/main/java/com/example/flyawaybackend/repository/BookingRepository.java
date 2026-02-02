package com.example.flyawaybackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.flyawaybackend.model.Booking;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
}
