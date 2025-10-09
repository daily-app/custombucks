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
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"
import { fetchDrinks, getCategories, type Drink } from "@/lib/drinks-api"


export default function SearchPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("latest")
  const [showFilters, setShowFilters] = useState(false)
  const [categories, setCategories] = useState<string[]>([])
  const [drinks, setDrinks] = useState<Drink[]>([])
  const [loading, setLoading] = useState(false)

  // URL 쿼리에서 검색어 가져오기
  useEffect(() => {
    const query = searchParams.get("q")
    if (query) {
      setSearchQuery(query)
    }
  }, [searchParams])

  // 카테고리 목록 로드
  useEffect(() => {
    const loadCategories = async () => {
      const cats = await getCategories()
      setCategories(cats)
    }
    loadCategories()
  }, [])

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

  // 음료 목록 로드
  useEffect(() => {
    const loadDrinks = async () => {
      try {
        setLoading(true)
        const response = await fetchDrinks(0, 100, {
          searchQuery: searchQuery || undefined,
          category: selectedCategories.length === 1 ? selectedCategories[0] : undefined,
          sortBy,
        })
        setDrinks(response.data)
      } catch (error) {
        console.error('Failed to load drinks:', error)
      } finally {
        setLoading(false)
      }
    }
    loadDrinks()
  }, [searchQuery, selectedCategories, sortBy])

  const filteredDrinks = drinks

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
              {loading ? (
                <div className="flex justify-center items-center py-24">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <span className="ml-2 text-muted-foreground">검색 중...</span>
                </div>
              ) : filteredDrinks.length > 0 ? (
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
