package com.sujit.voting.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
public class PollDTO {
    private UUID id;
    private String title;
    private String description;
    private UserDTO createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime endDate;
    private List<PollOptionDTO> options;
    private boolean voted;
}
