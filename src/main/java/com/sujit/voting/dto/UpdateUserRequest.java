package com.sujit.voting.dto;

import com.sujit.voting.enums.Role;
import lombok.Data;

@Data
public class UpdateUserRequest {
    private String name;
    private String phone;
    private String profilePicture;
    private Role role; // Only admin can update role
}
