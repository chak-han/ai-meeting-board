package com.aimeetingboard.api.task;


import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService){
        this.taskService = taskService;
    }

    @GetMapping("/api/boards/{boardId}/tasks")
    public List<TaskResponse> findAllByBoard(@AuthenticationPrincipal OAuth2User user,
                                             @PathVariable Long boardId) {
        Number githubId = user.getAttribute("id");
        return taskService.findAllByBoard(githubId.longValue(), boardId);
    }

    @GetMapping("/api/tasks/{id}")
    public TaskResponse findById(@AuthenticationPrincipal OAuth2User user,
                                 @PathVariable Long id){
        Number githubId = user.getAttribute("id");
        return taskService.findById(githubId.longValue(), id);
    }

    @PatchMapping("/api/tasks/{id}")
    public TaskResponse update(@AuthenticationPrincipal OAuth2User user,
                               @PathVariable Long id,
                               @Valid @RequestBody TaskUpdateRequest request){
        Number githubId = user.getAttribute("id");
        return taskService.update(githubId.longValue(), id, request);
    }

    @PatchMapping("/api/tasks/{id}/status")
    public TaskResponse move(@AuthenticationPrincipal OAuth2User user,
                             @PathVariable Long id,
                             @Valid @RequestBody TaskMoveRequest request){
        Number githubId = user.getAttribute("id");
        return taskService.move(githubId.longValue(), id, request);
    }

    @DeleteMapping("/api/tasks/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@AuthenticationPrincipal OAuth2User user,
                           @PathVariable Long id){
        Number githubId = user.getAttribute("id");
        taskService.delete(githubId.longValue(), id);
    }

    @PostMapping("/api/boards/{boardId}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@AuthenticationPrincipal OAuth2User user,
                               @PathVariable Long boardId,
                               @Valid @RequestBody TaskCreateRequest request) {
        Number githubId = user.getAttribute("id");
        return taskService.create(githubId.longValue(), boardId,request);
    }
}
