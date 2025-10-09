"use client"

import { useState, useCallback, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SlidersHorizontal, Loader2 } from "lucide-react"
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll"
import { fetchDrinks, getCategories, type Drink, type DrinksFilters } from "@/lib/drinks-api"

export default function DrinksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [sortBy, setSortBy] = useState("latest")
  const [categories, setCategories] = useState<string[]>([])

  // 무한 스크롤을 위한 fetchData 함수
  const fetchData = useCallback(
    async (page: number, limit: number) => {
      const filters: DrinksFilters = {
        searchQuery: searchQuery || undefined,
        category: category !== "all" ? category : undefined,
        sortBy: sortBy,
      }
      return await fetchDrinks(page, limit, filters)
    },
    [searchQuery, category, sortBy]
  )

  const {
    data: drinks,
    loading,
    error,
    hasMore,
    total,
    reset,
    isLoadingMore,
    loadMoreRef,
  } = useInfiniteScroll({
    fetchData,
    limit: 12,
  })

  // 카테고리 목록 로드
  useEffect(() => {
    const loadCategories = async () => {
      const cats = await getCategories()
      setCategories(cats)
    }
    loadCategories()
  }, [])

  // 필터 변경 시 데이터 리셋
  useEffect(() => {
    reset()
  }, [searchQuery, category, sortBy])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border/40 bg-card/50 py-16">
          <div className="container space-y-4">
            <h1 className="text-5xl font-bold tracking-tight">커스텀 음료 둘러보기</h1>
            <p className="text-xl text-muted-foreground">
              다양한 커스텀 레시피를 탐색하고 마음에 드는 음료를 찾아보세요
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b border-border/40 bg-background py-8">
          <div className="container">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="커스텀 음료 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <div className="flex items-center gap-3">
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-[160px]">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="카테고리" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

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
            </div>
          </div>
        </section>

        {/* Drinks Grid */}
        <section className="py-16">
          <div className="container">
            {loading ? (
              <div className="flex justify-center items-center py-24">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">음료를 불러오는 중...</span>
              </div>
            ) : error ? (
              <div className="py-24 text-center">
                <p className="text-xl text-destructive mb-4">{error}</p>
                <Button onClick={reset} variant="outline">
                  다시 시도
                </Button>
              </div>
            ) : drinks.length > 0 ? (
              <>
                <div className="mb-8 text-sm text-muted-foreground">
                  총 {total}개의 커스텀 음료 중 {drinks.length}개 표시
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {drinks.map((drink) => (
                    <DrinkCard key={drink.id} {...drink} />
                  ))}
                </div>

                {/* 무한 스크롤 트리거 */}
                {hasMore && (
                  <div ref={loadMoreRef} className="mt-16 flex justify-center">
                    {isLoadingMore ? (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>더 많은 음료를 불러오는 중...</span>
                      </div>
                    ) : (
                      <Button variant="outline" onClick={() => {}}>
                        더 보기
                      </Button>
                    )}
                  </div>
                )}

                {/* 모든 데이터 로드 완료 */}
                {!hasMore && drinks.length > 0 && (
                  <div className="mt-16 text-center text-muted-foreground">
                    <p>모든 음료를 불러왔습니다</p>
                  </div>
                )}
              </>
            ) : (
              <div className="py-24 text-center">
                <p className="text-xl text-muted-foreground">검색 결과가 없습니다</p>
                <p className="text-sm text-muted-foreground mt-2">
                  다른 검색어나 카테고리를 시도해보세요
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
