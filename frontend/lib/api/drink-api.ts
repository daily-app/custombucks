import apiClient from './axios-config';

export interface DrinkRequest {
  title: string;
  description: string;
  image?: string;
  baseDrink: string;
  category: string;
  espressoShots?: number;
  syrupType?: string;
  syrupPumps?: number;
  milkType?: string;
  iceLevel?: string;
  whippedCream?: boolean;
  toppings?: string;
}

export interface DrinkResponse {
  id: number;
  title: string;
  description: string;
  image: string;
  baseDrink: string;
  category: string;
  espressoShots?: number;
  syrupType?: string;
  syrupPumps?: number;
  milkType?: string;
  iceLevel?: string;
  whippedCream?: boolean;
  toppings?: string;
  likesCount: number;
  authorEmail: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
  isLiked?: boolean;
}

export interface PageResponse<T> {
  data: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasMore: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface DrinksFilters {
  page?: number;
  size?: number;
  sortBy?: string;
  category?: string;
  searchQuery?: string;
}

export const drinkApi = {
  // 음료 목록 조회
  getDrinks: async (filters: DrinksFilters = {}): Promise<PageResponse<DrinkResponse>> => {
    const params = new URLSearchParams();
    if (filters.page !== undefined) params.append('page', filters.page.toString());
    if (filters.size !== undefined) params.append('size', filters.size.toString());
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.category) params.append('category', filters.category);
    if (filters.searchQuery) params.append('searchQuery', filters.searchQuery);

    const response = await apiClient.get<ApiResponse<PageResponse<DrinkResponse>>>(`/drinks?${params}`);
    return response.data.data;
  },

  // 음료 상세 조회
  getDrinkById: async (id: number): Promise<DrinkResponse> => {
    const response = await apiClient.get<ApiResponse<DrinkResponse>>(`/drinks/${id}`);
    return response.data.data;
  },

  // 음료 등록
  createDrink: async (data: DrinkRequest): Promise<DrinkResponse> => {
    const response = await apiClient.post<ApiResponse<DrinkResponse>>('/drinks', data);
    return response.data.data;
  },

  // 음료 수정
  updateDrink: async (id: number, data: DrinkRequest): Promise<DrinkResponse> => {
    const response = await apiClient.put<ApiResponse<DrinkResponse>>(`/drinks/${id}`, data);
    return response.data.data;
  },

  // 음료 삭제
  deleteDrink: async (id: number): Promise<void> => {
    await apiClient.delete(`/drinks/${id}`);
  },

  // 내가 등록한 음료 목록
  getMyDrinks: async (): Promise<DrinkResponse[]> => {
    const response = await apiClient.get<ApiResponse<DrinkResponse[]>>('/drinks/my');
    return response.data.data;
  },

  // 카테고리 목록
  getCategories: async (): Promise<string[]> => {
    const response = await apiClient.get<ApiResponse<string[]>>('/categories');
    return response.data.data;
  },
};
