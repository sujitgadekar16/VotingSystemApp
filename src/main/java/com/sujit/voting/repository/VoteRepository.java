package com.sujit.voting.repository;

import com.sujit.voting.entity.VoteEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface VoteRepository extends JpaRepository<VoteEntity, UUID> {
    boolean existsByPollIdAndUserId(UUID pollId, UUID userId);

    @Query("SELECT v.option.id, COUNT(v) FROM VoteEntity v WHERE v.poll.id = :pollId GROUP BY v.option.id")
    List<Object[]> countVotesByPollId(@Param("pollId") UUID pollId);

    List<VoteEntity> findAllByUserId(UUID userId);

    @Query("SELECT CAST(v.votedAt AS DATE), COUNT(v) FROM VoteEntity v WHERE v.votedAt >= :startDate GROUP BY CAST(v.votedAt AS DATE)")
    List<Object[]> countVotesByDate(@Param("startDate") java.time.LocalDateTime startDate);

    @Query("SELECT v.poll.title, COUNT(v) as voteCount FROM VoteEntity v GROUP BY v.poll.id, v.poll.title ORDER BY voteCount DESC")
    List<Object[]> findTopPopularPolls();
}
