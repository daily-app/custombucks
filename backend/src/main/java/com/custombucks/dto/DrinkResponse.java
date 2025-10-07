package com.custombucks.dto;

import com.custombucks.entity.Drink;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DrinkResponse {
    private Long id;
    private String title;
    private String description;
    private String image;
    private String baseDrink;
    private String category;
    private Integer espressoShots;
    private String syrupType;
    private Integer syrupPumps;
    private String milkType;
    private String iceLevel;
    private Boolean whippedCream;
    private String toppings;
    private Integer likesCount;
    private String authorEmail;
    private String authorName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Boolean isLiked;

    public static DrinkResponse from(Drink drink) {
        return DrinkResponse.builder()
                .id(drink.getId())
                .title(drink.getTitle())
                .description(drink.getDescription())
                .image(drink.getImage())
                .baseDrink(drink.getBaseDrink())
                .category(drink.getCategory())
                .espressoShots(drink.getEspressoShots())
                .syrupType(drink.getSyrupType())
                .syrupPumps(drink.getSyrupPumps())
                .milkType(drink.getMilkType())
                .iceLevel(drink.getIceLevel())
                .whippedCream(drink.getWhippedCream())
                .toppings(drink.getToppings())
                .likesCount(drink.getLikesCount())
                .authorEmail(drink.getAuthorEmail())
                .authorName(drink.getAuthorName())
                .createdAt(drink.getCreatedAt())
                .updatedAt(drink.getUpdatedAt())
                .build();
    }

    public static DrinkResponse from(Drink drink, boolean isLiked) {
        DrinkResponse response = from(drink);
        response.setIsLiked(isLiked);
        return response;
    }
}
