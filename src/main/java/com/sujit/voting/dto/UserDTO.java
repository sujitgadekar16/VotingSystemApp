package com.sujit.voting.dto;

import com.sujit.voting.enums.Role;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class UserDTO {
    private UUID id;
    private String name;
    private String email;
    private String phone;
    private String profilePicture;
    private Role role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
