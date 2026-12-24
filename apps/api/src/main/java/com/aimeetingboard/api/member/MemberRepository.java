package com.aimeetingboard.api.member;

import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;
import java.util.Optional;


public interface MemberRepository extends JpaRepository<Member, Long> {
    List<Member> findAllByOrderByIdAsc();

    Optional<Member> findByGithubId(Long githubId);
}
