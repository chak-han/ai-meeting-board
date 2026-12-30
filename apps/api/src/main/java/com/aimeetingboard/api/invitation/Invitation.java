package com.aimeetingboard.api.invitation;

import com.aimeetingboard.api.board.Board;
import jakarta.persistence.*;

import java.time.Instant;

@Entity
public class Invitation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "board_id")
    private Board board;

    private String token;
    private Instant expiresAt;

    protected Invitation() {

    }
    public Invitation(Board board, String token, Instant expiresAt) {
        this.board = board;
        this.token = token;
        this.expiresAt = expiresAt;
    }
    public Board getBoard() {
        return board;
    }
    public Instant getExpiresAt() {
        return expiresAt;
    }

    public InvitationResponse toResponse() {
        return new InvitationResponse(token, expiresAt);
    }
}
