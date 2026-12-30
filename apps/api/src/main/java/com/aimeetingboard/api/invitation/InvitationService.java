package com.aimeetingboard.api.invitation;

import com.aimeetingboard.api.board.*;
import com.aimeetingboard.api.member.Member;
import com.aimeetingboard.api.member.MemberRepository;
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
    private final MemberRepository memberRepository;

    public InvitationService(InvitationRepository invitationRepository,
                             BoardRepository boardRepository,
                             BoardMemberRepository boardMemberRepository,
                             MemberRepository memberRepository) {
        this.invitationRepository = invitationRepository;
        this.boardRepository = boardRepository;
        this.boardMemberRepository = boardMemberRepository;
        this.memberRepository = memberRepository;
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

    @Transactional
    public BoardResponse accept(Long githubId, String token) {
        Invitation invitation = invitationRepository
                .findByToken(token)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "초대를 찾을 수 없습니다."));
        if(invitation.getExpiresAt().isBefore(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.GONE, "만료된 초대장입니다.");
        }
        Board board = invitation.getBoard();
        if(!boardMemberRepository.existsByMemberGithubIdAndBoardId(githubId, board.getId())) {
            Member member = memberRepository
                    .findByGithubId(githubId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED,"회원을 찾을 수 없습니다."));
            boardMemberRepository.save(new BoardMember(board, member, "MEMBER"));
        }
        return board.toResponse();
    }
}

