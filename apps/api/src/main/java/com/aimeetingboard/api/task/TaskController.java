package com.aimeetingboard.api.task;


import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService){
        this.taskService = taskService;
    }

    @GetMapping("/api/boards/{boardId}/tasks")
    public List<TaskResponse> findAllByBoard(@PathVariable Long boardId) {
        return taskService.findAllByBoard(boardId);
    }

    @GetMapping("/api/tasks/{id}")
    public TaskResponse findById(@PathVariable Long id){
        return taskService.findById(id);
    }

    @PatchMapping("/api/tasks/{id}")
    public TaskResponse update(@PathVariable Long id, @Valid @RequestBody TaskUpdateRequest request){
        return taskService.update(id, request);
    }

    @PatchMapping("/api/tasks/{id}/status")
    public TaskResponse move(@PathVariable Long id, @Valid @RequestBody TaskMoveRequest request){
        return taskService.move(id, request);
    }

    @DeleteMapping("/api/tasks/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@PathVariable Long id){
        taskService.delete(id);
    }

    @PostMapping("/api/boards/{boardId}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@PathVariable Long boardId, @Valid @RequestBody TaskCreateRequest request) {
        return taskService.create(boardId,request);
    }
}
