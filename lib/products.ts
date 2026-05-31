export type Product = {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  badge?: string
  rating: number
  reviews: number
}

export const categories = [
  { label: '신상품', href: '#' },
  { label: '베스트', href: '#' },
  { label: '세일', href: '#' },
  { label: '패션', href: '#' },
  { label: '뷰티', href: '#' },
  { label: '가전', href: '#' },
  { label: '라이프', href: '#' },
]

export const heroSlides = [
  {
    title: '봄 시즌 오프',
    subtitle: '인기 브랜드 최대 50% 할인',
    cta: '지금 쇼핑하기',
    image: '/placeholder.jpg',
    accent: 'from-rose-500/90 to-orange-400/90',
  },
  {
    title: '프리미엄 뷰티',
    subtitle: '스킨케어 베스트 모음',
    cta: '컬렉션 보기',
    image: '/placeholder.svg',
    accent: 'from-violet-600/90 to-fuchsia-500/90',
  },
  {
    title: '데일리 에센셜',
    subtitle: '생활용품 2+1 특가',
    cta: '특가 보러가기',
    image: '/placeholder-logo.png',
    accent: 'from-sky-600/90 to-cyan-500/90',
  },
]

export const featuredProducts: Product[] = [
  {
    id: '1',
    name: '오버핏 코튼 셔츠',
    price: 39900,
    originalPrice: 59000,
    image: '/placeholder.jpg',
    badge: '32% OFF',
    rating: 4.8,
    reviews: 128,
  },
  {
    id: '2',
    name: '무선 노이즈캔슬 이어폰',
    price: 129000,
    image: '/placeholder.svg',
    badge: 'BEST',
    rating: 4.9,
    reviews: 342,
  },
  {
    id: '3',
    name: '데일리 레더 토트백',
    price: 89000,
    originalPrice: 119000,
    image: '/placeholder-logo.png',
    badge: 'NEW',
    rating: 4.7,
    reviews: 56,
  },
  {
    id: '4',
    name: '수분 진정 앰플 세럼',
    price: 28000,
    image: '/placeholder-user.jpg',
    rating: 4.6,
    reviews: 89,
  },
]

export const bestProducts: Product[] = [
  {
    id: '5',
    name: '경량 패딩 점퍼',
    price: 79900,
    originalPrice: 99000,
    image: '/placeholder.jpg',
    badge: 'HOT',
    rating: 4.8,
    reviews: 210,
  },
  {
    id: '6',
    name: '스마트 워치 프로',
    price: 249000,
    image: '/placeholder.svg',
    rating: 4.9,
    reviews: 415,
  },
  {
    id: '7',
    name: '아로마 디퓨저 세트',
    price: 45000,
    image: '/placeholder-logo.png',
    rating: 4.5,
    reviews: 73,
  },
  {
    id: '8',
    name: '캐시미어 니트',
    price: 69000,
    originalPrice: 89000,
    image: '/placeholder-user.jpg',
    badge: 'SALE',
    rating: 4.7,
    reviews: 164,
  },
]

export function formatPrice(price: number) {
  return new Intl.NumberFormat('ko-KR').format(price) + '원'
}
