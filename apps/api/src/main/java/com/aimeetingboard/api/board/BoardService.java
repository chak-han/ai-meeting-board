package com.aimeetingboard.api.board;

import com.aimeetingboard.api.member.Member;
import com.aimeetingboard.api.member.MemberRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class BoardService {
    private final BoardRepository boardRepository;
    private final BoardMemberRepository boardMemberRepository;
    private final MemberRepository memberRepository;

    public BoardService(BoardRepository boardRepository,
                        BoardMemberRepository boardMemberRepository,
                        MemberRepository memberRepository) {
        this.boardRepository = boardRepository;
        this.boardMemberRepository = boardMemberRepository;
        this.memberRepository = memberRepository;
    }

    public List<BoardResponse> findAll(Long githubId) {
        Member member = findMemberOrThrow(githubId);
        List<BoardResponse> responses = new ArrayList<>();
        for(BoardMember boardMember: boardMemberRepository.findAllByMemberOrderByBoardIdAsc(member)) {
            responses.add(boardMember.getBoard().toResponse());
        }
        return responses;
    }

    @Transactional
    public BoardResponse create(Long githubId, BoardCreateRequest request) {
        Member member = findMemberOrThrow(githubId);
        Board board = boardRepository.save(new Board(request.name()));
        boardMemberRepository.save(new BoardMember(board, member, "OWNER"));
        return board.toResponse();
    }

    private Member findMemberOrThrow(Long githubId) {
        return memberRepository
                .findByGithubId(githubId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "회원을 찾을 수 없습니다."));
    }
}
