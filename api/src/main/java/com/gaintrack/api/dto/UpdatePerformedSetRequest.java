package com.gaintrack.api.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record UpdatePerformedSetRequest(
        @NotNull @Positive Double weight,
        @NotNull @Positive Integer reps
) {
}
