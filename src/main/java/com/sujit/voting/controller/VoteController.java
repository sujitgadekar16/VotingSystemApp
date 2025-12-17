package com.sujit.voting.controller;

import com.sujit.voting.dto.ApiResponse;
import com.sujit.voting.dto.VoteRequest;
import com.sujit.voting.dto.VoteResultDTO;
import com.sujit.voting.service.VoteService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/polls")
public class VoteController {

    private final VoteService voteService;

    public VoteController(VoteService voteService) {
        this.voteService = voteService;
    }

    @PostMapping("/{pollId}/vote")
    public ResponseEntity<ApiResponse<Void>> castVote(@PathVariable UUID pollId,
            @Valid @RequestBody VoteRequest request, Authentication authentication) {
        voteService.castVote(pollId, request.getOptionId(), authentication.getName());
        return ResponseEntity.ok(ApiResponse.success("Vote cast successfully", null));
    }

    @GetMapping("/{pollId}/results")
    public ResponseEntity<ApiResponse<List<VoteResultDTO>>> getPollResults(@PathVariable UUID pollId) {
        List<VoteResultDTO> results = voteService.getPollResults(pollId);
        return ResponseEntity.ok(ApiResponse.success("Poll results retrieved successfully", results));
    }
}
