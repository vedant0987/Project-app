package com.example.flyawaybackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.flyawaybackend.model.User;
import com.example.flyawaybackend.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    // Signup
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        try {
            userService.signup(user);
            return "Signup successful!";
        } catch (Exception e) {
            return "Signup failed: " + e.getMessage();
        }
    }

    // Login
    @PostMapping("/login")
    public String login(@RequestBody User user) {
        try {
            userService.login(user.getEmail(), user.getPassword());
            return "Login successful!";
        } catch (Exception e) {
            return "Login failed: " + e.getMessage();
        }
    }
}
