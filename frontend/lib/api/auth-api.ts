import { authClient } from './axios-config';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    email: string;
    name: string;
    roles: string[];
  };
}

export const authApi = {
  // 로그인
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await authClient.post('/login', data);
    return response.data;
  },

  // 회원가입
  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    const response = await authClient.post('/register', data);
    return response.data;
  },

  // 토큰 저장
  saveTokens: (accessToken: string, refreshToken: string) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },

  // 사용자 정보 저장
  saveUser: (email: string, name: string) => {
    localStorage.setItem('user', JSON.stringify({ email, name }));
  },

  // 로그아웃
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  // 저장된 사용자 정보 가져오기
  getUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // 토큰 가져오기
  getAccessToken: () => {
    return localStorage.getItem('accessToken');
  },
};
