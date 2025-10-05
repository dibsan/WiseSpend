package com.example.producttracker.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.producttracker.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByExpiryDateBefore(LocalDate date);
}
