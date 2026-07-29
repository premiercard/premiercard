package com.premiercard.store.product;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Optional;

@Service
public class ProductService {
    private final List<Product> products = List.of(
            new Product(1, "Prizm Silver Rookie", "Jayden Daniels", "2024", "Panini Prizm", "Football", "10", "PSA", new BigDecimal("485.00"), true, true, "violet", "Only 1 available"),
            new Product(2, "Downtown! Case Hit", "C.J. Stroud", "2023", "Donruss", "Football", "9", "PSA", new BigDecimal("1295.00"), true, false, "blue", "Only 1 available"),
            new Product(3, "Chrome Refractor", "Victor Wembanyama", "2023", "Topps Chrome", "Basketball", "10", "PSA", new BigDecimal("725.00"), true, true, "gold", "Only 1 available"),
            new Product(4, "Bowman 1st Prospect", "Paul Skenes", "2023", "Bowman Chrome", "Baseball", "10", "BGS", new BigDecimal("310.00"), false, true, "red", "Only 1 available"),
            new Product(5, "Color Blast Insert", "Anthony Edwards", "2020", "Panini Prizm", "Basketball", "9.5", "BGS", new BigDecimal("890.00"), true, false, "aqua", "Only 1 available"),
            new Product(6, "Young Guns Rookie", "Connor Bedard", "2023", "Upper Deck", "Hockey", "10", "PSA", new BigDecimal("545.00"), false, true, "ice", "Only 1 available"),
            new Product(7, "Select Field Level", "Joe Burrow", "2020", "Panini Select", "Football", "9", "PSA", new BigDecimal("265.00"), false, false, "orange", "Only 1 available"),
            new Product(8, "Topps Gold /2024", "Elly De La Cruz", "2024", "Topps", "Baseball", "10", "SGC", new BigDecimal("395.00"), false, true, "green", "Only 1 available")
    );

    public List<Product> findAll(String query, String sport, String sort) {
        var stream = products.stream()
                .filter(product -> query == null || query.isBlank() || searchable(product).contains(query.toLowerCase(Locale.ROOT)))
                .filter(product -> sport == null || sport.isBlank() || sport.equalsIgnoreCase("All") || product.sport().equalsIgnoreCase(sport));

        var comparator = switch (sort == null ? "featured" : sort) {
            case "price-low" -> java.util.Comparator.comparing(Product::price);
            case "price-high" -> java.util.Comparator.comparing(Product::price).reversed();
            case "newest" -> java.util.Comparator.comparing(Product::newArrival).reversed();
            default -> java.util.Comparator.comparing(Product::featured).reversed();
        };
        return stream.sorted(comparator.thenComparing(Product::id)).toList();
    }

    public Optional<Product> findById(long id) {
        return products.stream().filter(product -> product.id() == id).findFirst();
    }

    private String searchable(Product product) {
        return String.join(" ", product.name(), product.player(), product.year(), product.brand(), product.sport(), product.grader())
                .toLowerCase(Locale.ROOT);
    }
}
