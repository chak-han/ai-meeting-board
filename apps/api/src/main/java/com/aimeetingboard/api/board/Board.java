package com.aimeetingboard.api.board;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Board {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    protected Board() {

    }

    public Board(String name) {
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public BoardResponse toResponse() {
        return new BoardResponse(id, name);
    }
}
