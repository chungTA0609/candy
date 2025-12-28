import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, X, Star, Heart } from "lucide-react"
import { PRODUCTS, getProductHref } from "@/lib/products"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `Shop Vietnamese Sweets | ${SITE_NAME}`,
  description:
    "Discover traditional Vietnamese sweets including mung bean cakes, coconut candy, sesame peanut candy and more. Filter by region, category and price.",
  keywords:
    "vietnamese sweets shop, buy banh dau xanh, mut gung, keo dua, keo lac vung, traditional cakes, vietnamese candy store",
  openGraph: {
    title: `Shop Vietnamese Sweets | ${SITE_NAME}`,
    description: "Discover traditional Vietnamese sweets. Filter by region, category and price.",
    type: "website",
    url: `${SITE_URL}/shop`,
  },
}

const products = PRODUCTS.map((p) => ({
  ...p,
  region: p.origin.split(",")[0] ?? p.origin,
  rating: 4.7,
  reviews: 120,
}))

export default function ShopPage() {
  return (
    <>
      <main className="min-h-screen bg-gray-50">
        {/* Hero Search Section */}
        <section className="bg-gradient-to-br from-orange-900 via-amber-900 to-orange-800 text-white py-16 animate-fade-in">
          <div className="container mx-auto px-4 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-balance">
              Discover the Sweet Heritage of Vietnam
            </h1>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search for 'Bánh Đậu Xanh', 'Kẹo Dừa'..."
                  className="w-full h-14 pl-12 pr-32 text-base bg-white text-gray-900 border-0"
                />
                <Button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 h-10">
                  Search
                </Button>
              </div>
            </div>

            {/* Popular Tags */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="text-sm">Popular:</span>
              <Link
                href="/shop?q=traditional-cakes"
                className="px-3 py-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-sm smooth-color hover:scale-105 transition-transform"
              >
                Traditional Cakes
              </Link>
              <Link
                href="/shop?q=candies"
                className="px-3 py-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-sm smooth-color hover:scale-105 transition-transform"
              >
                Candies
              </Link>
              <Link
                href="/shop?q=preserves"
                className="px-3 py-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-sm smooth-color hover:scale-105 transition-transform"
              >
                Preserves
              </Link>
            </div>
          </div>
        </section>

        {/* Filters and Products */}
        <section className="container mx-auto px-4 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 shrink-0 animate-fade-in-up animate-delay-100">
              <div className="bg-white rounded-xl p-6 sticky top-20 space-y-6">
                {/* Category Filter */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                    <h3 className="font-bold text-lg">Category</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="all-sweets" defaultChecked />
                      <Label htmlFor="all-sweets" className="text-sm cursor-pointer">
                        All Sweets
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="cakes" defaultChecked />
                      <Label htmlFor="cakes" className="text-sm cursor-pointer">
                        Cakes (Bánh)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="candies" />
                      <Label htmlFor="candies" className="text-sm cursor-pointer">
                        Candies (Kẹo)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="jams" />
                      <Label htmlFor="jams" className="text-sm cursor-pointer">
                        Preserves (Mứt)
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6" />

                {/* Region Filter */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <h3 className="font-bold text-lg">Region</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="north" />
                      <Label htmlFor="north" className="text-sm cursor-pointer">
                        North (Bắc)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="central" />
                      <Label htmlFor="central" className="text-sm cursor-pointer">
                        Central (Trung)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="south" />
                      <Label htmlFor="south" className="text-sm cursor-pointer">
                        South (Nam)
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6" />

                {/* Price Filter */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <h3 className="font-bold text-lg">Price</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="under-10" />
                      <Label htmlFor="under-10" className="text-sm cursor-pointer">
                        Under $10
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="10-25" />
                      <Label htmlFor="10-25" className="text-sm cursor-pointer">
                        $10 - $25
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1 animate-fade-in-up animate-delay-200">
              {/* Filter Tags and Sort */}
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm">
                    Cakes
                    <button type="button" className="hover:bg-red-200 rounded-full p-0.5" aria-label="Remove filter">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                  <button type="button" className="text-sm text-gray-600 hover:text-red-600 font-medium">
                    Clear All
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <Select defaultValue="best-selling">
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="best-selling">Best Selling</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {products.map((product) => {
                  const href = getProductHref(product)
                  return (
                    <div
                      key={product.id}
                      className="group bg-white rounded-xl overflow-hidden hover-lift smooth-color image-zoom-subtle"
                    >
                      <div className="relative aspect-square bg-gray-900">
                        <Link href={href} className="block h-full">
                          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" sizes="400px" />
                          {product.badge && (
                            <span className="absolute top-3 left-3 px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded uppercase">
                              {product.badge}
                            </span>
                          )}
                          {!product.inStock && (
                            <span className="absolute top-3 left-3 px-2 py-1 bg-gray-600 text-white text-xs font-semibold rounded uppercase">
                              SOLD OUT
                            </span>
                          )}
                        </Link>

                        <button
                          type="button"
                          aria-label={`Add ${product.name} to wishlist`}
                          className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md hover:bg-gray-100 hover:scale-110"
                        >
                          <Heart className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>

                      <div className="p-4 space-y-2">
                        <p className="text-xs text-gray-500 uppercase">{product.region}</p>
                        <Link href={href} className="block">
                          <h3 className="font-semibold text-lg group-hover:text-red-600 transition-colors">{product.name}</h3>
                        </Link>
                        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                          <span className="text-xs text-gray-500 ml-1">({product.reviews} Reviews)</span>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          {product.originalPrice ? (
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-lg text-red-600">${product.price.toFixed(2)}</p>
                              <p className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</p>
                            </div>
                          ) : (
                            <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
                          )}
                          {!product.inStock && (
                            <Button type="button" size="sm" variant="outline" className="text-xs bg-transparent">
                              Notify Me
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" disabled>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Button>
                <Button size="icon" className="bg-red-600 hover:bg-red-700 text-white">
                  1
                </Button>
                <Button variant="outline" size="icon">
                  2
                </Button>
                <Button variant="outline" size="icon">
                  3
                </Button>
                <span className="px-2 text-gray-500">...</span>
                <Button variant="outline" size="icon">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* JSON-LD: ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: products.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.name,
              url: `${SITE_URL}${getProductHref(p)}`,
            })),
          }),
        }}
      />
    </>
  )
}


