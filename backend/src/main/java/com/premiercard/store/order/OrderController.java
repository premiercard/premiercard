package com.premiercard.store.order;

import com.premiercard.store.product.Product;
import com.premiercard.store.product.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final ProductService productService;

    public OrderController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(@Valid @RequestBody CreateOrderRequest request) {
        BigDecimal total = request.items().stream()
                .map(item -> productService.findById(item.productId())
                        .map(Product::price)
                        .map(price -> price.multiply(BigDecimal.valueOf(item.quantity())))
                        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown product: " + item.productId())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new OrderResponse("PC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase(), total, "PENDING_PAYMENT");
    }

    public record OrderResponse(String orderNumber, BigDecimal total, String status) {}
}
