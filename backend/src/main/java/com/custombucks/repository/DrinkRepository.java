package com.custombucks.repository;

import com.custombucks.entity.Drink;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DrinkRepository extends JpaRepository<Drink, Long> {

    Page<Drink> findByCategory(String category, Pageable pageable);

    @Query("SELECT d FROM Drink d WHERE " +
           "LOWER(d.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.description) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.baseDrink) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.authorName) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Drink> searchDrinks(@Param("query") String query, Pageable pageable);

    @Query("SELECT d FROM Drink d WHERE " +
           "(:category IS NULL OR d.category = :category) AND " +
           "(:query IS NULL OR " +
           "LOWER(d.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.description) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.baseDrink) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.authorName) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<Drink> findDrinksWithFilters(
        @Param("query") String query,
        @Param("category") String category,
        Pageable pageable
    );

    List<Drink> findByAuthorEmail(String authorEmail);

    @Query("SELECT DISTINCT d.category FROM Drink d")
    List<String> findAllCategories();
}
