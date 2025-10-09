"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search, User, PlusCircle, LogOut, Coffee } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function Header() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold">Starbucks Custom</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {/* <Link
              href="/drinks"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
            >
              음료 둘러보기
            </Link> */}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/search">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
              <span className="sr-only">검색</span>
            </Button>
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/drink/new">
                <Button variant="default" size="sm" className="gap-2">
                  <PlusCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">커스텀 등록</span>
                </Button>
              </Link>

              <Link href="/mypage">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">마이페이지</span>
                </Button>
              </Link>

              <Button variant="ghost" size="sm" className="gap-2" onClick={logout}>
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">로그아웃</span>
              </Button>
            </>
          ) : (
            <Link href="/auth">
              <Button variant="default" size="sm">
                로그인
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
