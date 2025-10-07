package com.custombucks.repository;

import com.custombucks.entity.Drink;
import com.custombucks.entity.Like;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LikeRepository extends JpaRepository<Like, Long> {

    Optional<Like> findByUserEmailAndDrinkId(String userEmail, Long drinkId);

    boolean existsByUserEmailAndDrinkId(String userEmail, Long drinkId);

    List<Like> findByUserEmail(String userEmail);

    @Query("SELECT l.drink FROM Like l WHERE l.userEmail = :userEmail")
    List<Drink> findLikedDrinksByUserEmail(@Param("userEmail") String userEmail);

    void deleteByUserEmailAndDrinkId(String userEmail, Long drinkId);
}
