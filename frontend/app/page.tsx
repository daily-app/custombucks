"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Sparkles, Loader2 } from "lucide-react"
import Link from "next/link"
import { fetchDrinks, type Drink } from "@/lib/drinks-api"

export default function HomePage() {
  const [featuredDrinks, setFeaturedDrinks] = useState<Drink[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDrinks = async () => {
      try {
        setLoading(true)
        // 최신순으로 8개 가져오기
        const response = await fetchDrinks(0, 8, { sortBy: 'latest' })
        setFeaturedDrinks(response.data)
      } catch (error) {
        console.error('Failed to load drinks:', error)
      } finally {
        setLoading(false)
      }
    }
    loadDrinks()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-4xl text-center space-y-8">
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-balance">
                나만의 스타벅스
                <br />
                <span className="text-primary">커스텀 레시피</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto">
                특별한 커스터마이징으로 완성되는 나만의 음료를 공유하고 발견하세요
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button size="lg" className="gap-2 text-base" asChild>
                  <Link href="/drinks">
                    커스텀 둘러보기
                    <TrendingUp className="h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                  <Link href="/drink/new">
                    커스텀 등록하기
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Drinks */}
        <section className="py-20 md:py-24 border-t border-border/40">
          <div className="container space-y-12">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">추천 커스텀</h2>
                <p className="text-muted-foreground text-lg">오늘의 특별한 커스텀 레시피</p>
              </div>
              <Button variant="ghost" className="gap-2" asChild>
                <Link href="/drinks">
                  전체보기
                  <Sparkles className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-24">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : featuredDrinks.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredDrinks.map((drink) => (
                  <DrinkCard key={drink.id} {...drink} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>아직 등록된 커스텀 음료가 없습니다</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl rounded-2xl border border-border/40 bg-card p-12 md:p-16 text-center space-y-6">
              <h2 className="text-4xl font-bold tracking-tight">나만의 커스텀을 공유해보세요</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                당신의 특별한 스타벅스 레시피를 다른 사람들과 나누고, 커피 커뮤니티의 일원이 되어보세요
              </p>
              <Button size="lg" className="mt-4 text-base" asChild>
                <Link href="/drink/new">
                  지금 시작하기
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
