package com.custombucks.service;

import com.custombucks.dto.DrinkRequest;
import com.custombucks.dto.DrinkResponse;
import com.custombucks.dto.PageResponse;
import com.custombucks.entity.Drink;
import com.custombucks.repository.DrinkRepository;
import com.custombucks.repository.LikeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DrinkService {

    private final DrinkRepository drinkRepository;
    private final LikeRepository likeRepository;

    public PageResponse<DrinkResponse> getDrinks(int page, int size, String sortBy, String category, String searchQuery, String userEmail) {
        Sort sort = getSortOrder(sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Drink> drinks;
        if (searchQuery != null || category != null) {
            drinks = drinkRepository.findDrinksWithFilters(searchQuery, category, pageable);
        } else {
            drinks = drinkRepository.findAll(pageable);
        }

        Page<DrinkResponse> drinkResponses = drinks.map(drink -> {
            boolean isLiked = userEmail != null &&
                             likeRepository.existsByUserEmailAndDrinkId(userEmail, drink.getId());
            return DrinkResponse.from(drink, isLiked);
        });

        return PageResponse.from(drinkResponses);
    }

    public DrinkResponse getDrinkById(Long id, String userEmail) {
        Drink drink = drinkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("음료를 찾을 수 없습니다."));

        boolean isLiked = userEmail != null &&
                         likeRepository.existsByUserEmailAndDrinkId(userEmail, drink.getId());

        return DrinkResponse.from(drink, isLiked);
    }

    @Transactional
    public DrinkResponse createDrink(DrinkRequest request, String userEmail, String userName) {
        Drink drink = Drink.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .image(request.getImage())
                .baseDrink(request.getBaseDrink())
                .category(request.getCategory())
                .espressoShots(request.getEspressoShots())
                .syrupType(request.getSyrupType())
                .syrupPumps(request.getSyrupPumps())
                .milkType(request.getMilkType())
                .iceLevel(request.getIceLevel())
                .whippedCream(request.getWhippedCream())
                .toppings(request.getToppings())
                .authorEmail(userEmail)
                .authorName(userName)
                .likesCount(0)
                .build();

        drink = drinkRepository.save(drink);
        return DrinkResponse.from(drink, false);
    }

    @Transactional
    public DrinkResponse updateDrink(Long id, DrinkRequest request, String userEmail) {
        Drink drink = drinkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("음료를 찾을 수 없습니다."));

        if (!drink.getAuthorEmail().equals(userEmail)) {
            throw new RuntimeException("수정 권한이 없습니다.");
        }

        drink.setTitle(request.getTitle());
        drink.setDescription(request.getDescription());
        drink.setImage(request.getImage());
        drink.setBaseDrink(request.getBaseDrink());
        drink.setCategory(request.getCategory());
        drink.setEspressoShots(request.getEspressoShots());
        drink.setSyrupType(request.getSyrupType());
        drink.setSyrupPumps(request.getSyrupPumps());
        drink.setMilkType(request.getMilkType());
        drink.setIceLevel(request.getIceLevel());
        drink.setWhippedCream(request.getWhippedCream());
        drink.setToppings(request.getToppings());

        drink = drinkRepository.save(drink);
        boolean isLiked = likeRepository.existsByUserEmailAndDrinkId(userEmail, drink.getId());

        return DrinkResponse.from(drink, isLiked);
    }

    @Transactional
    public void deleteDrink(Long id, String userEmail) {
        Drink drink = drinkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("음료를 찾을 수 없습니다."));

        if (!drink.getAuthorEmail().equals(userEmail)) {
            throw new RuntimeException("삭제 권한이 없습니다.");
        }

        drinkRepository.delete(drink);
    }

    public List<DrinkResponse> getMyDrinks(String userEmail) {
        List<Drink> drinks = drinkRepository.findByAuthorEmail(userEmail);
        return drinks.stream()
                .map(drink -> DrinkResponse.from(drink, false))
                .collect(Collectors.toList());
    }

    public List<String> getCategories() {
        return drinkRepository.findAllCategories();
    }

    private Sort getSortOrder(String sortBy) {
        if ("popular".equals(sortBy)) {
            return Sort.by(Sort.Direction.DESC, "likesCount");
        }
        return Sort.by(Sort.Direction.DESC, "createdAt");
    }
}
