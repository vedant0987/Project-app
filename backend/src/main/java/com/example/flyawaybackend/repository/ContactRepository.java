package com.example.flyawaybackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.flyawaybackend.model.Contact;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
}
