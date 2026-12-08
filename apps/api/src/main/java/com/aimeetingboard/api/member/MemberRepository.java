package com.aimeetingboard.api.member;

import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class MemberRepository {
    private final List<Member> members = new ArrayList<>();
    private Long nextId = 3L;

    public MemberRepository() {
        members.add(new Member(1L, "민수", "OWNER"));
        members.add(new Member(2L, "지은", "MEMBER"));
    }

    public List<Member> findAll(){
        return members;
    }

    public Member save(String name, String role) {
        Member member = new Member(nextId, name, role);
        nextId++;
        members.add(member);
        return member;
    }
}
