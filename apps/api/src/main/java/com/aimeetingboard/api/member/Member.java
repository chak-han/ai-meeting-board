package com.aimeetingboard.api.member;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Member {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String role;
    private Long githubId;

    protected Member(){

    }

    public Member(Long githubId, String name, String role) {
        this.githubId = githubId;
        this.name = name;
        this.role = role;
    }

    public MemberResponse toResponse(){
        return new MemberResponse(id, name, role);
    }
}
