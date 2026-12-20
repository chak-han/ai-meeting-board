package com.aimeetingboard.api.board;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class BoardService {
    private final BoardRepository boardRepository;

    public BoardService(BoardRepository boardRepository) {
        this.boardRepository = boardRepository;
    }

    public List<BoardResponse> findAll() {
        List<BoardResponse> responses = new ArrayList<>();
        for(Board board: boardRepository.findAllByOrderByIdAsc()) {
            responses.add(board.toResponse());
        }
        return responses;
    }

    @Transactional
    public BoardResponse create(BoardCreateRequest request) {
        Board board = boardRepository.save(new Board(request.name()));
        return board.toResponse();
    }
}
