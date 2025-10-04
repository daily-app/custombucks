"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth-context"
import { Camera, Save } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SettingsPage() {
  const { user, updateUser } = useAuth()
  const router = useRouter()
  const [avatarPreview, setAvatarPreview] = useState<string>(user?.avatar || "")
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  })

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

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateUser({
      name: formData.name,
      email: formData.email,
      avatar: avatarPreview,
    })
    router.push("/mypage")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-2xl">
          <div className="mb-8 space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">설정</h1>
            <p className="text-muted-foreground">프로필 정보를 수정하세요</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Picture */}
            <Card>
              <CardHeader>
                <CardTitle>프로필 사진</CardTitle>
                <CardDescription>프로필에 표시될 사진을 변경하세요</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={avatarPreview || "/placeholder.svg"} alt={formData.name} />
                    <AvatarFallback className="text-2xl">{formData.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <label htmlFor="avatar-upload">
                      <Button type="button" variant="outline" className="gap-2 cursor-pointer bg-transparent" asChild>
                        <span>
                          <Camera className="h-4 w-4" />
                          사진 변경
                        </span>
                      </Button>
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                      />
                    </label>
                    <p className="mt-2 text-sm text-muted-foreground">JPG, PNG 또는 GIF (최대 5MB)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle>개인 정보</CardTitle>
                <CardDescription>기본 프로필 정보를 수정하세요</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">이름</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Password Change */}
            <Card>
              <CardHeader>
                <CardTitle>비밀번호 변경</CardTitle>
                <CardDescription>계정 보안을 위해 정기적으로 비밀번호를 변경하세요</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">현재 비밀번호</Label>
                  <Input id="current-password" type="password" placeholder="••••••••" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password">새 비밀번호</Label>
                  <Input id="new-password" type="password" placeholder="••••••••" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">새 비밀번호 확인</Label>
                  <Input id="confirm-password" type="password" placeholder="••••••••" />
                </div>

                <Button type="button" variant="outline">
                  비밀번호 변경
                </Button>
              </CardContent>
            </Card>

            {/* Submit Buttons */}
            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                취소
              </Button>
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" />
                변경사항 저장
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
