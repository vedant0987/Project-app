package com.example.flyawaybackend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.flyawaybackend.model.User;
import com.example.flyawaybackend.repository.UserRepository;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User signup(User user) throws Exception {
        if(userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new Exception("User already exists");
        }
        return userRepository.save(user);
    }

    public User login(String email, String password) throws Exception {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if(userOpt.isEmpty()) throw new Exception("User not found");

        User user = userOpt.get();
        if(!user.getPassword().equals(password)) throw new Exception("Incorrect password");

        return user;
    }
}
