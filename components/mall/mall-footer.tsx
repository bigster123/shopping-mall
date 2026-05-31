import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

import { Separator } from '@/components/ui/separator'

const footerLinks = {
  쇼핑: ['신상품', '베스트', '세일', '브랜드'],
  고객지원: ['공지사항', 'FAQ', '1:1 문의', '배송조회'],
  회사: ['회사소개', '이용약관', '개인정보처리방침'],
}

export function MallFooter() {
  return (
    <footer className="bg-muted/40 mt-16 border-t">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="size-6" />
              <span className="text-lg font-bold">MALL</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              트렌디한 쇼핑 경험을 위한 온라인 몰 레이아웃 데모입니다.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-3 text-sm font-semibold">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-muted-foreground text-center text-xs">
          © 2026 MALL. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
