package com.premiercard.store.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;

import java.util.List;

public record CreateOrderRequest(
        @NotBlank @Email String email,
        @NotEmpty List<@Valid LineItem> items
) {
    public record LineItem(@Positive long productId, @Positive int quantity) {}
}
