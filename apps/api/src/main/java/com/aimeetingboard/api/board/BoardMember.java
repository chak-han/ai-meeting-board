package com.aimeetingboard.api.board;

import com.aimeetingboard.api.member.Member;
import jakarta.persistence.*;

@Entity
public class BoardMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "board_id")
    private Board board;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id")
    private Member member;

    private String role;

    protected BoardMember() {

    }
    public BoardMember(Board board, Member member, String role) {
        this.board = board;
        this.member = member;
        this.role = role;
    }

    public Board getBoard() {
        return board;
    }
}
