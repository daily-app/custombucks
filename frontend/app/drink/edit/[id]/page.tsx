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
import { Upload, X, Plus, ArrowLeft, Home } from "lucide-react"

const categories = ["에스프레소", "라떼", "프라푸치노", "콜드 브루", "리프레셔", "티"]

const baseDrinks = {
  에스프레소: ["아메리카노", "에스프레소", "에스프레소 마키아또"],
  라떼: ["카페 라떼", "카라멜 마키아또", "바닐라 라떼", "카페 모카"],
  프라푸치노: ["자바 칩 프라푸치노", "카라멜 프라푸치노", "모카 프라푸치노", "화이트 초콜릿 모카 프라푸치노"],
  "콜드 브루": ["콜드 브루", "바닐라 크림 콜드 브루", "돌체 콜드 브루"],
  리프레셔: ["핑크 드링크", "망고 드래곤 프루트", "스트로베리 아사이"],
  티: ["얼 그레이 티", "민트 블렌드 티", "유자 민트 티"],
}

const syrupTypes = ["바닐라", "카라멜", "헤이즐넛", "화이트 모카", "모카", "돌체", "토피넛"]
const milkTypes = ["일반 우유", "저지방 우유", "무지방 우유", "두유", "아몬드 밀크", "오트 밀크", "코코넛 밀크"]
const iceLevels = ["많이", "보통", "적게", "없음"]
const toppingOptions = ["카라멜 드리즐", "초콜릿 드리즐", "자바 칩", "시나몬 파우더", "코코아 파우더", "카라멜 크런치"]

export default function EditDrinkPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [imagePreview, setImagePreview] = useState<string>("/caramel-cloud-macchiato.jpg")
  const [category, setCategory] = useState<string>("라떼")
  const [tags, setTags] = useState<string[]>(["달콤한", "부드러운"])
  const [tagInput, setTagInput] = useState("")
  const [selectedToppings, setSelectedToppings] = useState<string[]>(["카라멜 드리즐", "시나몬 파우더"])

  // Mock data - 실제로는 API에서 가져옴
  useEffect(() => {
    // TODO: API 호출로 음료 데이터 가져오기
    console.log("음료 ID:", params.id)
  }, [params.id])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const toggleTopping = (topping: string) => {
    if (selectedToppings.includes(topping)) {
      setSelectedToppings(selectedToppings.filter((t) => t !== topping))
    } else {
      setSelectedToppings([...selectedToppings, topping])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: API 호출로 음료 수정
    console.log("커스텀 음료 수정")
    router.push(`/drinks/${params.id}`)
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
                <Input id="title" defaultValue="카라멜 클라우드 마키아또" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">설명 *</Label>
                <Textarea
                  id="description"
                  defaultValue="부드러운 폼과 달콤한 카라멜이 어우러진 커스텀 음료"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">음료 사진</Label>
                <div className="flex items-center gap-4">
                  <Input id="image" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <Label
                    htmlFor="image"
                    className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                  >
                    {imagePreview ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={imagePreview || "/placeholder.svg"}
                          alt="Preview"
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Upload className="h-8 w-8" />
                        <span className="text-sm">사진 업로드</span>
                      </div>
                    )}
                  </Label>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">카테고리 *</Label>
                  <Select value={category} onValueChange={setCategory} required>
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
                  <Select defaultValue="카라멜 마키아또" required>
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
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="shots">에스프레소 샷</Label>
                  <Input id="shots" type="number" min="0" max="10" defaultValue="3" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="syrupType">시럽 종류</Label>
                  <Select defaultValue="바닐라">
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

                <div className="space-y-2">
                  <Label htmlFor="syrupPumps">시럽 펌프 수</Label>
                  <Input id="syrupPumps" type="number" min="0" max="10" defaultValue="2" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="milk">우유 종류</Label>
                  <Select defaultValue="오트 밀크">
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

                <div className="space-y-2">
                  <Label htmlFor="ice">얼음 양</Label>
                  <Select defaultValue="적게">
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

                <div className="space-y-2">
                  <Label htmlFor="whippedCream">휘핑크림</Label>
                  <Select defaultValue="yes">
                    <SelectTrigger>
                      <SelectValue placeholder="휘핑크림 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">추가</SelectItem>
                      <SelectItem value="no">없음</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>토핑</Label>
                <div className="flex flex-wrap gap-2">
                  {toppingOptions.map((topping) => (
                    <Badge
                      key={topping}
                      variant={selectedToppings.includes(topping) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleTopping(topping)}
                    >
                      {topping}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={() => router.back()}>
              취소
            </Button>
            <Button type="submit" className="flex-1">
              수정하기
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
