package com.aimeetingboard.api.task;


import com.aimeetingboard.api.board.Board;
import jakarta.persistence.*;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "board_id")
    private Board board;

    public Task(String title, String status, Board board) {
        this.title = title;
        this.status = status;
        this.board = board;
    }

    protected Task() {

    }

    public Long getId() {
        return id;
    }
    public Board getBoard() {
        return board;
    }

    public void changeTitle(String newTitle){
        title = newTitle;
    }

    public void moveTo(String newStatus){
        status = newStatus;
    }
    public TaskResponse toResponse(){
        return new TaskResponse(id, title, status);
    }
}
