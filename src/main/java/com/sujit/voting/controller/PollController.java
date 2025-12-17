package com.sujit.voting.controller;

import com.sujit.voting.dto.ApiResponse;
import com.sujit.voting.dto.CreatePollRequest;
import com.sujit.voting.dto.PollDTO;
import com.sujit.voting.service.PollService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/polls")
public class PollController {

    private final PollService pollService;

    public PollController(PollService pollService) {
        this.pollService = pollService;
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_COMPANY_ADMIN')")
    public ResponseEntity<ApiResponse<PollDTO>> createPoll(@Valid @RequestBody CreatePollRequest request,
            Authentication authentication) {
        PollDTO poll = pollService.createPoll(request, authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Poll created successfully", poll));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<PollDTO>>> getAllPolls(Authentication authentication) {
        List<PollDTO> polls = pollService.getAllPolls(authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Polls retrieved successfully", polls));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PollDTO>> getPollById(@PathVariable UUID id) {
        PollDTO poll = pollService.getPollById(id);
        return ResponseEntity.ok(ApiResponse.success("Poll retrieved successfully", poll));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_COMPANY_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deletePoll(@PathVariable UUID id) {
        pollService.deletePoll(id);
        return ResponseEntity.ok(ApiResponse.success("Poll deleted successfully", null));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_COMPANY_ADMIN')")
    public ResponseEntity<ApiResponse<PollDTO>> updatePoll(@PathVariable UUID id,
            @Valid @RequestBody CreatePollRequest request) {
        PollDTO poll = pollService.updatePoll(id, request);
        return ResponseEntity.ok(ApiResponse.success("Poll updated successfully", poll));
    }
}
