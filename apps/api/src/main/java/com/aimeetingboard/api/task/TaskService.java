package com.aimeetingboard.api.task;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }
    public List<TaskResponse> findAll() {
        List<TaskResponse> responses = new ArrayList<>();
        for(Task task : taskRepository.findAll()){
            responses.add(task.toResponse());
        }
        return responses;
    }
    public TaskResponse create(TaskCreateRequest request) {
        Task task = taskRepository.save(request.title(), "TODO");
        return task.toResponse();
    }
}
