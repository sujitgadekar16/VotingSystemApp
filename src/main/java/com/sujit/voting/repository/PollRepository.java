package com.sujit.voting.repository;

import com.sujit.voting.entity.PollEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface PollRepository extends JpaRepository<PollEntity, UUID> {
    @org.springframework.data.jpa.repository.Query("SELECT CAST(p.createdAt AS DATE), COUNT(p) FROM PollEntity p WHERE p.createdAt >= :startDate GROUP BY CAST(p.createdAt AS DATE)")
    java.util.List<Object[]> countPollsByDate(
            @org.springframework.data.repository.query.Param("startDate") java.time.LocalDateTime startDate);
}
