package com.aravind.hiresmart.dto;

import com.aravind.hiresmart.model.Role;

public class LoginResponseDTO {

    private String token;
    private Role role;
    private Long userId;
    private String name;

    public LoginResponseDTO() {}

    public LoginResponseDTO(String token, Role role, Long userId, String name) {
        this.token = token;
        this.role = role;
        this.userId = userId;
        this.name = name;
    }

    public String getToken() { return token; }
    public Role getRole() { return role; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
}
