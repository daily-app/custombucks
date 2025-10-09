package com.custombucks.controller;

import com.custombucks.dto.ApiResponse;
import com.custombucks.dto.DrinkRequest;
import com.custombucks.dto.DrinkResponse;
import com.custombucks.dto.PageResponse;
import com.custombucks.entity.User;
import com.custombucks.service.DrinkService;
import com.custombucks.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drinks")
@RequiredArgsConstructor
public class DrinkController {

    private final DrinkService drinkService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<DrinkResponse>>> getDrinks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "latest") String sortBy,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String searchQuery,
            Authentication authentication
    ) {
        String userEmail = authentication != null ? authentication.getName() : null;
        PageResponse<DrinkResponse> drinks = drinkService.getDrinks(page, size, sortBy, category, searchQuery, userEmail);
        return ResponseEntity.ok(ApiResponse.success(drinks));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DrinkResponse>> getDrink(
            @PathVariable Long id,
            Authentication authentication
    ) {
        String userEmail = authentication != null ? authentication.getName() : null;
        DrinkResponse drink = drinkService.getDrinkById(id, userEmail);
        return ResponseEntity.ok(ApiResponse.success(drink));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DrinkResponse>> createDrink(
            @RequestBody DrinkRequest request,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        User user = userService.getUserByEmail(userEmail);
        DrinkResponse drink = drinkService.createDrink(request, userEmail, user.getName());
        return ResponseEntity.ok(ApiResponse.success("음료가 등록되었습니다.", drink));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DrinkResponse>> updateDrink(
            @PathVariable Long id,
            @RequestBody DrinkRequest request,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        DrinkResponse drink = drinkService.updateDrink(id, request, userEmail);
        return ResponseEntity.ok(ApiResponse.success("음료가 수정되었습니다.", drink));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDrink(
            @PathVariable Long id,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        drinkService.deleteDrink(id, userEmail);
        return ResponseEntity.ok(ApiResponse.success("음료가 삭제되었습니다.", null));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<DrinkResponse>>> getMyDrinks(
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        List<DrinkResponse> drinks = drinkService.getMyDrinks(userEmail);
        return ResponseEntity.ok(ApiResponse.success(drinks));
    }
}
