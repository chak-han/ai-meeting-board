package com.aimeetingboard.api.task;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findAllByBoardIdOrderByIdAsc(Long boardId);
}
