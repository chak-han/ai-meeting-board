package com.aimeetingboard.api.task;

public class Task {
    private final  Long id;
    private String title;
    private String status;

    public Task(Long id, String title, String status) {
        this.id = id;
        this.title = title;
        this.status = status;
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
