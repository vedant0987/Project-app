package com.example.flyawaybackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.flyawaybackend.model.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
