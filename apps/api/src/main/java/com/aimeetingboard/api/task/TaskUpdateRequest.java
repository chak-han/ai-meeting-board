package com.aimeetingboard.api.task;

import jakarta.validation.constraints.NotBlank;

public record TaskUpdateRequest(@NotBlank String title) {
}
