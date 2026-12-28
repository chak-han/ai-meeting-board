package com.aimeetingboard.api.board;

import com.aimeetingboard.api.member.Member;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BoardMemberRepository extends JpaRepository<BoardMember, Long> {
    List<BoardMember> findAllByMemberOrderByBoardIdAsc(Member member);

}
