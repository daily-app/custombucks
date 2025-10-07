package com.custombucks.controller;

import com.custombucks.dto.ApiResponse;
import com.custombucks.service.DrinkService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final DrinkService drinkService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<String>>> getCategories() {
        List<String> categories = drinkService.getCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
}
