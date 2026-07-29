package com.premiercard.store.product;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> all(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String sport,
            @RequestParam(defaultValue = "featured") String sort
    ) {
        return productService.findAll(query, sport, sort);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> byId(@PathVariable long id) {
        return productService.findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }
}
