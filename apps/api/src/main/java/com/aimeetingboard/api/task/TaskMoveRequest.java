package com.aimeetingboard.api.task;

import jakarta.validation.constraints.NotBlank;

public record TaskMoveRequest(@NotBlank String status) {
}
