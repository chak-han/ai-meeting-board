package com.aimeetingboard.api.task;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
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
        for(Task task : taskRepository.findAll()){
            responses.add(task.toResponse());
        }
        return responses;
    }

    public TaskResponse findById(Long id) {
        Task task = taskRepository.findById(id);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id=" + id);
        }
        return task.toResponse();
    }

    public TaskResponse update(Long id, TaskUpdateRequest request) {
        Task task = taskRepository.findById(id);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id=" + id);
        }
        task.changeTitle(request.title());
        return task.toResponse();
    }

    public TaskResponse move(Long id, TaskMoveRequest request){
        Task task = taskRepository.findById(id);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id= " + id);
        }
        task.moveTo(request.status());
        return task.toResponse();
    }

    public void delete(Long id) {
        Task task = taskRepository.findById(id);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id= " + id);
        }
        taskRepository.delete(task);
    }

    public TaskResponse create(TaskCreateRequest request) {
        Task task = taskRepository.save(request.title(), "TODO");
        return task.toResponse();
    }
}
