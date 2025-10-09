"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, X, Plus, ArrowLeft, Home, Loader2 } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { drinkApi, type DrinkResponse } from "@/lib/api/drink-api"

const categories = [
  "에스프레소",
  "아메리카노",
  "카페 라떼",
  "카푸치노",
  "카페모카/화이트모카",
  "마키아토",
  "커피 프라푸치노",
  "크림 프라푸치노",
  "순수 티",
  "티 라떼"
]

const baseDrinks = {
  "에스프레소": [
    "에스프레소",
    "에스프레소 마키아또",
    "에스프레소 콘 파나"
  ],
  "아메리카노": [
    "카페 아메리카노",
    "블론드 카페 아메리카노"
  ],
  "카페 라떼": [
    "카페 라떼",
    "블론드 카페 라떼",
    "돌체 콜드 브루",
    "바닐라 빈 라떼"
  ],
  "카푸치노": [
    "카푸치노"
  ],
  "카페모카/화이트모카": [
    "카페 모카",
    "화이트 초콜릿 모카"
  ],
  "마키아토": [
    "카라멜 마키아또"
  ],
  "커피 프라푸치노": [
    "커피 프라푸치노",
    "에스프레소 프라푸치노",
    "자바 칩 프라푸치노",
    "카라멜 프라푸치노",
    "모카 프라푸치노"
  ],
  "크림 프라푸치노": [
    "바닐라 크림 프라푸치노",
    "제주 말차 크림 프라푸치노",
    "초콜릿 크림 칩 프라푸치노"
  ],
  "순수 티": [
    "자몽 허니 블랙 티",
    "유자 민트 티",
    "제주 유기농 녹차",
    "잉글리시 브렉퍼스트 티",
    "얼 그레이 티",
    "히비스커스 블렌드 티",
    "민트 블렌드 티",
    "캐모마일 블렌드 티"
  ],
  "티 라떼": [
    "그린 티 라떼",
    "차이 티 라떼",
    "스타벅스 클래식 밀크 티",
    "얼 그레이 바닐라 티 라떼"
  ]
}

const syrupTypes = ["바닐라", "카라멜", "헤이즐넛", "화이트 모카", "모카", "돌체", "클래식"]
const milkTypes = ["일반 우유", "저지방 우유", "무지방 우유", "두유", "아몬드 밀크", "오트 밀크", "코코넛 밀크"]
const iceLevels = ["많이", "보통", "적게", "없음"]
const drizzleOptions = ["카라멜 드리즐", "초콜릿 드리즐"]
const powderOptions = ["시나몬 파우더", "코코아 파우더", "말차 파우더"]
const toppingOptions = ["자바 칩", "카라멜 크런치", "펄"]
const temperatureOptions = ["HOT", "ICED"]
const sizeOptions = ["Tall", "Grande", "Venti"]

// 카테고리별 사용 가능한 옵션 정의 (new page와 동일)
const categoryOptions = {
  "에스프레소": {
    showShots: true,
    showSyrup: true,
    showMilk: false,
    showIce: true,
    showWhippedCream: false,
    showDrizzle: true,
    showPowder: true,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
  "아메리카노": {
    showShots: true,
    showSyrup: true,
    showMilk: false,
    showIce: true,
    showWhippedCream: false,
    showDrizzle: true,
    showPowder: false,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
  "카페 라떼": {
    showShots: true,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: true,
    showPowder: true,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
  "카푸치노": {
    showShots: true,
    showSyrup: true,
    showMilk: true,
    showIce: false,
    showWhippedCream: false,
    showDrizzle: true,
    showPowder: true,
    showToppings: false,
    showTemperature: false,
    showSize: true,
    showTeaBags: false,
  },
  "카페모카/화이트모카": {
    showShots: true,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: true,
    showPowder: true,
    showToppings: true,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
  "마키아토": {
    showShots: true,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: true,
    showPowder: false,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
  "커피 프라푸치노": {
    showShots: false,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: true,
    showPowder: true,
    showToppings: true,
    showTemperature: false,
    showSize: true,
    showTeaBags: false,
  },
  "크림 프라푸치노": {
    showShots: false,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: true,
    showPowder: true,
    showToppings: true,
    showTemperature: false,
    showSize: true,
    showTeaBags: false,
  },
  "순수 티": {
    showShots: false,
    showSyrup: true,
    showMilk: false,
    showIce: true,
    showWhippedCream: false,
    showDrizzle: false,
    showPowder: false,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: true,
  },
  "티 라떼": {
    showShots: false,
    showSyrup: true,
    showMilk: true,
    showIce: true,
    showWhippedCream: true,
    showDrizzle: false,
    showPowder: true,
    showToppings: false,
    showTemperature: true,
    showSize: true,
    showTeaBags: false,
  },
}

export default function EditDrinkPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [drink, setDrink] = useState<DrinkResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [category, setCategory] = useState<string>("")
  const [baseDrink, setBaseDrink] = useState<string>("")
  const [selectedToppings, setSelectedToppings] = useState<string[]>([])
  const [selectedDrizzles, setSelectedDrizzles] = useState<Array<{type: string, amount: string}>>([])
  const [selectedPowders, setSelectedPowders] = useState<Array<{type: string, amount: string}>>([])

  // 시럽 관련 상태
  const [syrups, setSyrups] = useState<Array<{type: string, pumps: number}>>([])
  const [currentSyrup, setCurrentSyrup] = useState<string>("")
  const [currentPumps, setCurrentPumps] = useState<number>(1)

  // 단일 선택 옵션들
  const [temperature, setTemperature] = useState<string>("")
  const [size, setSize] = useState<string>("")
  const [teaBags, setTeaBags] = useState<number>(1)
  const [whippedCream, setWhippedCream] = useState<string>("")

  // 음료 데이터 로드
  useEffect(() => {
    const loadDrink = async () => {
      if (!isAuthenticated) {
        alert("로그인이 필요한 서비스입니다.")
        router.push("/auth")
        return
      }

      try {
        setLoading(true)
        const response = await drinkApi.getDrinkById(parseInt(params.id))
        setDrink(response)
        setCategory(response.category)
        setBaseDrink(response.baseDrink)

        // 토핑 파싱: "드리즐: 카라멜 드리즐 | 파우더: 시나몬 파우더 | 토핑: 자바 칩 | 온도: HOT | 사이즈: Tall | 티백: 2개"
        if (response.toppings) {
          const parts = response.toppings.split('|').map(p => p.trim())

          parts.forEach(part => {
            if (part.startsWith('드리즐:')) {
              // "카라멜 드리즐(많이), 초콜릿 드리즐(적게)" 형식 파싱
              const drizzleRegex = /([^(]+)\(([^)]+)\)/g
              const parsedDrizzles: Array<{type: string, amount: string}> = []
              let match

              const drizzleStr = part.replace('드리즐:', '').trim()
              while ((match = drizzleRegex.exec(drizzleStr)) !== null) {
                parsedDrizzles.push({
                  type: match[1].trim(),
                  amount: match[2].trim()
                })
              }
              setSelectedDrizzles(parsedDrizzles)
            } else if (part.startsWith('파우더:')) {
              // "시나몬 파우더(많이), 코코아 파우더(적게)" 형식 파싱
              const powderRegex = /([^(]+)\(([^)]+)\)/g
              const parsedPowders: Array<{type: string, amount: string}> = []
              let match

              const powderStr = part.replace('파우더:', '').trim()
              while ((match = powderRegex.exec(powderStr)) !== null) {
                parsedPowders.push({
                  type: match[1].trim(),
                  amount: match[2].trim()
                })
              }
              setSelectedPowders(parsedPowders)
            } else if (part.startsWith('토핑:')) {
              const toppings = part.replace('토핑:', '').split(',').map(t => t.trim()).filter(Boolean)
              setSelectedToppings(toppings)
            } else if (part.startsWith('온도:')) {
              setTemperature(part.replace('온도:', '').trim())
            } else if (part.startsWith('사이즈:')) {
              setSize(part.replace('사이즈:', '').trim())
            } else if (part.startsWith('티백:')) {
              const match = part.match(/(\d+)/)
              if (match) setTeaBags(parseInt(match[1]))
            } else if (part.startsWith('휘핑크림:')) {
              setWhippedCream(part.replace('휘핑크림:', '').trim())
            }
          })
        }

        // 시럽 파싱: "바닐라(2), 카라멜(1)" -> [{type: "바닐라", pumps: 2}, {type: "카라멜", pumps: 1}]
        if (response.syrupType) {
          const syrupRegex = /([^(]+)\((\d+)\)/g
          const parsedSyrups: Array<{type: string, pumps: number}> = []
          let match

          while ((match = syrupRegex.exec(response.syrupType)) !== null) {
            parsedSyrups.push({
              type: match[1].trim(),
              pumps: parseInt(match[2])
            })
          }

          setSyrups(parsedSyrups)
        }
      } catch (error) {
        console.error("Failed to load drink:", error)
        alert("음료 정보를 불러오는데 실패했습니다.")
        router.push("/mypage")
      } finally {
        setLoading(false)
      }
    }

    loadDrink()
  }, [params.id, isAuthenticated, router])

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
    setBaseDrink("") // 카테고리 변경 시 베이스 음료 리셋
  }

  const toggleTopping = (topping: string) => {
    if (selectedToppings.includes(topping)) {
      setSelectedToppings(selectedToppings.filter((t) => t !== topping))
    } else {
      setSelectedToppings([...selectedToppings, topping])
    }
  }

  const toggleDrizzle = (drizzle: string, amount: string) => {
    const existingIndex = selectedDrizzles.findIndex((d) => d.type === drizzle)

    if (existingIndex !== -1) {
      // 이미 선택된 드리즐인 경우
      const existing = selectedDrizzles[existingIndex]
      if (existing.amount === amount) {
        // 같은 양을 다시 클릭하면 제거
        setSelectedDrizzles(selectedDrizzles.filter((d) => d.type !== drizzle))
      } else {
        // 다른 양을 클릭하면 업데이트
        const updated = [...selectedDrizzles]
        updated[existingIndex] = { type: drizzle, amount }
        setSelectedDrizzles(updated)
      }
    } else {
      // 새로 추가
      setSelectedDrizzles([...selectedDrizzles, { type: drizzle, amount }])
    }
  }

  const togglePowder = (powder: string, amount: string) => {
    const existingIndex = selectedPowders.findIndex((p) => p.type === powder)

    if (existingIndex !== -1) {
      // 이미 선택된 파우더인 경우
      const existing = selectedPowders[existingIndex]
      if (existing.amount === amount) {
        // 같은 양을 다시 클릭하면 제거
        setSelectedPowders(selectedPowders.filter((p) => p.type !== powder))
      } else {
        // 다른 양을 클릭하면 업데이트
        const updated = [...selectedPowders]
        updated[existingIndex] = { type: powder, amount }
        setSelectedPowders(updated)
      }
    } else {
      // 새로 추가
      setSelectedPowders([...selectedPowders, { type: powder, amount }])
    }
  }

  // 시럽 추가
  const addSyrup = () => {
    if (currentSyrup && currentPumps > 0) {
      const exists = syrups.find(s => s.type === currentSyrup)
      if (exists) {
        alert("이미 추가된 시럽입니다.")
        return
      }

      setSyrups([...syrups, { type: currentSyrup, pumps: currentPumps }])
      setCurrentSyrup("")
      setCurrentPumps(1)
    }
  }

  // 시럽 삭제
  const removeSyrup = (syrupType: string) => {
    setSyrups(syrups.filter(s => s.type !== syrupType))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!drink || !isAuthenticated) {
      alert("로그인이 필요한 서비스입니다.")
      router.push("/auth")
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData(e.target as HTMLFormElement)

      // 시럽 데이터 포맷: "바닐라(2), 카라멜(1)"
      const syrupString = syrups.length > 0
        ? syrups.map(s => `${s.type}(${s.pumps})`).join(", ")
        : null

      // 토핑/드리즐/파우더 및 기타 옵션을 합쳐서 저장
      const toppingParts = []
      if (selectedDrizzles.length > 0) {
        const drizzleStr = selectedDrizzles.map(d => `${d.type}(${d.amount})`).join(", ")
        toppingParts.push(`드리즐: ${drizzleStr}`)
      }
      if (selectedPowders.length > 0) {
        const powderStr = selectedPowders.map(p => `${p.type}(${p.amount})`).join(", ")
        toppingParts.push(`파우더: ${powderStr}`)
      }
      if (selectedToppings.length > 0) {
        toppingParts.push(`토핑: ${selectedToppings.join(", ")}`)
      }
      if (temperature) {
        toppingParts.push(`온도: ${temperature}`)
      }
      if (size) {
        toppingParts.push(`사이즈: ${size}`)
      }
      if (teaBags > 0) {
        toppingParts.push(`티백: ${teaBags}개`)
      }
      if (whippedCream) {
        toppingParts.push(`휘핑크림: ${whippedCream}`)
      }

      const drinkData = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        image: drink.image, // 기존 이미지 유지
        baseDrink: baseDrink,
        category: category,
        espressoShots: parseInt(formData.get("shots") as string) || 0,
        syrupType: syrupString,
        syrupPumps: 0, // 더 이상 사용하지 않음
        milkType: formData.get("milk") as string || null,
        iceLevel: formData.get("ice") as string || null,
        whippedCream: whippedCream ? true : false,
        toppings: toppingParts.join(" | "),
      }

      // Validation
      if (!drinkData.title || !drinkData.description || !drinkData.category || !drinkData.baseDrink) {
        alert("필수 항목을 모두 입력해주세요.")
        setIsSubmitting(false)
        return
      }

      await drinkApi.updateDrink(parseInt(params.id), drinkData)

      alert("음료가 성공적으로 수정되었습니다!")
      router.push(`/drinks/${params.id}`)
    } catch (error: any) {
      console.error("음료 수정 실패:", error)

      if (error.response?.status === 401) {
        alert("로그인이 만료되었습니다. 다시 로그인해주세요.")
        router.push("/auth")
      } else if (error.response?.status === 403) {
        alert("수정 권한이 없습니다.")
        router.push("/mypage")
      } else {
        alert(error.response?.data?.message || error.message || "음료 수정에 실패했습니다. 다시 시도해주세요.")
      }
    } finally {
      setIsSubmitting(false)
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
    return null
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-background py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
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
              <h1 className="text-4xl font-bold mb-2">커스텀 음료 수정</h1>
              <p className="text-muted-foreground">커스텀 레시피를 수정해보세요</p>
            </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 기본 정보 */}
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">음료 이름 *</Label>
                <Input id="title" name="title" defaultValue={drink.title} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">설명 *</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={drink.description}
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>음료 사진</Label>
                <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={drink.image || "/placeholder.svg"}
                    alt={drink.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  이미지는 수정할 수 없습니다. 음료를 새로 등록해주세요.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">카테고리 *</Label>
                  <Select value={category} onValueChange={handleCategoryChange} required>
                    <SelectTrigger>
                      <SelectValue placeholder="카테고리 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="baseDrink">베이스 메뉴 *</Label>
                  <Select value={baseDrink} onValueChange={setBaseDrink} disabled={!category} required>
                    <SelectTrigger>
                      <SelectValue placeholder="베이스 메뉴 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {category &&
                        baseDrinks[category as keyof typeof baseDrinks]?.map((drink) => (
                          <SelectItem key={drink} value={drink}>
                            {drink}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 커스텀 옵션 */}
          <Card>
            <CardHeader>
              <CardTitle>커스텀 옵션</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* 에스프레소 샷 - 카테고리별 조건부 표시 */}
              {category && categoryOptions[category as keyof typeof categoryOptions]?.showShots && (
                <div className="space-y-2">
                  <Label htmlFor="shots">에스프레소 샷</Label>
                  <Input id="shots" name="shots" type="number" min="0" max="10" defaultValue={drink.espressoShots || 0} />
                </div>
              )}

              {/* 시럽 추가 섹션 - 조건부 표시 */}
              {category && categoryOptions[category as keyof typeof categoryOptions]?.showSyrup && (
                <div className="space-y-3">
                  <Label>시럽 추가</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2 items-end">
                    <div className="space-y-2">
                      <Select value={currentSyrup} onValueChange={setCurrentSyrup}>
                        <SelectTrigger>
                          <SelectValue placeholder="시럽 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          {syrupTypes.map((syrup) => (
                            <SelectItem key={syrup} value={syrup}>
                              {syrup}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2">
                      <Input
                        type="number"
                        min="1"
                        max="10"
                        value={currentPumps}
                        onChange={(e) => setCurrentPumps(parseInt(e.target.value) || 1)}
                        placeholder="펌프"
                        className="w-20 sm:w-24"
                      />
                      <Button type="button" onClick={addSyrup} disabled={!currentSyrup} className="flex-1 sm:flex-none">
                        <Plus className="h-4 w-4 sm:mr-0 mr-2" />
                        <span className="sm:hidden">추가</span>
                      </Button>
                    </div>
                  </div>

                  {/* 추가된 시럽 목록 */}
                  {syrups.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {syrups.map((syrup) => (
                        <Badge key={syrup.type} variant="default" className="gap-2 pr-1">
                          <span>{syrup.type} ({syrup.pumps}펌프)</span>
                          <button
                            type="button"
                            onClick={() => removeSyrup(syrup.type)}
                            className="hover:bg-primary/20 rounded-full p-0.5"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                {/* 우유 종류 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showMilk && (
                  <div className="space-y-2">
                    <Label htmlFor="milk">우유 종류</Label>
                    <Select name="milk" defaultValue={drink.milkType || undefined}>
                      <SelectTrigger>
                        <SelectValue placeholder="우유 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        {milkTypes.map((milk) => (
                          <SelectItem key={milk} value={milk}>
                            {milk}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* 얼음 양 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showIce && (
                  <div className="space-y-2">
                    <Label htmlFor="ice">얼음 양</Label>
                    <Select name="ice" defaultValue={drink.iceLevel || undefined}>
                      <SelectTrigger>
                        <SelectValue placeholder="얼음 양 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        {iceLevels.map((level) => (
                          <SelectItem key={level} value={level}>
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* 휘핑크림 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showWhippedCream && (
                  <div className="space-y-2">
                    <Label htmlFor="whippedCream">휘핑크림</Label>
                    <div className="flex flex-wrap gap-2">
                      {["없음", "적게", "보통", "많이"].map((amount) => (
                        <Badge
                          key={amount}
                          variant={whippedCream === amount ? "default" : "outline"}
                          className="cursor-pointer touch-manipulation min-h-[36px] px-3 sm:px-4"
                          onClick={() => setWhippedCream(whippedCream === amount ? "" : amount)}
                        >
                          {amount}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* 온도 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showTemperature && (
                  <div className="space-y-2">
                    <Label htmlFor="temperature">온도</Label>
                    <Select value={temperature} onValueChange={setTemperature}>
                      <SelectTrigger>
                        <SelectValue placeholder="온도 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        {temperatureOptions.map((temp) => (
                          <SelectItem key={temp} value={temp}>
                            {temp}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* 사이즈 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showSize && (
                  <div className="space-y-2">
                    <Label htmlFor="size">사이즈</Label>
                    <Select value={size} onValueChange={setSize}>
                      <SelectTrigger>
                        <SelectValue placeholder="사이즈 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        {sizeOptions.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* 티백 수 - 조건부 표시 */}
                {category && categoryOptions[category as keyof typeof categoryOptions]?.showTeaBags && (
                  <div className="space-y-2">
                    <Label htmlFor="teaBags">티백 수</Label>
                    <Input
                      id="teaBags"
                      type="number"
                      min="1"
                      max="5"
                      value={teaBags}
                      onChange={(e) => setTeaBags(parseInt(e.target.value) || 1)}
                      placeholder="티백 개수"
                    />
                  </div>
                )}
              </div>

              {/* 드리즐 - 조건부 표시 */}
              {category && categoryOptions[category as keyof typeof categoryOptions]?.showDrizzle && (
                <div className="space-y-3">
                  <Label>드리즐</Label>
                  {drizzleOptions.map((drizzle) => (
                    <div key={drizzle} className="space-y-2">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground">{drizzle}</p>
                      <div className="flex flex-wrap gap-2">
                        {["적게", "보통", "많이"].map((amount) => {
                          const isSelected = selectedDrizzles.some(
                            (d) => d.type === drizzle && d.amount === amount
                          )
                          return (
                            <Badge
                              key={amount}
                              variant={isSelected ? "default" : "outline"}
                              className="cursor-pointer touch-manipulation min-h-[36px] px-3 sm:px-4"
                              onClick={() => toggleDrizzle(drizzle, amount)}
                            >
                              {amount}
                            </Badge>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 파우더 - 조건부 표시 */}
              {category && categoryOptions[category as keyof typeof categoryOptions]?.showPowder && (
                <div className="space-y-3">
                  <Label>파우더</Label>
                  {powderOptions.map((powder) => (
                    <div key={powder} className="space-y-2">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground">{powder}</p>
                      <div className="flex flex-wrap gap-2">
                        {["적게", "보통", "많이"].map((amount) => {
                          const isSelected = selectedPowders.some(
                            (p) => p.type === powder && p.amount === amount
                          )
                          return (
                            <Badge
                              key={amount}
                              variant={isSelected ? "default" : "outline"}
                              className="cursor-pointer touch-manipulation min-h-[36px] px-3 sm:px-4"
                              onClick={() => togglePowder(powder, amount)}
                            >
                              {amount}
                            </Badge>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 토핑 - 조건부 표시 */}
              {category && categoryOptions[category as keyof typeof categoryOptions]?.showToppings && (
                <div className="space-y-2">
                  <Label>토핑</Label>
                  <div className="flex flex-wrap gap-2">
                    {toppingOptions.map((topping) => (
                      <Badge
                        key={topping}
                        variant={selectedToppings.includes(topping) ? "default" : "outline"}
                        className="cursor-pointer touch-manipulation min-h-[36px] px-3 sm:px-4"
                        onClick={() => toggleTopping(topping)}
                      >
                        {topping}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={() => router.back()} disabled={isSubmitting}>
              취소
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? "수정 중..." : "수정하기"}
            </Button>
          </div>
        </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
