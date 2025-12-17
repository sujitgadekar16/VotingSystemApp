package com.sujit.voting.service;

import com.sujit.voting.dto.DashboardStatsDTO;
import com.sujit.voting.dto.PopularPollDTO;
import com.sujit.voting.entity.PollEntity;
import com.sujit.voting.enums.Role;
import com.sujit.voting.repository.PollRepository;
import com.sujit.voting.repository.UserRepository;
import com.sujit.voting.repository.VoteRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final PollRepository pollRepository;
    private final UserRepository userRepository;
    private final VoteRepository voteRepository;

    public DashboardService(PollRepository pollRepository, UserRepository userRepository,
            VoteRepository voteRepository) {
        this.pollRepository = pollRepository;
        this.userRepository = userRepository;
        this.voteRepository = voteRepository;
    }

    public DashboardStatsDTO getStats() {
        long totalUsers = userRepository.count();
        long totalPolls = pollRepository.count();
        long totalVotes = voteRepository.count();

        List<PollEntity> allPolls = pollRepository.findAll();
        long activePolls = allPolls.stream()
                .filter(p -> p.getEndDate().isAfter(LocalDateTime.now()))
                .count();

        // Role Distribution
        Map<String, Long> roleDistribution = new HashMap<>();
        roleDistribution.put("SUPER_ADMIN", userRepository.countByRole(Role.SUPER_ADMIN));
        roleDistribution.put("COMPANY_ADMIN", userRepository.countByRole(Role.COMPANY_ADMIN));
        roleDistribution.put("EMPLOYEE", userRepository.countByRole(Role.EMPLOYEE));

        // Trends (Last 7 days)
        Map<String, Long> pollsTrend = new LinkedHashMap<>();
        Map<String, Long> votesTrend = new LinkedHashMap<>();
        LocalDate today = LocalDate.now();

        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            String dateStr = date.format(DateTimeFormatter.ISO_DATE);
            pollsTrend.put(dateStr, 0L);
            votesTrend.put(dateStr, 0L);
        }

        // This is inefficient for large datasets but fine for this scale.
        // Better to use custom JPQL queries with GROUP BY date.
        // For now, let's use the repository methods I'll add.

        List<Object[]> pollsByDate = pollRepository.countPollsByDate(today.minusDays(6).atStartOfDay());
        pollsByDate.forEach(row -> {
            String date = ((java.sql.Date) row[0]).toLocalDate().toString();
            if (pollsTrend.containsKey(date)) {
                pollsTrend.put(date, (Long) row[1]);
            }
        });

        List<Object[]> votesByDate = voteRepository.countVotesByDate(today.minusDays(6).atStartOfDay());
        votesByDate.forEach(row -> {
            String date = ((java.sql.Date) row[0]).toLocalDate().toString();
            if (votesTrend.containsKey(date)) {
                votesTrend.put(date, (Long) row[1]);
            }
        });

        // Top 5 Popular Polls
        List<Object[]> topPollsData = voteRepository.findTopPopularPolls();
        List<PopularPollDTO> topPolls = topPollsData.stream()
                .limit(5)
                .map(row -> PopularPollDTO.builder()
                        .title((String) row[0])
                        .voteCount((Long) row[1])
                        .build())
                .collect(Collectors.toList());

        return DashboardStatsDTO.builder()
                .totalUsers(totalUsers)
                .totalPolls(totalPolls)
                .totalVotes(totalVotes)
                .activePolls(activePolls)
                .roleDistribution(roleDistribution)
                .pollsCreatedTrend(pollsTrend)
                .votesCastTrend(votesTrend)
                .topPolls(topPolls)
                .build();
    }
}
