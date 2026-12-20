package com.aimeetingboard.api.board;

import jakarta.validation.constraints.NotBlank;

public record BoardCreateRequest(@NotBlank String name) {
}
