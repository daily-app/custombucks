package com.custombucks.service;

import com.custombucks.dto.DrinkResponse;
import com.custombucks.entity.Drink;
import com.custombucks.entity.Like;
import com.custombucks.repository.DrinkRepository;
import com.custombucks.repository.LikeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LikeService {

    private final LikeRepository likeRepository;
    private final DrinkRepository drinkRepository;

    @Transactional
    public void toggleLike(Long drinkId, String userEmail) {
        Drink drink = drinkRepository.findById(drinkId)
                .orElseThrow(() -> new RuntimeException("음료를 찾을 수 없습니다."));

        boolean exists = likeRepository.existsByUserEmailAndDrinkId(userEmail, drinkId);

        if (exists) {
            likeRepository.deleteByUserEmailAndDrinkId(userEmail, drinkId);
            drink.decrementLikes();
        } else {
            Like like = Like.builder()
                    .userEmail(userEmail)
                    .drink(drink)
                    .build();
            likeRepository.save(like);
            drink.incrementLikes();
        }

        drinkRepository.save(drink);
    }

    public List<DrinkResponse> getLikedDrinks(String userEmail) {
        List<Drink> likedDrinks = likeRepository.findLikedDrinksByUserEmail(userEmail);
        return likedDrinks.stream()
                .map(drink -> DrinkResponse.from(drink, true))
                .collect(Collectors.toList());
    }

    public boolean isLiked(Long drinkId, String userEmail) {
        return likeRepository.existsByUserEmailAndDrinkId(userEmail, drinkId);
    }
}
