package com.sujit.voting.service;

import com.sujit.voting.dto.CreateUserRequest;
import com.sujit.voting.dto.UpdateUserRequest;
import com.sujit.voting.dto.UserDTO;
import com.sujit.voting.entity.UserEntity;
import com.sujit.voting.enums.Role;
import com.sujit.voting.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ModelMapper modelMapper;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, ModelMapper modelMapper) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.modelMapper = modelMapper;
    }

    public UserDTO createUser(CreateUserRequest request, Role creatorRole) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Role validation logic
        if (creatorRole == Role.COMPANY_ADMIN && request.getRole() != Role.EMPLOYEE) {
            throw new RuntimeException("Company Admin is only allowed to create Employee users.");
        }
        if (creatorRole == Role.EMPLOYEE) {
            throw new RuntimeException("Employees cannot create users");
        }

        UserEntity user = modelMapper.map(request, UserEntity.class);
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        UserEntity savedUser = userRepository.save(user);
        return modelMapper.map(savedUser, UserDTO.class);
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user -> modelMapper.map(user, UserDTO.class))
                .collect(Collectors.toList());
    }

    public UserDTO getUserById(UUID id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return modelMapper.map(user, UserDTO.class);
    }

    public UserDTO updateUser(UUID id, UpdateUserRequest request, Role updaterRole) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getName() != null)
            user.setName(request.getName());
        if (request.getPhone() != null)
            user.setPhone(request.getPhone());
        if (request.getProfilePicture() != null)
            user.setProfilePicture(request.getProfilePicture());

        // Only Super Admin can update roles
        if (request.getRole() != null) {
            if (updaterRole == Role.SUPER_ADMIN) {
                user.setRole(request.getRole());
            } else {
                throw new RuntimeException("Only Super Admin can update roles");
            }
        }

        UserEntity updatedUser = userRepository.save(user);
        return modelMapper.map(updatedUser, UserDTO.class);
    }

    public void deleteUser(UUID id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(id);
    }

    public void resetPassword(UUID id, String newPassword) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }
}
