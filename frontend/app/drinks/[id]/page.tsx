"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Heart, Coffee, Info, User, Calendar, ArrowLeft, Home, Loader2 } from "lucide-react"
import { DrinkCard } from "@/components/drink-card"
import { drinkApi } from "@/lib/api/drink-api"
import { likeApi } from "@/lib/api/like-api"
import { useAuth } from "@/lib/auth-context"

export default function DrinkDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [drink, setDrink] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(0)

  useEffect(() => {
    const loadDrink = async () => {
      try {
        setLoading(true)
        const response = await drinkApi.getDrinkById(params.id)
        setDrink(response)
        setIsLiked(response.isLiked || false)
        setLikesCount(response.likesCount || 0)
      } catch (error) {
        console.error("Failed to load drink:", error)
        notFound()
      } finally {
        setLoading(false)
      }
    }

    loadDrink()
  }, [params.id])

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert("로그인이 필요한 서비스입니다.")
      router.push("/auth")
      return
    }

    try {
      if (isLiked) {
        await likeApi.unlikeDrink(params.id)
        setIsLiked(false)
        setLikesCount(prev => prev - 1)
      } else {
        await likeApi.likeDrink(params.id)
        setIsLiked(true)
        setLikesCount(prev => prev + 1)
      }
    } catch (error) {
      console.error("Failed to toggle like:", error)
      alert("좋아요 처리 중 오류가 발생했습니다.")
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    )
  }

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
                  </div>

                  <h1 className="text-4xl font-bold tracking-tight">{drink.title}</h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">{drink.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{drink.authorName || "익명"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(drink.createdAt).toLocaleDateString('ko-KR')}</span>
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
                <Button
                  size="lg"
                  className="w-full gap-2"
                  variant={isLiked ? "default" : "outline"}
                  onClick={handleLike}
                >
                  <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
                  <span>{isLiked ? "좋아요 취소" : "좋아요"}</span>
                  <span className="ml-1">({likesCount})</span>
                </Button>
              </div>
            </div>

            {/* 커스텀 옵션 */}
            <Card className="mb-8">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold">커스텀 옵션</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* 에스프레소 샷 */}
                  {drink.espressoShots > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">에스프레소 샷</p>
                      <p className="text-lg">{drink.espressoShots}샷</p>
                    </div>
                  )}

                  {/* 시럽 */}
                  {drink.syrupType && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">시럽</p>
                      <div className="flex flex-wrap gap-2">
                        {(() => {
                          const syrupRegex = /([^(]+)\((\d+)\)/g
                          const syrups = []
                          let match

                          while ((match = syrupRegex.exec(drink.syrupType)) !== null) {
                            syrups.push({
                              type: match[1].trim(),
                              pumps: match[2]
                            })
                          }

                          return syrups.map((syrup, index) => (
                            <Badge key={index} variant="secondary">
                              {syrup.type} ({syrup.pumps}펌프)
                            </Badge>
                          ))
                        })()}
                      </div>
                    </div>
                  )}

                  {/* 우유 */}
                  {drink.milkType && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">우유</p>
                      <p className="text-lg">{drink.milkType}</p>
                    </div>
                  )}

                  {/* 얼음 */}
                  {drink.iceLevel && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">얼음</p>
                      <p className="text-lg">{drink.iceLevel}</p>
                    </div>
                  )}

                  {/* 토핑 및 기타 옵션 파싱 */}
                  {drink.toppings && drink.toppings.trim() && (() => {
                    const parts = drink.toppings.split('|').map((p: string) => p.trim())
                    const options: {
                      drizzles?: string[]
                      powders?: string[]
                      toppings?: string[]
                      temperature?: string
                      size?: string
                      teaBags?: string
                      whippedCream?: string
                    } = {}

                    parts.forEach((part: string) => {
                      if (part.startsWith('드리즐:')) {
                        // "카라멜 드리즐(많이), 초콜릿 드리즐(적게)" 형식 파싱
                        const drizzleRegex = /([^(]+)\(([^)]+)\)/g
                        const parsedDrizzles: string[] = []
                        let match

                        const drizzleStr = part.replace('드리즐:', '').trim()
                        while ((match = drizzleRegex.exec(drizzleStr)) !== null) {
                          parsedDrizzles.push(`${match[1].trim()} (${match[2].trim()})`)
                        }
                        options.drizzles = parsedDrizzles
                      } else if (part.startsWith('파우더:')) {
                        // "시나몬 파우더(많이), 코코아 파우더(적게)" 형식 파싱
                        const powderRegex = /([^(]+)\(([^)]+)\)/g
                        const parsedPowders: string[] = []
                        let match

                        const powderStr = part.replace('파우더:', '').trim()
                        while ((match = powderRegex.exec(powderStr)) !== null) {
                          parsedPowders.push(`${match[1].trim()} (${match[2].trim()})`)
                        }
                        options.powders = parsedPowders
                      } else if (part.startsWith('토핑:')) {
                        options.toppings = part.replace('토핑:', '').split(',').map(t => t.trim()).filter(Boolean)
                      } else if (part.startsWith('온도:')) {
                        options.temperature = part.replace('온도:', '').trim()
                      } else if (part.startsWith('사이즈:')) {
                        options.size = part.replace('사이즈:', '').trim()
                      } else if (part.startsWith('티백:')) {
                        options.teaBags = part.replace('티백:', '').trim()
                      } else if (part.startsWith('휘핑크림:')) {
                        options.whippedCream = part.replace('휘핑크림:', '').trim()
                      }
                    })

                    return (
                      <>
                        {options.drizzles && options.drizzles.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">드리즐</p>
                            <div className="flex flex-wrap gap-2">
                              {options.drizzles.map((drizzle, index) => (
                                <Badge key={index} variant="secondary">
                                  {drizzle}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {options.powders && options.powders.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">파우더</p>
                            <div className="flex flex-wrap gap-2">
                              {options.powders.map((powder, index) => (
                                <Badge key={index} variant="secondary">
                                  {powder}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {options.toppings && options.toppings.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">토핑</p>
                            <div className="flex flex-wrap gap-2">
                              {options.toppings.map((topping, index) => (
                                <Badge key={index} variant="secondary">
                                  {topping}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {options.temperature && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">온도</p>
                            <p className="text-lg">{options.temperature}</p>
                          </div>
                        )}

                        {options.size && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">사이즈</p>
                            <p className="text-lg">{options.size}</p>
                          </div>
                        )}

                        {options.teaBags && (drink.category === '티' || drink.baseDrink?.toLowerCase().includes('tea') || drink.baseDrink?.includes('티')) && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">티백</p>
                            <p className="text-lg">{options.teaBags}</p>
                          </div>
                        )}

                        {options.whippedCream && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">휘핑크림</p>
                            <p className="text-lg">{options.whippedCream}</p>
                          </div>
                        )}
                      </>
                    )
                  })()}
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}