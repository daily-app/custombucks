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

    @SuppressWarnings("unchecked")
    public List<String> getRolesFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return (List<String>) claims.get("roles");
    }

    public boolean validateToken(String token) {
        try {
            String keyId = getKeyIdFromToken(token);
            PublicKey publicKey = getPublicKey(keyId);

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
            String keyId = getKeyIdFromToken(token);
            PublicKey publicKey = getPublicKey(keyId);

            return Jwts.parser()
                    .setSigningKey(publicKey)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse JWT token", e);
        }
    }

    private String getKeyIdFromToken(String token) {
        try {
            String[] parts = token.split("\\.");
            String header = new String(Base64.getUrlDecoder().decode(parts[0]));
            Map<String, Object> headerMap = objectMapper.readValue(header, Map.class);
            return (String) headerMap.get("kid");
        } catch (Exception e) {
            throw new RuntimeException("Failed to extract key ID from token", e);
        }
    }

    private PublicKey getPublicKey(String keyId) {
        if (publicKeyCache.containsKey(keyId)) {
            return publicKeyCache.get(keyId);
        }

        try {
            String response = restTemplate.getForObject(JWKS_URL, String.class);
            Map<String, Object> jwks = objectMapper.readValue(response, Map.class);
            String publicKeyStr = (String) jwks.get("key");

            PublicKey publicKey = convertToPublicKey(publicKeyStr);
            publicKeyCache.put(keyId, publicKey);
            return publicKey;
        } catch (Exception e) {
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
