package com.sujit.voting.service;

import com.sujit.voting.dto.CreatePollRequest;
import com.sujit.voting.dto.PollDTO;
import com.sujit.voting.entity.PollEntity;
import com.sujit.voting.entity.PollOptionEntity;
import com.sujit.voting.entity.UserEntity;
import com.sujit.voting.repository.PollRepository;
import com.sujit.voting.repository.UserRepository;
import com.sujit.voting.repository.VoteRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PollService {

    private final PollRepository pollRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final VoteRepository voteRepository;

    public PollService(PollRepository pollRepository, UserRepository userRepository, ModelMapper modelMapper,
            VoteRepository voteRepository) {
        this.pollRepository = pollRepository;
        this.userRepository = userRepository;
        this.modelMapper = modelMapper;
        this.voteRepository = voteRepository;
    }

    @Transactional
    public PollDTO createPoll(CreatePollRequest request, String creatorEmail) {
        UserEntity creator = userRepository.findByEmail(creatorEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        PollEntity poll = PollEntity.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .endDate(request.getEndDate())
                .createdBy(creator)
                .build();

        // Create options and associate with poll
        List<PollOptionEntity> options = request.getOptions().stream()
                .map(text -> PollOptionEntity.builder()
                        .text(text)
                        .poll(poll)
                        .build())
                .collect(Collectors.toList());

        poll.setOptions(options);

        PollEntity savedPoll = pollRepository.save(poll);
        return modelMapper.map(savedPoll, PollDTO.class);
    }

    public List<PollDTO> getAllPolls(String userEmail) {
        List<PollDTO> polls = pollRepository.findAll().stream()
                .map(poll -> modelMapper.map(poll, PollDTO.class))
                .collect(Collectors.toList());

        if (userEmail != null) {
            UserEntity user = userRepository.findByEmail(userEmail).orElse(null);
            if (user != null) {
                java.util.Set<UUID> votedPollIds = voteRepository.findAllByUserId(user.getId()).stream()
                        .map(vote -> vote.getPoll().getId())
                        .collect(Collectors.toSet());

                polls.forEach(poll -> poll.setVoted(votedPollIds.contains(poll.getId())));
            }
        }
        return polls;
    }

    public PollDTO getPollById(UUID id) {
        PollEntity poll = pollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Poll not found"));
        return modelMapper.map(poll, PollDTO.class);
    }

    public void deletePoll(UUID id) {
        if (!pollRepository.existsById(id)) {
            throw new RuntimeException("Poll not found");
        }
        pollRepository.deleteById(id);
    }

    @Transactional
    public PollDTO updatePoll(UUID id, CreatePollRequest request) {
        PollEntity poll = pollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Poll not found"));

        poll.setTitle(request.getTitle());
        poll.setDescription(request.getDescription());
        poll.setEndDate(request.getEndDate());

        // Logic to add NEW options only (simple append if count increases)
        // This is a basic implementation. For full edit, we need Option IDs.
        if (request.getOptions() != null && request.getOptions().size() > poll.getOptions().size()) {
            List<String> newOptionTexts = request.getOptions().subList(poll.getOptions().size(),
                    request.getOptions().size());
            for (String text : newOptionTexts) {
                PollOptionEntity option = PollOptionEntity.builder()
                        .text(text)
                        .poll(poll)
                        .build();
                poll.addOption(option);
            }
        }

        PollEntity savedPoll = pollRepository.save(poll);
        return modelMapper.map(savedPoll, PollDTO.class);
    }
}
