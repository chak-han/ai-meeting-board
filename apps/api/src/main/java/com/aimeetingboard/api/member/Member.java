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

    protected Member(){

    }

    public Member(String name, String role) {
        this.name = name;
        this.role = role;
    }

    public MemberResponse toResponse(){
        return new MemberResponse(id, name, role);
    }
}
