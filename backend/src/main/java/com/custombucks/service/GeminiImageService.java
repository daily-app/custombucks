package com.custombucks.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.auth.oauth2.GoogleCredentials;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class GeminiImageService {

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${spring.ai.vertex.ai.project-id}")
    private String projectId;

    @Value("${spring.ai.vertex.ai.location}")
    private String location;

    @Value("${spring.ai.vertex.ai.credentials-json}")
    private Resource credentialsResource;

    private GoogleCredentials credentials;

    @PostConstruct
    public void init() {
        try {
            log.info("Initializing Google Credentials from: {}", credentialsResource.getFilename());
            credentials = GoogleCredentials.fromStream(credentialsResource.getInputStream())
                    .createScoped("https://www.googleapis.com/auth/cloud-platform");
            log.info("Google Credentials loaded successfully");
        } catch (IOException e) {
            log.error("Failed to load Google Credentials", e);
            throw new RuntimeException("Failed to load Google Credentials", e);
        }
    }

    public byte[] generateDrinkImage(String title, String description, String baseDrink,
                                      String category, List<String> toppings) {
        try {
            // 프롬프트 생성
            String prompt = createPrompt(title, description, baseDrink, category, toppings);
            log.info("Generated prompt: {}", prompt);

//            log.warn("Vertex AI API not enabled - using placeholder image");
//            return getPlaceholderImage();

            // Imagen 3 API 호출하여 이미지 생성
             byte[] imageData = callImagenApi(prompt);

             // 이미지 데이터 검증
             if (imageData != null && imageData.length > 0) {
                 log.info("Image generated successfully - size: {} bytes", imageData.length);
             } else {
                 log.warn("Image data is empty or null");
             }

             return imageData;

        } catch (Exception e) {
            log.error("Failed to generate image with Gemini Imagen", e);
            return getPlaceholderImage();
        }
    }

    private String createPrompt(String title, String description, String baseDrink,
                                 String category, List<String> toppings) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("A professional, high-quality photo of a Starbucks-style beverage. ");
        prompt.append(String.format("The drink is called '%s'. ", title));
        prompt.append(String.format("Base: %s. ", baseDrink));
        prompt.append(String.format("Category: %s. ", category));

        if (toppings != null && !toppings.isEmpty()) {
            prompt.append("Toppings visible: ");
            prompt.append(String.join(", ", toppings));
            prompt.append(". ");
        }

        prompt.append(String.format("%s. ", description));
        prompt.append("Presented in a clear transparent cup with visible layers. ");
        prompt.append("Clean white cafe background. Natural lighting. Product photography style. ");
        prompt.append("High resolution, appetizing, professional composition. ");
        prompt.append("Similar to official Starbucks menu photos.");

        return prompt.toString();
    }

    private byte[] callImagenApi(String prompt) {
        try {
            // Access Token 갱신
            credentials.refreshIfExpired();
            String accessToken = credentials.getAccessToken().getTokenValue();
            log.info("Access token obtained");

            // Vertex AI Imagen 3 endpoint
            String url = String.format(
                "https://%s-aiplatform.googleapis.com/v1/projects/%s/locations/%s/publishers/google/models/imagen-3.0-generate-002:predict",
                location, projectId, location
            );

            log.info("Calling Imagen API: {}", url);

            // 요청 본문 생성
            Map<String, Object> instances = new HashMap<>();
            instances.put("prompt", prompt);

            Map<String, Object> parameters = new HashMap<>();
            parameters.put("sampleCount", 1);
            parameters.put("aspectRatio", "3:4"); // 음료 사진에 적합한 비율
            parameters.put("safetyFilterLevel", "block_few");
            parameters.put("personGeneration", "dont_allow");

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("instances", List.of(instances));
            requestBody.put("parameters", parameters);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(accessToken);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                log.info("Imagen API Response: {}", root.toString());

                // 응답에서 base64 인코딩된 이미지 추출
                JsonNode predictions = root.path("predictions");
                if (predictions.isArray() && predictions.size() > 0) {
                    String base64Image = predictions.get(0).path("bytesBase64Encoded").asText();

                    if (base64Image != null && !base64Image.isEmpty()) {
                        log.info("Image generated successfully");
                        return Base64.getDecoder().decode(base64Image);
                    }

                    // 또는 이미지 URL이 제공되는 경우
                    String imageUri = predictions.get(0).path("imageUri").asText();
                    if (imageUri != null && !imageUri.isEmpty()) {
                        return downloadImage(imageUri);
                    }
                }

                log.error("No image data in response: {}", response.getBody());
            }

            log.warn("Failed to generate image, using placeholder");
            return getPlaceholderImage();

        } catch (Exception e) {
            log.error("Error calling Imagen API", e);
            // 실패 시 플레이스홀더 이미지 반환
            return getPlaceholderImage();
        }
    }

    private byte[] downloadImage(String imageUrl) {
        try {
            ResponseEntity<byte[]> response = restTemplate.getForEntity(imageUrl, byte[].class);
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return response.getBody();
            }
            throw new RuntimeException("Failed to download image from URL: " + imageUrl);
        } catch (Exception e) {
            log.error("Error downloading image", e);
            return getPlaceholderImage();
        }
    }

    private byte[] getPlaceholderImage() {
        try {
            // 기본 플레이스홀더 이미지
            String placeholderUrl = "https://via.placeholder.com/600x800/00704A/ffffff?text=Drink+Image";
            ResponseEntity<byte[]> response = restTemplate.getForEntity(placeholderUrl, byte[].class);
            return response.getBody();
        } catch (Exception e) {
            log.error("Failed to get placeholder image", e);
            return new byte[0];
        }
    }
}
