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
    public User createOrUpdateUser(String email) {
        return userRepository.findByEmail(email)
                .orElseGet(() -> {
                    // 새로운 사용자 생성
                    // 초기에는 name과 이메일 일치
                    log.info("Creating new user: ({})", email);
                    User newUser = User.builder()
                            .email(email)
                            .name(email)
                            .build();
                    return userRepository.save(newUser);
                });
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));
    }
}
