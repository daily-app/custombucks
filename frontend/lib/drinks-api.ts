import { drinkApi, DrinksFilters as ApiFilters, DrinkResponse } from './api/drink-api'

export interface Drink {
  id: string
  title: string
  description: string
  image: string
  author: string
  basedrink: string
  category: string
  likes: number
  isLiked?: boolean
}

export interface DrinksResponse {
  data: Drink[]
  hasMore: boolean
  total: number
}

export interface DrinksFilters {
  searchQuery?: string
  category?: string
  sortBy?: string
}

// DrinkResponse를 Drink로 변환
function convertToDrink(response: DrinkResponse): Drink {
  return {
    id: response.id.toString(),
    title: response.title,
    description: response.description,
    image: response.image || '/placeholder.svg',
    author: response.authorName,
    basedrink: response.baseDrink,
    category: response.category,
    likes: response.likesCount,
    isLiked: response.isLiked,
  }
}

// API 함수들
export async function fetchDrinks(
  page: number = 0,
  limit: number = 12,
  filters: DrinksFilters = {}
): Promise<DrinksResponse> {
  try {
    const apiFilters: ApiFilters = {
      page,
      size: limit,
      sortBy: filters.sortBy || 'latest',
      category: filters.category && filters.category !== 'all' ? filters.category : undefined,
      searchQuery: filters.searchQuery,
    }

    const response = await drinkApi.getDrinks(apiFilters)

    return {
      data: response.data.map(convertToDrink),
      hasMore: response.hasMore,
      total: response.totalElements,
    }
  } catch (error) {
    console.error('Failed to fetch drinks:', error)
    return {
      data: [],
      hasMore: false,
      total: 0,
    }
  }
}

// 모든 음료 데이터를 가져오는 함수 (필터링 없이)
export async function getAllDrinks(): Promise<Drink[]> {
  try {
    const response = await drinkApi.getDrinks({ page: 0, size: 100 })
    return response.data.map(convertToDrink)
  } catch (error) {
    console.error('Failed to fetch all drinks:', error)
    return []
  }
}

// 카테고리 목록을 가져오는 함수
export async function getCategories(): Promise<string[]> {
  try {
    return await drinkApi.getCategories()
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    return []
  }
}
