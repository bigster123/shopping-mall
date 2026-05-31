'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { heroSlides } from '@/lib/products'

export function HeroCarousel() {
  return (
    <Carousel className="w-full" opts={{ loop: true }}>
      <CarouselContent>
        {heroSlides.map((slide) => (
          <CarouselItem key={slide.title}>
            <div className="relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[21/9] min-h-[220px] md:min-h-[320px]">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  className="object-cover"
                  priority
                  sizes="100vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${slide.accent}`}
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 px-8 md:px-16">
                  <p className="text-sm font-medium tracking-widest text-white/80 uppercase">
                    Special Offer
                  </p>
                  <h2 className="max-w-lg text-3xl font-bold text-white md:text-5xl">
                    {slide.title}
                  </h2>
                  <p className="max-w-md text-base text-white/90 md:text-lg">
                    {slide.subtitle}
                  </p>
                  <div>
                    <Button
                      asChild
                      size="lg"
                      variant="secondary"
                      className="gap-2"
                    >
                      <Link href="#">
                        {slide.cta}
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4 border-0 bg-white/90 shadow-md" />
      <CarouselNext className="right-4 border-0 bg-white/90 shadow-md" />
    </Carousel>
  )
}
