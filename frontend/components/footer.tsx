import Link from "next/link"
import { Coffee } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Coffee className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold">Starbucks Custom</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              나만의 스타벅스 커스텀 레시피를 공유하고 발견하는 공간
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">커스텀 음료</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/drinks" className="hover:text-foreground transition-colors">
                  전체 커스텀
                </Link>
              </li>
              <li>
                <Link href="/recent" className="hover:text-foreground transition-colors">
                  최신 커스텀
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">커뮤니티</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  소개
                </Link>
              </li>
              <li>
                <Link href="/guidelines" className="hover:text-foreground transition-colors">
                  가이드라인
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">지원</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/help" className="hover:text-foreground transition-colors">
                  도움말
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  문의하기
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Starbucks Custom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
