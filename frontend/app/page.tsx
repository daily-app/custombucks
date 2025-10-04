import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Sparkles, Coffee } from "lucide-react"
import Link from "next/link"

// Mock data - Starbucks custom drinks
const featuredDrinks = [
  {
    id: "1",
    title: "브라운 슈가 오트밀크 쉐이큰",
    description: "달콤한 브라운 슈가와 부드러운 오트밀크의 완벽한 조화",
    image: "/brown-sugar-oat-milk-shaken-espresso.jpg",
    author: "카페인중독",
    basedrink: "쉐이큰 에스프레소",
    category: "에스프레소",
    likes: 1247,
    isLiked: false,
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
    isLiked: true,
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
    isLiked: false,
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
    isLiked: false,
  },
]

const popularDrinks = [
  {
    id: "5",
    title: "돌체 콜드 브루",
    description: "달콤한 돌체 시럽과 부드러운 콜드 브루의 만남",
    image: "/dolce-cold-brew.jpg",
    author: "콜드브루킹",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 1523,
    isLiked: false,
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
    isLiked: true,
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
    isLiked: false,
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
    isLiked: false,
  },
]

export default function HomePage() {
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

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredDrinks.map((drink) => (
                <DrinkCard key={drink.id} {...drink} />
              ))}
            </div>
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
