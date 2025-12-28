import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import { getProductBySlug, getProductHref } from "@/lib/products"

type Props = {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params
  const product = getProductBySlug(slug)

  if (!product || product.category !== category) {
    return { title: "Sản phẩm không tồn tại" }
  }

  const url = `${SITE_URL}${getProductHref(product)}`

  return {
    title: `${product.name} | ${SITE_NAME}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description: product.description,
      type: "website",
      url,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${SITE_NAME}`,
      description: product.description,
      images: [product.image],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { category, slug } = await params
  const product = getProductBySlug(slug)

  if (!product || product.category !== category) {
    notFound()
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang Chủ",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cửa Hàng",
        item: `${SITE_URL}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}${getProductHref(product)}`,
      },
    ],
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE_URL}${getProductHref(product)}`,
    },
  }

  return (
    <>
      <main className="min-h-screen">
        {/* Breadcrumbs */}
        <div className="container mx-auto px-4 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Trang Chủ
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/shop" className="hover:text-foreground transition-colors">
              Cửa Hàng
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product Details */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" priority />
            </div>

            <div className="space-y-6">
              <div>
                <Link href="/shop" className="text-sm text-red-600 hover:underline font-medium">
                  {product.categoryName}
                </Link>
                <h1 className="text-4xl font-bold mt-2 mb-4">{product.name}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>

              <Button size="lg" className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6">
                Thêm vào giỏ
              </Button>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Xuất xứ</h3>
                    <p className="text-muted-foreground">{product.origin}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Khối lượng</h3>
                    <p className="text-muted-foreground">{product.weight}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Thành phần</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {product.ingredients.map((ingredient) => (
                        <li key={ingredient}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <div className="prose prose-sm">
                <h3 className="text-lg font-semibold">Giới thiệu</h3>
                <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
    </>
  )
}


