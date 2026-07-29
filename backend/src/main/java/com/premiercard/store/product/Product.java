package com.premiercard.store.product;

import java.math.BigDecimal;

public record Product(
        long id,
        String name,
        String player,
        String year,
        String brand,
        String sport,
        String grade,
        String grader,
        BigDecimal price,
        boolean featured,
        boolean newArrival,
        String accent,
        String inventoryLabel
) {}
