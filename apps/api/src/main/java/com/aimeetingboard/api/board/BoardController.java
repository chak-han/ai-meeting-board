package com.aimeetingboard.api.board;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class BoardController {
    private final BoardService boardService;

    public BoardController(BoardService boardService) {
        this.boardService = boardService;
    }

    @GetMapping("/api/boards")
    public List<BoardResponse> findAll(@AuthenticationPrincipal OAuth2User user) {
        Number githubId = user.getAttribute("id");
        return boardService.findAll(githubId.longValue());
    }

    @PostMapping("/api/boards")
    @ResponseStatus(HttpStatus.CREATED)
    public BoardResponse create(@AuthenticationPrincipal OAuth2User user,
                                @Valid @RequestBody BoardCreateRequest request) {
        Number githubId = user.getAttribute("id");
        return boardService.create(githubId.longValue(), request);
    }
}
