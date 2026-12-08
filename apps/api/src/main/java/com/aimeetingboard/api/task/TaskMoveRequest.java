package com.aimeetingboard.api.task;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record TaskMoveRequest(@NotBlank
                              @Pattern(regexp = "TODO|DOING|DONE")
                              String status
) {
}
