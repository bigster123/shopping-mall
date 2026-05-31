import Link from 'next/link'
import { ArrowRight, Truck, Shield, RotateCcw, Headphones } from 'lucide-react'

import { HeroCarousel } from '@/components/mall/hero-carousel'
import { MallFooter } from '@/components/mall/mall-footer'
import { MallHeader } from '@/components/mall/mall-header'
import { ProductCard } from '@/components/mall/product-card'
import { Button } from '@/components/ui/button'
import { bestProducts, categories, featuredProducts } from '@/lib/products'

const perks = [
  { icon: Truck, label: '5만원 이상 무료배송' },
  { icon: RotateCcw, label: '7일 무료 반품' },
  { icon: Shield, label: '안전 결제' },
  { icon: Headphones, label: '24시간 고객센터' },
]

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <MallHeader />

      <main>
        <section className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
          <HeroCarousel />
        </section>

        <section className="border-y bg-muted/30">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4 md:px-6">
            {perks.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center justify-center gap-2 text-sm font-medium"
              >
                <Icon className="text-primary size-5 shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">카테고리</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                원하는 상품군을 빠르게 찾아보세요
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="bg-card hover:bg-accent flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border text-center text-sm font-medium transition-colors"
              >
                <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-full text-lg font-bold">
                  {cat.label.charAt(0)}
                </span>
                {cat.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 md:px-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">오늘의 추천</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                지금 가장 인기 있는 상품
              </p>
            </div>
            <Button variant="ghost" className="gap-1" asChild>
              <Link href="#">
                전체보기
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-primary text-primary-foreground flex flex-col justify-center gap-3 rounded-2xl p-8 md:p-10">
              <p className="text-sm font-medium opacity-80">MEMBERS ONLY</p>
              <h3 className="text-2xl font-bold md:text-3xl">회원 전용 추가 15% 쿠폰</h3>
              <p className="text-sm opacity-90">로그인 후 마이페이지에서 다운로드</p>
              <Button variant="secondary" className="mt-2 w-fit" asChild>
                <Link href="#">쿠폰 받기</Link>
              </Button>
            </div>
            <div className="from-secondary to-muted flex flex-col justify-center gap-3 rounded-2xl bg-gradient-to-br p-8 md:p-10">
              <p className="text-muted-foreground text-sm font-medium">WEEKEND DEAL</p>
              <h3 className="text-2xl font-bold md:text-3xl">주말 한정 타임세일</h3>
              <p className="text-muted-foreground text-sm">금요일 18시 ~ 일요일 23시 59분</p>
              <Button className="mt-2 w-fit" asChild>
                <Link href="#">특가 상품 보기</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-muted/20 mx-auto max-w-7xl px-4 py-10 md:px-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">베스트 상품</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                리뷰와 판매량 기준 TOP picks
              </p>
            </div>
            <Button variant="ghost" className="gap-1" asChild>
              <Link href="#">
                전체보기
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <MallFooter />
    </div>
  )
}
