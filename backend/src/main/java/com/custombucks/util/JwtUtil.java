package com.custombucks.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtParser;
import io.jsonwebtoken.Jwts;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.security.KeyFactory;
import java.security.PublicKey;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Component
public class JwtUtil {

    private static final String JWKS_URL = "https://auth.dailyapp.fun/.well-known/jwks.json";
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Map<String, PublicKey> publicKeyCache = new ConcurrentHashMap<>();

    public String getEmailFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return claims.getSubject();
    }

    public String getNameFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return claims.get("name", String.class);
    }

    @SuppressWarnings("unchecked")
    public List<String> getRolesFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return (List<String>) claims.get("roles");
    }

    public boolean validateToken(String token) {
        try {
            PublicKey publicKey = getPublicKey();

            Jwts.parser()
                .setSigningKey(publicKey)
                .build()
                .parseClaimsJws(token);
            return true;
        } catch (Exception e) {
            log.error("Token validation failed", e);
            return false;
        }
    }

    private Claims getAllClaimsFromToken(String token) {
        try {
            PublicKey publicKey = getPublicKey();

            return Jwts.parser()
                    .setSigningKey(publicKey)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse JWT token", e);
        }
    }

    private PublicKey getPublicKey() {
        // kid가 없으므로 고정 키로 캐싱
        String cacheKey = "default";

        if (publicKeyCache.containsKey(cacheKey)) {
            log.info("Using cached public key");
            return publicKeyCache.get(cacheKey);
        }

        try {
            log.info("Fetching public key from JWKS URL: {}", JWKS_URL);
            String response = restTemplate.getForObject(JWKS_URL, String.class);
            log.info("JWKS Response: {}", response);

            Map<String, Object> jwks = objectMapper.readValue(response, Map.class);
            List<Map<String, Object>> keys = (List<Map<String, Object>>) jwks.get("keys");

            if (keys == null || keys.isEmpty()) {
                throw new RuntimeException("No keys found in JWKS response");
            }

            // 첫 번째 키 사용 (kid가 없으므로)
            Map<String, Object> keyInfo = keys.get(0);
            String publicKeyStr = (String) keyInfo.get("key");

            if (publicKeyStr == null || publicKeyStr.isEmpty()) {
                throw new RuntimeException("Public key not found in JWKS response");
            }

            log.info("Public key extracted: {}", publicKeyStr.substring(0, 50) + "...");
            PublicKey publicKey = convertToPublicKey(publicKeyStr);
            publicKeyCache.put(cacheKey, publicKey);
            log.info("Public key cached successfully");
            return publicKey;
        } catch (Exception e) {
            log.error("Failed to fetch public key from JWKS", e);
            throw new RuntimeException("Failed to fetch public key from JWKS", e);
        }
    }

    private PublicKey convertToPublicKey(String keyStr) {
        try {
            // PEM 형식의 공개키를 파싱
            String publicKeyPEM = keyStr
                    .replace("-----BEGIN PUBLIC KEY-----", "")
                    .replace("-----END PUBLIC KEY-----", "")
                    .replaceAll("\\s", "");

            byte[] encoded = Base64.getDecoder().decode(publicKeyPEM);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");

            // X.509 형식으로 변환
            java.security.spec.X509EncodedKeySpec keySpec = new java.security.spec.X509EncodedKeySpec(encoded);
            return keyFactory.generatePublic(keySpec);
        } catch (Exception e) {
            throw new RuntimeException("Failed to convert string to PublicKey", e);
        }
    }
}
