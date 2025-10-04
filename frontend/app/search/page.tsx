"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"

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
]

const categories = ["에스프레소", "라떼", "프라푸치노", "콜드 브루", "리프레셔", "티"]

export default function SearchPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("latest")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const query = searchParams.get("q")
    if (query) {
      setSearchQuery(query)
    }
  }, [searchParams])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSearchQuery("")
  }

  const hasActiveFilters = selectedCategories.length > 0 || searchQuery

  const filteredDrinks = allDrinks
    .filter((drink) => {
      const matchesSearch =
        !searchQuery ||
        drink.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drink.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drink.basedrink.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(drink.category)

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === "popular") return b.likes - a.likes
      if (sortBy === "latest") return 0
      return 0
    })

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <section className="border-b border-border/40 bg-muted/30 py-8">
          <div className="container space-y-4">
            <h1 className="text-3xl font-bold tracking-tight">커스텀 검색</h1>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="커스텀 음료, 베이스 메뉴로 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-5 w-5" />
                <span className="hidden sm:inline">필터</span>
              </Button>
            </div>
          </div>
        </section>

        <div className="container py-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filters Sidebar */}
            <aside className={`w-full lg:w-64 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">필터</CardTitle>
                    {hasActiveFilters && (
                      <Button variant="ghost" size="sm" onClick={clearFilters} className="h-auto p-0 text-sm">
                        초기화
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Category Filter */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold">카테고리</Label>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox
                            id={`category-${category}`}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={() => toggleCategory(category)}
                          />
                          <label
                            htmlFor={`category-${category}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {category}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Results */}
            <div className="flex-1 space-y-6">
              {/* Results Header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {filteredDrinks.length}개의 커스텀
                    {searchQuery && (
                      <span>
                        {" "}
                        - <span className="font-semibold">&quot;{searchQuery}&quot;</span> 검색 결과
                      </span>
                    )}
                  </p>
                  {hasActiveFilters && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedCategories.map((category) => (
                        <div
                          key={category}
                          className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm"
                        >
                          <span>{category}</span>
                          <button onClick={() => toggleCategory(category)} className="hover:text-destructive">
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="정렬" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">최신순</SelectItem>
                    <SelectItem value="popular">인기순</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Drink Grid */}
              {filteredDrinks.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDrinks.map((drink) => (
                    <DrinkCard key={drink.id} {...drink} />
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-20">
                    <Search className="mb-4 h-12 w-12 text-muted-foreground" />
                    <p className="mb-2 text-lg font-semibold">검색 결과가 없습니다</p>
                    <p className="mb-6 text-sm text-muted-foreground text-center">다른 검색어나 필터를 시도해보세요</p>
                    <Button onClick={clearFilters}>필터 초기화</Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
