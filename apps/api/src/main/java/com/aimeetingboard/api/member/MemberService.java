package com.aimeetingboard.api.member;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MemberService {
    public List<MemberResponse> findAll() {
        return List.of(
                new MemberResponse(1L, "민수", "OWNER"),
                new MemberResponse(2L, "지은", "MEMBER")
        );
    }
}
