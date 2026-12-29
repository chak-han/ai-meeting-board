package com.aimeetingboard.api.invitation;

import java.time.Instant;

public record InvitationResponse(String token, Instant expiresAt) {
}
