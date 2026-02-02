package com.example.flyawaybackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.flyawaybackend.model.User;
import com.example.flyawaybackend.repository.UserRepository;

import java.util.List;

@RestController
@RequestMapping("/api/users") // all routes here start with /api/users
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // --- Get all users ---
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // --- Get user by ID ---
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // --- Update user ---
    @PutMapping("/{id}")
    public String updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        return userRepository.findById(id).map(user -> {
            user.setFullname(updatedUser.getFullname());
            user.setEmail(updatedUser.getEmail());
            user.setPassword(updatedUser.getPassword());
            userRepository.save(user);
            return "✅ User updated successfully!";
        }).orElse("❌ User not found!");
    }

    // --- Delete user ---
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return "✅ User deleted successfully!";
        }
        return "❌ User not found!";
    }
}
