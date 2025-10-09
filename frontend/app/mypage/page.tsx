"use client"
import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/lib/auth-context"
import { Edit, Heart, Coffee, Loader2, Trash2 } from "lucide-react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { drinkApi, type DrinkResponse } from "@/lib/api/drink-api"
import { likeApi } from "@/lib/api/like-api"

export default function MyPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const searchParams = useSearchParams()
  const defaultTab = searchParams.get("tab") || "my-drinks"

  const [myDrinks, setMyDrinks] = useState<DrinkResponse[]>([])
  const [likedDrinks, setLikedDrinks] = useState<DrinkResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingLiked, setLoadingLiked] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [drinkToDelete, setDrinkToDelete] = useState<DrinkResponse | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // 인증 체크
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth")
    }
  }, [isAuthenticated, router])

  // 내 음료 목록 로드
  useEffect(() => {
    const loadMyDrinks = async () => {
      if (!isAuthenticated) return

      try {
        setLoading(true)
        const drinks = await drinkApi.getMyDrinks()
        setMyDrinks(drinks)
      } catch (error) {
        console.error("Failed to load my drinks:", error)
      } finally {
        setLoading(false)
      }
    }

    loadMyDrinks()
  }, [isAuthenticated])

  // 좋아요한 음료 목록 로드
  useEffect(() => {
    const loadLikedDrinks = async () => {
      if (!isAuthenticated) return

      try {
        setLoadingLiked(true)
        const drinks = await likeApi.getLikedDrinks()
        setLikedDrinks(drinks)
      } catch (error) {
        console.error("Failed to load liked drinks:", error)
      } finally {
        setLoadingLiked(false)
      }
    }

    loadLikedDrinks()
  }, [isAuthenticated])

  // 삭제 다이얼로그 열기
  const handleDeleteClick = (drink: DrinkResponse) => {
    setDrinkToDelete(drink)
    setDeleteDialogOpen(true)
  }

  // 음료 삭제 실행
  const handleDeleteConfirm = async () => {
    if (!drinkToDelete) return

    setIsDeleting(true)

    try {
      await drinkApi.deleteDrink(drinkToDelete.id)

      // 목록에서 삭제된 음료 제거
      setMyDrinks(prevDrinks => prevDrinks.filter(drink => drink.id !== drinkToDelete.id))

      alert("음료가 삭제되었습니다.")
      setDeleteDialogOpen(false)
      setDrinkToDelete(null)
    } catch (error: any) {
      console.error("Failed to delete drink:", error)

      if (error.response?.status === 401) {
        alert("로그인이 만료되었습니다. 다시 로그인해주세요.")
        router.push("/auth")
      } else if (error.response?.status === 403) {
        alert("삭제 권한이 없습니다.")
      } else {
        alert(error.response?.data?.message || error.message || "음료 삭제에 실패했습니다.")
      }
    } finally {
      setIsDeleting(false)
    }
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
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
            <div className="flex flex-col items-center gap-6 sm:items-start">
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
                    <p className="text-2xl font-bold">{myDrinks.reduce((sum, drink) => sum + (drink.likesCount || 0), 0)}</p>
                    <p className="text-sm text-muted-foreground">받은 좋아요</p>
                  </div>
                </div>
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
                {loading ? (
                  <div className="flex justify-center items-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : myDrinks.length > 0 ? (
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
                            <Button
                              size="icon"
                              variant="destructive"
                              className="h-8 w-8 shadow-lg"
                              onClick={() => handleDeleteClick(drink)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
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
                {loadingLiked ? (
                  <div className="flex justify-center items-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : likedDrinks.length > 0 ? (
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

      {/* 삭제 확인 다이얼로그 */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>음료를 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              {drinkToDelete?.title}을(를) 삭제합니다. 이 작업은 되돌릴 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} disabled={isDeleting}>
              {isDeleting ? "삭제 중..." : "삭제"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
