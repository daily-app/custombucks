package com.custombucks.controller;

import com.custombucks.dto.ApiResponse;
import com.custombucks.dto.DrinkResponse;
import com.custombucks.service.LikeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/likes")
@RequiredArgsConstructor
public class LikeController {

    private final LikeService likeService;

    @PostMapping("/{drinkId}")
    public ResponseEntity<ApiResponse<Void>> toggleLike(
            @PathVariable Long drinkId,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        likeService.toggleLike(drinkId, userEmail);
        return ResponseEntity.ok(ApiResponse.success("좋아요 상태가 변경되었습니다.", null));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<DrinkResponse>>> getLikedDrinks(
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        List<DrinkResponse> drinks = likeService.getLikedDrinks(userEmail);
        return ResponseEntity.ok(ApiResponse.success(drinks));
    }

    @GetMapping("/{drinkId}/check")
    public ResponseEntity<ApiResponse<Boolean>> checkLike(
            @PathVariable Long drinkId,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        boolean isLiked = likeService.isLiked(drinkId, userEmail);
        return ResponseEntity.ok(ApiResponse.success(isLiked));
    }
}
