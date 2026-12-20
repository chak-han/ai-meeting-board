package com.aimeetingboard.api.board;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class BoardController {
    private final BoardService boardService;

    public BoardController(BoardService boardService) {
        this.boardService = boardService;
    }

    @GetMapping("/api/boards")
    public List<BoardResponse> findAll() {
        return boardService.findAll();
    }

    @PostMapping("/api/boards")
    @ResponseStatus(HttpStatus.CREATED)
    public BoardResponse create(@Valid @RequestBody BoardCreateRequest request) {
        return boardService.create(request);
    }
}
