// Mock data for drinks
const allDrinks = [
  {
    id: "1",
    title: "브라운 슈가 오트밀크 쉐이큰",
    description: "달콤한 브라운 슈가와 부드러운 오트밀크의 완벽한 조화",
    image: "/brown-sugar-oat-milk-shaken-espresso.jpg",
    author: "카페인중독",
    basedrink: "쉐이큰 에스프레소",
    category: "에스프레소",
    likes: 1247,
  },
  {
    id: "2",
    title: "화이트 초콜릿 모카 프라푸치노",
    description: "화이트 초콜릿의 달콤함과 에스프레소의 쌉싸름함",
    image: "/white-chocolate-mocha-frappuccino.jpg",
    author: "프라푸치노러버",
    basedrink: "자바 칩 프라푸치노",
    category: "프라푸치노",
    likes: 892,
  },
  {
    id: "3",
    title: "딸기 아사이 레모네이드",
    description: "상큼한 딸기와 아사이의 건강한 조합",
    image: "/strawberry-acai-lemonade.jpg",
    author: "건강음료",
    basedrink: "핑크 드링크",
    category: "리프레셔",
    likes: 634,
  },
  {
    id: "4",
    title: "카라멜 마키아또 변형",
    description: "바닐라 시럽 추가와 엑스트라 샷으로 더 진하게",
    image: "/caramel-macchiato-custom.jpg",
    author: "마키아또마스터",
    basedrink: "카라멜 마키아또",
    category: "라떼",
    likes: 1089,
  },
  {
    id: "5",
    title: "돌체 콜드 브루",
    description: "달콤한 돌체 시럽과 부드러운 콜드 브루의 만남",
    image: "/dolce-cold-brew.jpg",
    author: "콜드브루킹",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 1523,
  },
  {
    id: "6",
    title: "민트 초코 프라푸치노",
    description: "시원한 민트와 진한 초콜릿의 환상적인 조합",
    image: "/mint-chocolate-frappuccino.jpg",
    author: "민초단",
    basedrink: "자바 칩 프라푸치노",
    category: "프라푸치노",
    likes: 1456,
  },
  {
    id: "7",
    title: "바닐라 크림 콜드 브루",
    description: "부드러운 바닐라 크림과 강렬한 콜드 브루",
    image: "/vanilla-cream-cold-brew.jpg",
    author: "커피애호가",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 987,
  },
  {
    id: "8",
    title: "카페 모카 변형",
    description: "헤이즐넛 시럽 추가로 더욱 풍부한 맛",
    image: "/cafe-mocha-hazelnut.jpg",
    author: "모카러버",
    basedrink: "카페 모카",
    category: "라떼",
    likes: 756,
  },
  {
    id: "9",
    title: "아이스 아메리카노 변형",
    description: "에스프레소 샷 추가로 더 진한 맛",
    image: "/iced-americano.jpg",
    author: "아메리카노러버",
    basedrink: "아이스 아메리카노",
    category: "에스프레소",
    likes: 1123,
  },
  {
    id: "10",
    title: "자바 칩 프라푸치노",
    description: "진한 초콜릿과 커피의 완벽한 조화",
    image: "/java-chip-frappuccino.jpg",
    author: "프라푸치노마스터",
    basedrink: "자바 칩 프라푸치노",
    category: "프라푸치노",
    likes: 1345,
  },
  {
    id: "11",
    title: "바닐라 스위트 크림 콜드 브루",
    description: "달콤한 바닐라 크림과 부드러운 콜드 브루",
    image: "/vanilla-sweet-cream-cold-brew.jpg",
    author: "콜드브루킹",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 987,
  },
  {
    id: "12",
    title: "카라멜 클라우드 마키아또",
    description: "구름처럼 부드러운 카라멜 마키아또",
    image: "/caramel-cloud-macchiato.jpg",
    author: "마키아또마스터",
    basedrink: "카라멜 마키아또",
    category: "라떼",
    likes: 1456,
  },
]

export interface Drink {
  id: string
  title: string
  description: string
  image: string
  author: string
  basedrink: string
  category: string
  likes: number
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

// API 함수들
export async function fetchDrinks(
  page: number = 1,
  limit: number = 12,
  filters: DrinksFilters = {}
): Promise<DrinksResponse> {
  // 실제 API 호출을 시뮬레이션하기 위한 지연
  await new Promise(resolve => setTimeout(resolve, 500))

  let filteredDrinks = [...allDrinks]

  // 검색 필터 적용
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase()
    filteredDrinks = filteredDrinks.filter(
      drink =>
        drink.title.toLowerCase().includes(query) ||
        drink.description.toLowerCase().includes(query) ||
        drink.author.toLowerCase().includes(query) ||
        drink.basedrink.toLowerCase().includes(query)
    )
  }

  // 카테고리 필터 적용
  if (filters.category && filters.category !== "all") {
    filteredDrinks = filteredDrinks.filter(drink => drink.category === filters.category)
  }

  // 정렬 적용
  if (filters.sortBy === "popular") {
    filteredDrinks.sort((a, b) => b.likes - a.likes)
  } else if (filters.sortBy === "latest") {
    // 최신순은 ID 기준으로 정렬 (실제로는 생성일 기준)
    filteredDrinks.sort((a, b) => parseInt(b.id) - parseInt(a.id))
  }

  const total = filteredDrinks.length
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedDrinks = filteredDrinks.slice(startIndex, endIndex)
  const hasMore = endIndex < total

  return {
    data: paginatedDrinks,
    hasMore,
    total,
  }
}

// 모든 음료 데이터를 가져오는 함수 (필터링 없이)
export function getAllDrinks(): Drink[] {
  return allDrinks
}

// 카테고리 목록을 가져오는 함수
export function getCategories(): string[] {
  const categories = new Set(allDrinks.map(drink => drink.category))
  return Array.from(categories)
}
