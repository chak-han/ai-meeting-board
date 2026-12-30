package com.aimeetingboard.api.invitation;

import com.aimeetingboard.api.board.BoardResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class InvitationController {
    private final InvitationService invitationService;

    public InvitationController(InvitationService invitationService) {
        this.invitationService = invitationService;
    }

    @PostMapping("/api/boards/{boardId}/invitations")
    @ResponseStatus(HttpStatus.CREATED)
    public InvitationResponse create(@AuthenticationPrincipal OAuth2User user,
                                     @PathVariable Long boardId) {
        Number githubId = user.getAttribute("id");
        return invitationService.create(githubId.longValue(), boardId);
    }

    @PostMapping("/api/invitations/{token}/accept")
    public BoardResponse accept(@AuthenticationPrincipal OAuth2User user,
                                @PathVariable String token) {
        Number githubId = user.getAttribute("id");
        return invitationService.accept(githubId.longValue(), token);
    }
}
