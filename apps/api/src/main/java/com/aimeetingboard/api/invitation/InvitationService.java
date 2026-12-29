package com.aimeetingboard.api.invitation;

import com.aimeetingboard.api.board.Board;
import com.aimeetingboard.api.board.BoardMemberRepository;
import com.aimeetingboard.api.board.BoardRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

@Service
public class InvitationService {
    private final InvitationRepository invitationRepository;
    private final BoardRepository boardRepository;
    private final BoardMemberRepository boardMemberRepository;

    public InvitationService(InvitationRepository invitationRepository,
                             BoardRepository boardRepository,
                             BoardMemberRepository boardMemberRepository) {
        this.invitationRepository = invitationRepository;
        this.boardRepository = boardRepository;
        this.boardMemberRepository = boardMemberRepository;
    }

    @Transactional
    public InvitationResponse create(Long githubId, Long boardId) {
        Board board = boardRepository
                .findById(boardId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "보드를 찾을 수 없습니다. id=" + boardId));
        if (!boardMemberRepository.existsByMemberGithubIdAndBoardIdAndRole(githubId, boardId, "OWNER")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "보드의 주인만 초대할 수 있습니다.");
        }
        String token = UUID.randomUUID().toString();
        Instant expiresAt = Instant.now().plus(Duration.ofDays(7));
        Invitation invitation = invitationRepository.save(new Invitation(board, token, expiresAt));
        return invitation.toResponse();
    }
}

