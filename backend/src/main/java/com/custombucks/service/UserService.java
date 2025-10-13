package com.custombucks.service;

import com.custombucks.entity.User;
import com.custombucks.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional
    public User createOrUpdateUser(String email, String name) {
        return userRepository.findByEmail(email)
                .map(existingUser -> {
                    // 기존 사용자의 name 업데이트 (변경된 경우)
                    if (name != null && !name.equals(existingUser.getName())) {
                        log.info("Updating user name: {} -> {}", existingUser.getName(), name);
                        existingUser.setName(name);
                        return userRepository.save(existingUser);
                    }
                    return existingUser;
                })
                .orElseGet(() -> {
                    // 새로운 사용자 생성
                    log.info("Creating new user: {} ({})", email, name);
                    User newUser = User.builder()
                            .email(email)
                            .name(name != null ? name : email)
                            .build();
                    return userRepository.save(newUser);
                });
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));
    }
}
