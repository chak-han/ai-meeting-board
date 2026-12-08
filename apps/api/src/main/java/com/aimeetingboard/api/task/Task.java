package com.aimeetingboard.api.task;

public class Task {
    private final  Long id;
    private final String title;
    private String status;

    public Task(Long id, String title, String status) {
        this.id = id;
        this.title = title;
        this.status = status;
    }
    public TaskResponse toResponse(){
        return new TaskResponse(id, title, status);
    }
}
