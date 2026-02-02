package com.example.flyawaybackend.service;

import com.example.flyawaybackend.model.Contact;
import com.example.flyawaybackend.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    // Save contact message to database
    public Contact saveContact(Contact contact) {
        // Here you can add additional logic, validation, etc.
        return contactRepository.save(contact);
    }
}
