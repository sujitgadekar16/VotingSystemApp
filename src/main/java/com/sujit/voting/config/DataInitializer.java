package com.sujit.voting.config;

import com.sujit.voting.entity.UserEntity;
import com.sujit.voting.enums.Role;
import com.sujit.voting.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "sujitgadekar26@gmail.com";
        if (!userRepository.existsByEmail(adminEmail)) {
            UserEntity superAdmin = UserEntity.builder()
                    .name("sujit gadekar")
                    .email(adminEmail)
                    .phone("0000000")
                    .password(passwordEncoder.encode("admin"))
                    .role(Role.SUPER_ADMIN)
                    .build();

            userRepository.save(superAdmin);
            System.out.println("Default SUPER_ADMIN created.");
        }
    }
}
