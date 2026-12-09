package com.aimeetingboard.api.task;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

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
        for(Task task : taskRepository.findAllByOrderByIdAsc()){
            responses.add(task.toResponse());
        }
        return responses;
    }

    public TaskResponse findById(Long id) {
        Task task = findTaskOrThrow(id);
        return task.toResponse();
    }

    @Transactional
    public TaskResponse update(Long id, TaskUpdateRequest request) {
        Task task = findTaskOrThrow(id);
        task.changeTitle(request.title());
        return task.toResponse();
    }

    @Transactional
    public TaskResponse move(Long id, TaskMoveRequest request){
        Task task = findTaskOrThrow(id);
        task.moveTo(request.status());
        return task.toResponse();
    }

    @Transactional
    public void delete(Long id) {
        Task task = findTaskOrThrow(id);
        taskRepository.delete(task);
    }
    @Transactional
    public TaskResponse create(TaskCreateRequest request) {
        Task task = taskRepository.save(new Task(request.title(), "TODO"));
        return task.toResponse();
    }

    private Task findTaskOrThrow(Long id){
        return taskRepository
                .findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id=" + id));
    }
}
