package com.aimeetingboard.api.task;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    public List<TaskResponse> findAll(){
        return List.of(
                new TaskResponse(1L, "회의록 정리", "TODO"),
                new TaskResponse(2L, "API 명세서 작성", "DONE")
        );
    }
}
