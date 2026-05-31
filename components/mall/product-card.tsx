import Image from 'next/image'
import { Heart, ShoppingCart, Star } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'
import type { Product } from '@/lib/products'
import { formatPrice } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="group overflow-hidden py-0 transition-shadow hover:shadow-md">
      <CardHeader className="relative p-0">
        <div className="bg-muted relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.badge && (
            <Badge className="absolute top-3 left-3">{product.badge}</Badge>
          )}
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-3 right-3 size-8 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
            aria-label="찜하기"
          >
            <Heart className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 px-4 pt-4">
        <h3 className="line-clamp-2 text-sm leading-snug font-medium">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 text-xs text-amber-600">
          <Star className="size-3.5 fill-current" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="flex flex-wrap items-baseline gap-2">
          {product.originalPrice && (
            <span className="text-muted-foreground text-xs line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-base font-semibold">
            {formatPrice(product.price)}
          </span>
        </div>
      </CardContent>
      <CardFooter className="px-4 pb-4">
        <Button className="w-full gap-2" size="sm">
          <ShoppingCart className="size-4" />
          장바구니
        </Button>
      </CardFooter>
    </Card>
  )
}
