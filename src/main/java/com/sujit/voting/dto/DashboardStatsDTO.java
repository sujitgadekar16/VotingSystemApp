package com.sujit.voting.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@Builder
public class DashboardStatsDTO {
    private long totalUsers;
    private long totalPolls;
    private long totalVotes;
    private long activePolls;
    private Map<String, Long> roleDistribution;
    private Map<String, Long> pollsCreatedTrend; // Date -> Count
    private Map<String, Long> votesCastTrend; // Date -> Count
    private List<PopularPollDTO> topPolls;
}
