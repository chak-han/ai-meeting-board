package com.aimeetingboard.api.member;

import jakarta.validation.constraints.NotBlank;

public record MemberCreateRequest(@NotBlank String name) {
}
