package com.aimeetingboard.api.task;

import com.aimeetingboard.api.board.Board;
import com.aimeetingboard.api.board.BoardMemberRepository;
import com.aimeetingboard.api.board.BoardRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {
    private final TaskRepository taskRepository;
    private final BoardRepository boardRepository;
    private final BoardMemberRepository boardMemberRepository;

    public TaskService(TaskRepository taskRepository,
                       BoardRepository boardRepository,
                       BoardMemberRepository boardMemberRepository) {
        this.taskRepository = taskRepository;
        this.boardRepository = boardRepository;
        this.boardMemberRepository = boardMemberRepository;
    }
    public List<TaskResponse> findAllByBoard(Long githubId, Long boardId) {
        findBoardOrThrow(boardId);
        checkBoardMember(githubId, boardId);
        List<TaskResponse> responses = new ArrayList<>();
        for (Task task: taskRepository.findAllByBoardIdOrderByIdAsc(boardId)) {
            responses.add(task.toResponse());
        }
        return responses;
    }

    public TaskResponse findById(Long githubId, Long id) {
        Task task = findTaskOrThrow(id);
        checkBoardMember(githubId, task.getBoard().getId());
        return task.toResponse();
    }

    @Transactional
    public TaskResponse update(Long githubId, Long id, TaskUpdateRequest request) {
        Task task = findTaskOrThrow(id);
        checkBoardMember(githubId, task.getBoard().getId());
        task.changeTitle(request.title());
        return task.toResponse();
    }

    @Transactional
    public TaskResponse move(Long githubId, Long id, TaskMoveRequest request){
        Task task = findTaskOrThrow(id);
        checkBoardMember(githubId, task.getBoard().getId());
        task.moveTo(request.status());
        return task.toResponse();
    }

    @Transactional
    public void delete(Long githubId, Long id) {
        Task task = findTaskOrThrow(id);
        checkBoardMember(githubId, task.getBoard().getId());
        taskRepository.delete(task);
    }
    @Transactional
    public TaskResponse create(Long githubId, Long boardId, TaskCreateRequest request) {
        Board board = findBoardOrThrow(boardId);
        checkBoardMember(githubId, boardId);
        Task task = taskRepository.save(new Task(request.title(), "TODO", board));
        return task.toResponse();
    }

    private void checkBoardMember(Long githubId, Long boardId) {
        if(!boardMemberRepository.existsByMemberGithubIdAndBoardId(githubId, boardId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "이 보드의 멤버가 아닙니다.");
        }
    }

    private Task findTaskOrThrow(Long id){
        return taskRepository
                .findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "카드를 찾을 수 없습니다. id=" + id));
    }

    private Board findBoardOrThrow(Long boardId) {
        return boardRepository
                .findById(boardId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "보드를 찾을 수 없습니다. id= " + boardId));
    }
}
