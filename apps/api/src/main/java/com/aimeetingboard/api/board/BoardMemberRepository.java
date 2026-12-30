package com.aimeetingboard.api.board;

import com.aimeetingboard.api.member.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface BoardMemberRepository extends JpaRepository<BoardMember, Long> {
    @Query("select bm from BoardMember bm join fetch bm.board where bm.member = :member order by bm.board.id ")
    List<BoardMember> findAllWithBoard(Member member);

    boolean existsByMemberGithubIdAndBoardId(Long githubId, Long boardId);
    boolean existsByMemberGithubIdAndBoardIdAndRole(Long githubId, Long boardId, String role);

}
