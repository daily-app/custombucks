"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { Edit, Heart, Coffee } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

const myDrinks = [
  {
    id: "1",
    title: "카라멜 클라우드 마키아또",
    description: "부드러운 폼과 달콤한 카라멜이 어우러진 커스텀 음료",
    image: "/caramel-cloud-macchiato.jpg",
    author: "커피러버",
    basedrink: "카라멜 마키아또",
    category: "라떼",
    likes: 234,
    isLiked: false,
  },
  {
    id: "2",
    title: "자바 칩 프라푸치노 변형",
    description: "에스프레소 샷 추가로 더 진한 맛",
    image: "/java-chip-frappuccino.jpg",
    author: "커피러버",
    basedrink: "자바 칩 프라푸치노",
    category: "프라푸치노",
    likes: 312,
    isLiked: false,
  },
]

const likedDrinks = [
  {
    id: "3",
    title: "돌체 콜드 브루",
    description: "달콤한 돌체 시럽과 부드러운 콜드 브루의 만남",
    image: "/vanilla-sweet-cream-cold-brew.jpg",
    author: "콜드브루킹",
    basedrink: "콜드 브루",
    category: "콜드 브루",
    likes: 189,
    isLiked: true,
  },
  {
    id: "4",
    title: "아이스 아메리카노 변형",
    description: "바닐라 시럽 추가로 부드러운 맛",
    image: "/iced-americano.jpg",
    author: "아메리카노마스터",
    basedrink: "아이스 아메리카노",
    category: "에스프레소",
    likes: 389,
    isLiked: true,
  },
  {
    id: "5",
    title: "민트 초코 프라푸치노",
    description: "시원한 민트와 진한 초콜릿의 환상적인 조합",
    image: "/java-chip-frappuccino.jpg",
    author: "민초단",
    basedrink: "자바 칩 프라푸치노",
    category: "프라푸치노",
    likes: 445,
    isLiked: true,
  },
]

export default function MyPage() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const defaultTab = searchParams.get("tab") || "my-drinks"

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center space-y-4">
            <p className="text-lg text-muted-foreground">로그인이 필요합니다</p>
            <Link href="/auth">
              <Button>로그인하기</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Profile Header */}
        <section className="border-b border-border/40 bg-muted/30 py-12">
          <div className="container">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-start">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{myDrinks.length}</p>
                    <p className="text-sm text-muted-foreground">커스텀</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{likedDrinks.length}</p>
                    <p className="text-sm text-muted-foreground">좋아요</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{myDrinks.reduce((sum, drink) => sum + drink.likes, 0)}</p>
                    <p className="text-sm text-muted-foreground">받은 좋아요</p>
                  </div>
                </div>

                <Link href="/settings">
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Edit className="h-4 w-4" />
                    프로필 수정
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-12">
          <div className="container">
            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="my-drinks" className="gap-2">
                  <Coffee className="h-4 w-4" />내 커스텀
                </TabsTrigger>
                <TabsTrigger value="liked" className="gap-2">
                  <Heart className="h-4 w-4" />
                  좋아요한 커스텀
                </TabsTrigger>
              </TabsList>

              <TabsContent value="my-drinks" className="mt-8">
                {myDrinks.length > 0 ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{myDrinks.length}개의 커스텀</p>
                      <Link href="/drink/new">
                        <Button variant="outline" size="sm">
                          새 커스텀 등록
                        </Button>
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {myDrinks.map((drink) => (
                        <div key={drink.id} className="relative">
                          <DrinkCard {...drink} />
                          <div className="absolute right-2 top-2 flex gap-2">
                            <Link href={`/drink/edit/${drink.id}`}>
                              <Button size="icon" variant="secondary" className="h-8 w-8 shadow-lg">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-20">
                      <Coffee className="mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="mb-2 text-lg font-semibold">아직 등록한 커스텀이 없습니다</p>
                      <p className="mb-6 text-sm text-muted-foreground">첫 번째 커스텀을 공유해보세요</p>
                      <Link href="/drink/new">
                        <Button>커스텀 등록하기</Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="liked" className="mt-8">
                {likedDrinks.length > 0 ? (
                  <div className="space-y-6">
                    <p className="text-sm text-muted-foreground">{likedDrinks.length}개의 커스텀</p>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {likedDrinks.map((drink) => (
                        <DrinkCard key={drink.id} {...drink} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-20">
                      <Heart className="mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="mb-2 text-lg font-semibold">좋아요한 커스텀이 없습니다</p>
                      <p className="mb-6 text-sm text-muted-foreground">마음에 드는 커스텀에 좋아요를 눌러보세요</p>
                      <Link href="/drinks">
                        <Button>커스텀 둘러보기</Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
