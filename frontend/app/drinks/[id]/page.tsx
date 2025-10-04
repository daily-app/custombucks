import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Heart, Coffee, DollarSign, Info, User, Calendar, ArrowLeft, Home } from "lucide-react"
import { DrinkCard } from "@/components/drink-card"

// Mock data - 실제로는 API에서 가져옴
const mockDrink = {
  id: "1",
  title: "카라멜 클라우드 마키아또",
  description: "부드러운 폼과 달콤한 카라멜이 어우러진 커스텀 음료",
  image: "/caramel-cloud-macchiato.jpg",
  author: "커피러버",
  authorAvatar: "/placeholder.svg?height=40&width=40",
  createdAt: "2024-01-15",
  likes: 234,
  isLiked: false,

  // 스타벅스 커스텀 필드
  baseDrink: "카라멜 마키아또",
  category: "라떼",

  customOptions: {
    espressoShots: { value: 3, default: 2, label: "에스프레소 샷" },
    syrup: { type: "바닐라 시럽", pumps: 2, label: "시럽" },
    milk: { type: "오트 밀크", label: "우유" },
    ice: { level: "적게", label: "얼음" },
    whippedCream: { added: true, label: "휘핑크림" },
    toppings: ["카라멜 드리즐", "시나몬 파우더"],
  },

  expectedCost: "+2,100원",

  orderTips: [
    "사이렌 오더에서 '카라멜 마키아또' 선택",
    "에스프레소 샷 1개 추가 (+600원)",
    "우유를 오트 밀크로 변경 (+700원)",
    "바닐라 시럽 2펌프 추가 (+800원)",
    "얼음 적게 요청",
    "휘핑크림 추가하고 카라멜 드리즐, 시나몬 파우더 토핑 요청",
  ],

  tags: ["달콤한", "부드러운", "카페인 강함"],
}

const relatedDrinks = [
  {
    id: "2",
    title: "화이트 초콜릿 모카 프라푸치노",
    description: "달콤한 화이트 초콜릿과 에스프레소의 조화",
    image: "/white-chocolate-mocha-frappuccino.jpg",
    author: "스벅마니아",
    basedrink: "화이트 초콜릿 모카 프라푸치노",
    category: "프라푸치노",
    likes: 189,
  },
  {
    id: "3",
    title: "딸기 아사이 레모네이드",
    description: "상큼한 딸기와 레몬의 완벽한 조합",
    image: "/strawberry-acai-lemonade.jpg",
    author: "음료덕후",
    basedrink: "핑크 드링크",
    category: "리프레셔",
    likes: 156,
  },
  {
    id: "4",
    title: "바닐라 크림 콜드 브루",
    description: "부드러운 바닐라 크림과 콜드 브루의 만남",
    image: "/vanilla-sweet-cream-cold-brew.jpg",
    author: "커피홀릭",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 201,
  },
]

export default function DrinkDetailPage({ params }: { params: { id: string } }) {
  const drink = mockDrink

  if (!drink) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-background">
          <div className="container mx-auto px-4 py-8 max-w-6xl">
            {/* 네비게이션 바 */}
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/" className="gap-2">
                  <Home className="h-4 w-4" />
                  홈으로
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/drinks" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  음료 목록
                </Link>
              </Button>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* 음료 이미지 */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <Image
                  src={drink.image || "/placeholder.svg?height=600&width=600&query=starbucks custom drink"}
                  alt={drink.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* 음료 정보 */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-sm">
                      {drink.category}
                    </Badge>
                    {drink.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <h1 className="text-4xl font-bold tracking-tight">{drink.title}</h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">{drink.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{drink.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{drink.createdAt}</span>
                  </div>
                </div>

                <Separator />

                {/* 베이스 메뉴 */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Coffee className="h-4 w-4" />
                    <span>베이스 메뉴</span>
                  </div>
                  <p className="text-lg font-semibold">{drink.baseDrink}</p>
                </div>

                <Separator />

                {/* 좋아요 버튼 */}
                <Button size="lg" className="w-full gap-2" variant={drink.isLiked ? "default" : "outline"}>
                  <Heart className={`h-5 w-5 ${drink.isLiked ? "fill-current" : ""}`} />
                  <span>{drink.isLiked ? "좋아요 취소" : "좋아요"}</span>
                  <span className="ml-1">({drink.likes})</span>
                </Button>
              </div>
            </div>

            {/* 커스텀 옵션 */}
            <Card className="mb-8">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold">커스텀 옵션</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* 에스프레소 샷 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{drink.customOptions.espressoShots.label}</p>
                    <p className="text-lg">
                      {drink.customOptions.espressoShots.value}샷
                      <span className="text-sm text-muted-foreground ml-2">
                        (기본 {drink.customOptions.espressoShots.default}샷)
                      </span>
                    </p>
                  </div>

                  {/* 시럽 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{drink.customOptions.syrup.label}</p>
                    <p className="text-lg">
                      {drink.customOptions.syrup.type} {drink.customOptions.syrup.pumps}펌프
                    </p>
                  </div>

                  {/* 우유 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{drink.customOptions.milk.label}</p>
                    <p className="text-lg">{drink.customOptions.milk.type}</p>
                  </div>

                  {/* 얼음 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{drink.customOptions.ice.label}</p>
                    <p className="text-lg">{drink.customOptions.ice.level}</p>
                  </div>

                  {/* 휘핑크림 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{drink.customOptions.whippedCream.label}</p>
                    <p className="text-lg">{drink.customOptions.whippedCream.added ? "추가" : "없음"}</p>
                  </div>

                  {/* 토핑 */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">토핑</p>
                    <div className="flex flex-wrap gap-2">
                      {drink.customOptions.toppings.map((topping) => (
                        <Badge key={topping} variant="secondary">
                          {topping}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 주문 팁 */}
            <Card className="mb-12">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold">사이렌 오더 주문 팁</h2>
                </div>

                <ol className="space-y-3 list-decimal list-inside">
                  {drink.orderTips.map((tip, index) => (
                    <li key={index} className="text-muted-foreground leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* 관련 커스텀 음료 */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">비슷한 커스텀 음료</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedDrinks.map((drink) => (
                  <DrinkCard key={drink.id} {...drink} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}