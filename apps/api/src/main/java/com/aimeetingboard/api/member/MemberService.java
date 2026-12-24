package com.aimeetingboard.api.member;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;


@Service
public class MemberService {
    private final MemberRepository memberRepository;

    @Transactional
    public void saveIfNew(Long githubId, String name) {
        if(memberRepository.findByGithubId(githubId).isEmpty()) {
            memberRepository.save(new Member(githubId, name, "MEMBER"));
        }
    }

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

}
