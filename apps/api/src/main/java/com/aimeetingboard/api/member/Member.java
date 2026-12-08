package com.aimeetingboard.api.member;

public class Member {
    private final Long id;
    private final String name;
    private String role;


    public Member(Long id, String name, String role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    public MemberResponse toResponse(){
        return new MemberResponse(id, name, role);
    }
}
