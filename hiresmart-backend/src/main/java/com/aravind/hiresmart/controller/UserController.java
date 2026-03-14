package com.aravind.hiresmart.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.aravind.hiresmart.dto.LoginRequestDTO;
import com.aravind.hiresmart.dto.LoginResponseDTO;
import com.aravind.hiresmart.dto.UserResponseDTO;
import com.aravind.hiresmart.model.User;
import com.aravind.hiresmart.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponseDTO registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public LoginResponseDTO loginUser(@RequestBody LoginRequestDTO loginRequest) {
        return userService.loginUser(loginRequest);
    }

    // Get All Users API (for testing/admin)
    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userService.getAllUsers();
    }
}