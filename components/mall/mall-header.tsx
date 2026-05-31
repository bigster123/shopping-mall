import Link from 'next/link'
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { categories } from '@/lib/products'

export function MallHeader() {
  return (
    <header className="bg-background sticky top-0 z-50 border-b">
      <div className="bg-primary text-primary-foreground hidden py-2 text-center text-xs md:block">
        회원 가입 시 첫 구매 10% 쿠폰 · 무료배송 5만원 이상
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 md:px-6">
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="메뉴">
          <Menu className="size-5" />
        </Button>
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <ShoppingBag className="size-7" />
          <span className="text-xl font-bold tracking-tight">MALL</span>
        </Link>
        <div className="relative mx-auto hidden max-w-xl flex-1 md:flex">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="상품, 브랜드, 카테고리 검색"
            className="bg-muted/50 h-10 rounded-full pl-10"
          />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="찜">
            <Heart className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="마이페이지">
            <User className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative" aria-label="장바구니">
            <ShoppingCart className="size-5" />
            <Badge className="absolute -top-1 -right-1 size-5 rounded-full p-0 text-[10px]">
              3
            </Badge>
          </Button>
        </div>
      </div>
      <nav className="border-t">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 md:justify-center md:px-6">
          {categories.map((cat) => (
            <li key={cat.label}>
              <Link
                href={cat.href}
                className="text-muted-foreground hover:text-foreground block rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-accent"
              >
                {cat.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
