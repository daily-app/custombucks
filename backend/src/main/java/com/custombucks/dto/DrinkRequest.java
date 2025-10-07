package com.custombucks.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DrinkRequest {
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
}
