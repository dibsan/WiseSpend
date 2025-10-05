package com.producttracker.controller;

import com.producttracker.model.Product;
import com.producttracker.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        Product savedProduct = productService.addProduct(product);
        return ResponseEntity.ok(savedProduct);
    }

    @GetMapping
    public List<Product> getProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/expiring")
    public List<Product> getExpiringProducts(@RequestParam(value = "beforeDate", required = false) String beforeDate) {
        LocalDate date = beforeDate == null ? LocalDate.now().plusDays(3) : LocalDate.parse(beforeDate);
        return productService.getExpiringProducts(date);
    }
}
