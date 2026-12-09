package com.aimeetingboard.api.task;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String status;

    public Task(Long id, String title, String status) {
        this.id = id;
        this.title = title;
        this.status = status;
    }

    protected Task() {

    }

    public Long getId() {
        return id;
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
