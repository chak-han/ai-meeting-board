package com.aimeetingboard.api.task;

import jakarta.validation.constraints.NotBlank;

public record TaskCreateRequest(@NotBlank String title) {
}
