# CustomBucks

커스텀 음료 레시피를 공유하고 관리하는 플랫폼

## 프로젝트 개요

CustomBucks는 사용자가 자신만의 커스텀 음료 레시피를 만들고 공유할 수 있는 웹 애플리케이션입니다. AI 기반 이미지 분석을 통해 음료 사진에서 레시피를 자동으로 추출하고, 다른 사용자들과 레시피를 공유할 수 있습니다.

## 기술 스택

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Radix UI
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Form Validation**: React Hook Form + Zod

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Security**: Spring Security + JWT
- **Database**: MySQL + Spring Data JPA
- **Image Storage**: AWS S3
- **AI Integration**: Google Cloud AI Platform (Gemini)
- **Build Tool**: Gradle

### DevOps
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **GitOps**: ArgoCD (추정)
- **Container Registry**: Docker Hub

## 주요 기능

- 커스텀 음료 레시피 등록 및 관리
- AI 기반 이미지 분석을 통한 레시피 자동 추출
- 음료 카테고리별 분류 및 검색
- 사용자 인증 및 권한 관리 (JWT)
- 음료 좋아요 기능
- 페이지네이션을 통한 효율적인 데이터 조회

## 프로젝트 구조

```
custombucks/
├── frontend/                 # Next.js 프론트엔드
│   ├── app/                 # App Router 페이지
│   │   ├── auth/           # 인증 관련 페이지
│   │   ├── drink/          # 음료 상세 페이지
│   │   ├── drinks/         # 음료 목록 페이지
│   │   ├── mypage/         # 마이페이지
│   │   ├── search/         # 검색 페이지
│   │   └── settings/       # 설정 페이지
│   ├── components/         # 재사용 가능한 컴포넌트
│   ├── hooks/              # 커스텀 훅
│   ├── lib/                # 유틸리티 함수
│   └── Dockerfile          # 프론트엔드 Docker 이미지
│
├── backend/                 # Spring Boot 백엔드
│   ├── src/main/java/com/custombucks/
│   │   ├── config/         # 설정 클래스 (Security, S3, RestTemplate)
│   │   ├── controller/     # REST API 컨트롤러
│   │   ├── dto/            # 데이터 전송 객체
│   │   ├── entity/         # JPA 엔티티
│   │   ├── repository/     # 데이터 접근 계층
│   │   ├── security/       # JWT 인증 필터
│   │   └── service/        # 비즈니스 로직
│   ├── build.gradle        # Gradle 빌드 설정
│   └── Dockerfile          # 백엔드 Docker 이미지
│
└── .github/workflows/       # CI/CD 워크플로우
    └── docker-build-push.yml
```

## 시작하기

### 사전 요구사항

- Node.js 20+
- Java 17+
- MySQL
- Docker (선택사항)
- AWS S3 계정
- Google Cloud AI Platform 계정

### 환경 변수 설정

#### Backend (application.properties)
```properties
# 데이터베이스
spring.datasource.url=jdbc:mysql://localhost:3306/custombucks
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT
jwt.secret=your_jwt_secret
jwt.expiration=86400000

# AWS S3
aws.s3.bucket=your_bucket_name
aws.s3.region=your_region
aws.access.key=your_access_key
aws.secret.key=your_secret_key

# Google AI
google.ai.project.id=your_project_id
google.ai.location=your_location
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 로컬 개발 환경 실행

#### Backend
```bash
cd backend
./gradlew bootRun
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

프론트엔드는 `http://localhost:3000`, 백엔드는 `http://localhost:8080`에서 실행됩니다.

### Docker로 실행

#### Frontend
```bash
cd frontend
docker build -t custombucks-frontend .
docker run -p 3000:3000 custombucks-frontend
```

#### Backend
```bash
cd backend
./gradlew build
docker build -t custombucks-backend .
docker run -p 8080:8080 custombucks-backend
```

## API 문서

### 주요 엔드포인트

#### 음료 관련
- `GET /api/drinks` - 음료 목록 조회 (페이지네이션)
- `GET /api/drinks/{id}` - 음료 상세 조회
- `POST /api/drinks` - 음료 등록
- `PUT /api/drinks/{id}` - 음료 수정
- `DELETE /api/drinks/{id}` - 음료 삭제

#### 좋아요 관련
- `POST /api/likes/{drinkId}` - 좋아요 추가
- `DELETE /api/likes/{drinkId}` - 좋아요 취소
- `GET /api/likes/user` - 사용자가 좋아요한 음료 목록

#### 카테고리
- `GET /api/categories` - 카테고리 목록 조회

## CI/CD

프로젝트는 GitHub Actions를 사용하여 자동화된 빌드 및 배포를 수행합니다.

### 워크플로우 트리거
- `main` 브랜치에 Push
- Pull Request 생성
- 수동 실행 (workflow_dispatch)

### 빌드 프로세스
1. 변경 사항 감지 (frontend/backend)
2. Docker 이미지 빌드 및 Docker Hub에 Push
3. GitOps 저장소의 Kubernetes 매니페스트 업데이트
4. ArgoCD를 통한 자동 배포

## 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 등록해주세요.
