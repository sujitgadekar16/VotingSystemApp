package com.sujit.voting.service;

import com.sujit.voting.dto.VoteResultDTO;
import com.sujit.voting.entity.PollEntity;
import com.sujit.voting.entity.PollOptionEntity;
import com.sujit.voting.entity.UserEntity;
import com.sujit.voting.entity.VoteEntity;
import com.sujit.voting.repository.PollRepository;
import com.sujit.voting.repository.UserRepository;
import com.sujit.voting.repository.VoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class VoteService {

        private final VoteRepository voteRepository;
        private final PollRepository pollRepository;
        private final UserRepository userRepository;

        public VoteService(VoteRepository voteRepository, PollRepository pollRepository,
                        UserRepository userRepository) {
                this.voteRepository = voteRepository;
                this.pollRepository = pollRepository;
                this.userRepository = userRepository;
        }

        @Transactional
        public void castVote(UUID pollId, UUID optionId, String userEmail) {
                UserEntity user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                PollEntity poll = pollRepository.findById(pollId)
                                .orElseThrow(() -> new RuntimeException("Poll not found"));

                if (poll.getEndDate().isBefore(LocalDateTime.now())) {
                        throw new RuntimeException("Poll has expired");
                }

                if (voteRepository.existsByPollIdAndUserId(pollId, user.getId())) {
                        throw new RuntimeException("User has already voted in this poll");
                }

                if (user.getRole() == com.sujit.voting.enums.Role.SUPER_ADMIN) {
                        throw new RuntimeException("Super Admin cannot cast votes");
                }

                PollOptionEntity option = poll.getOptions().stream()
                                .filter(o -> o.getId().equals(optionId))
                                .findFirst()
                                .orElseThrow(() -> new RuntimeException("Option not found in this poll"));

                VoteEntity vote = VoteEntity.builder()
                                .poll(poll)
                                .option(option)
                                .user(user)
                                .build();

                voteRepository.save(vote);
        }

        public List<VoteResultDTO> getPollResults(UUID pollId) {
                PollEntity poll = pollRepository.findById(pollId)
                                .orElseThrow(() -> new RuntimeException("Poll not found"));

                List<Object[]> results = voteRepository.countVotesByPollId(pollId);

                // Map optionId -> count
                Map<UUID, Long> voteCounts = results.stream()
                                .collect(Collectors.toMap(
                                                row -> (UUID) row[0],
                                                row -> (Long) row[1]));

                return poll.getOptions().stream()
                                .map(option -> VoteResultDTO.builder()
                                                .optionId(option.getId())
                                                .optionText(option.getText())
                                                .voteCount(voteCounts.getOrDefault(option.getId(), 0L))
                                                .build())
                                .collect(Collectors.toList());
        }
}
