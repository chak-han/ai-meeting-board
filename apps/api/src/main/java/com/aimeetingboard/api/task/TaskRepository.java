package com.aimeetingboard.api.task;

import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class TaskRepository {
    private  final List<Task> tasks = new ArrayList<>();
    private Long nextId = 3L;

    public TaskRepository(){
        tasks.add(new Task(1L, "회의록 정리", "TODO"));
        tasks.add(new Task(2L, "API 명세서 작성", "DONE"));
    }

    public List<Task> findAll(){
        return tasks;
    }

    public Task findById(Long id){
        for(Task task : tasks){
            if(task.getId().equals(id)){
                return task;
            }
        }
        return null;
    }

    public void delete(Task task) {
        tasks.remove(task);
    }

    public Task save(String title, String status) {
        Task task = new Task(nextId, title, status);
        nextId++;
        tasks.add(task);
        return task;
    }
}
