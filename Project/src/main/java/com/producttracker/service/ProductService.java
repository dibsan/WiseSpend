
package com.producttracker.service;

import com.producttracker.model.Product;
import com.producttracker.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getExpiringProducts(LocalDate date) {
        return productRepository.findByExpiryDateBefore(date);
    }

    public void notifyExpiringProducts() {
        LocalDate triggerDate = LocalDate.now().plusDays(3);
        List<Product> expiringProducts = getExpiringProducts(triggerDate);
        expiringProducts.forEach(p -> {
            System.out.println("Expiry Alert: Product '" + p.getName() + "' is nearing expiry on " + p.getExpiryDate());
            // Implement actual notification logic here (email, push, etc.)
        });
    }
}
