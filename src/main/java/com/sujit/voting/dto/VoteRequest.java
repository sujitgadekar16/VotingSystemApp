package com.sujit.voting.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class VoteRequest {
    @NotNull(message = "Option ID is required")
    private UUID optionId;
}
