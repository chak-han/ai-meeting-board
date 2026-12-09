package com.aimeetingboard.api.member;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Service
public class MemberService {
    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    public List<MemberResponse> findAll(){
        List<MemberResponse> responses = new ArrayList<>();
        for(Member member : memberRepository.findAllByOrderByIdAsc()){
            responses.add(member.toResponse());
        }
        return responses;
    }
    @Transactional
    public MemberResponse create(MemberCreateRequest request) {
        Member member = memberRepository.save(new Member(request.name(), "MEMBER"));
        return member.toResponse();
    }
}
