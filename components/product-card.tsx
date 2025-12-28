import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  badge?: string
  category: string
}

export function ProductCard({ product }: { product: Product }) {
  const href = `/${product.category}/${product.slug}`

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={href}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.badge && (
            <div className="absolute top-3 left-3 z-10 bg-white px-3 py-1 rounded text-xs font-bold">
              {product.badge}
            </div>
          )}
          {product.discount && (
            <div className="absolute top-3 right-3 z-10 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
              {product.discount}%
            </div>
          )}
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <CardContent className="p-4 space-y-3">
        <Link href={href}>
          <h3 className="font-semibold group-hover:text-red-600 transition-colors">{product.name}</h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        <Button
          className="w-full bg-transparent border-2 border-current hover:bg-foreground hover:text-background transition-colors"
          aria-label={`Add ${product.name} to cart`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </Button>
      </CardContent>
    </Card>
  )
}
