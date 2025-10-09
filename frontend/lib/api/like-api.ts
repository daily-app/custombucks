import apiClient from './axios-config';
import { ApiResponse, DrinkResponse } from './drink-api';

export const likeApi = {
  // 좋아요 추가
  likeDrink: async (drinkId: string): Promise<void> => {
    await apiClient.post(`/likes/${drinkId}`);
  },

  // 좋아요 취소
  unlikeDrink: async (drinkId: string): Promise<void> => {
    await apiClient.post(`/likes/${drinkId}`);
  },

  // 좋아요한 음료 목록
  getLikedDrinks: async (): Promise<DrinkResponse[]> => {
    const response = await apiClient.get<ApiResponse<DrinkResponse[]>>('/likes/my');
    return response.data.data;
  },

  // 좋아요 상태 확인
  checkLike: async (drinkId: string): Promise<boolean> => {
    const response = await apiClient.get<ApiResponse<boolean>>(`/likes/${drinkId}/check`);
    return response.data.data;
  },
};
