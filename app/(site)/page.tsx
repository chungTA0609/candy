import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart } from "lucide-react"
import { PRODUCTS, getProductHref } from "@/lib/products"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `${SITE_NAME} - Giữ vị xưa, sống cùng thời đại`,
  description:
    "Kẹo, bánh truyền thống Việt Nam được bảo tồn qua nhiều thế hệ. Khám phá di sản văn hóa Việt Nam qua những món ngọt được yêu thích nhất từ 80+ nghệ nhân làng nghề.",
  keywords: "kẹo việt nam, bánh trung thu, kẹo truyền thống, bánh kẹo việt nam, làng nghề, nghệ nhân địa phương",
  openGraph: {
    title: `${SITE_NAME} - Giữ vị xưa, sống cùng thời đại`,
    description: "Kẹo, bánh truyền thống Việt Nam được bảo tồn qua nhiều thế hệ. Khám phá di sản văn hóa Việt Nam.",
    type: "website",
    url: SITE_URL,
  },
}

const featuredProducts = PRODUCTS.slice(0, 4)
const delayClasses = ["", "animate-delay-100", "animate-delay-200", "animate-delay-300"]

export default function HomePage() {
  return (
    <>
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="container mx-auto px-4 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-sm font-medium">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                CHẤT LƯỢNG CAO CẤP
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
                Kẹo Bánh Truyền Thống Việt Nam từ <span className="text-red-600">Làng Nghề Thủ Công</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed text-pretty">
                Hương vị xưa cũ, được bảo tồn qua nhiều thế hệ. Khám phá di sản phong phú của Việt Nam qua những món
                ngọt được yêu thích nhất.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 h-12 smooth-color">
                  <Link href="/shop">Mua Ngay</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent h-12 smooth-color">
                  <Link href="/craft-stories">
                    Khám Phá Câu Chuyện
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white" />
                </div>
                <div className="text-sm">
                  <p className="font-semibold">
                    Được hỗ trợ bởi <span className="font-bold">80+ Nghệ Nhân Địa Phương</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative animate-scale-in animate-delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] image-zoom-subtle">
                <Image
                  src="/Screenshot_9.jpg"
                  alt="Bộ trà truyền thống Việt Nam với bánh đậu xanh"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <p className="text-xs text-gray-600 mb-1">PHÙ HỢP NHẤT</p>
                  <p className="font-semibold">Kẹo lạc từ Hà Nội</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Craft Village Stories */}
        <section className="container mx-auto px-4 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm text-red-600 font-medium mb-2">DI SẢN CỦA CHÚNG TÔI</p>
              <h2 className="text-3xl md:text-4xl font-bold">Câu Chuyện Làng Nghề</h2>
            </div>
            <Link href="/craft-stories" className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2 group">
              Xem tất cả làng nghề
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Central Region */}
            <Link
              href="/craft-stories/hue"
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover-lift smooth-color image-zoom-subtle"
            >
              <div className="h-64 bg-gradient-to-br from-teal-100 to-teal-200 relative overflow-hidden">
                <Image
                  src="/hue-vietnam-map-with-markers.jpg"
                  alt="Bản đồ Miền Trung Huế"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium">Miền Trung</div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors">Hồn Cốt Huế</h3>
                <p className="text-gray-600 leading-relaxed">
                  Trải nghiệm nghệ thuật tinh tế của Mè Xửng, một loại kẹo lạc mè dai có hương vị nhẹ nhàng, biểu tượng
                  của lòng hiếu khách và khẩu vị tinh tế của cố đô.
                </p>
                <div className="flex items-center gap-2 text-red-600 font-medium">
                  Xem sản phẩm từ làng nghề này
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Southern Region */}
            <Link
              href="/craft-stories/ben-tre"
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover-lift smooth-color image-zoom-subtle"
            >
              <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                <Image
                  src="/ben-tre-mekong-delta-map-vietnam.jpg"
                  alt="Bản đồ Miền Nam Bến Tre"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium">Miền Nam</div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors">Nghề Dừa Bến Tre</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ngọt ngào, béo ngậy và đậm đà—khám phá cách dừa tươi được biến thành những viên kẹo đặc trưng bọc trong
                  giấy gạo ăn được, món quà từ đồng bằng sông Cửu Long.
                </p>
                <div className="flex items-center gap-2 text-red-600 font-medium">
                  Xem sản phẩm từ làng nghề này
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Curated Selection */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Tuyển Chọn Đặc Biệt</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
                Những món ngọt được chọn lọc kỹ lưỡng mang hương vị Việt Nam đến ngôi nhà của bạn.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.map((product, index) => {
                const href = getProductHref(product)
                return (
                  <div
                    key={product.id}
                    className={`group bg-white rounded-xl overflow-hidden hover-lift smooth-color image-zoom-subtle animate-fade-in-up ${delayClasses[index] ?? ""}`}
                  >
                    <div className="relative aspect-square bg-gray-900">
                      <Link href={href} className="block h-full">
                        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" sizes="300px" />
                        {product.badge && (
                          <span className="absolute top-3 left-3 px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">
                            {product.badge}
                          </span>
                        )}
                        {product.discount && (
                          <span className="absolute top-3 right-14 px-2 py-1 bg-orange-500 text-white text-xs font-semibold rounded">
                            -{product.discount}%
                          </span>
                        )}
                      </Link>

                      <button
                        type="button"
                        aria-label={`Thêm ${product.name} vào yêu thích`}
                        className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md hover:bg-gray-100 hover:scale-110"
                      >
                        <Heart className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>

                    <div className="p-4">
                      <Link href={href} className="block">
                        <h3 className="font-semibold mb-2 group-hover:text-red-600 transition-colors">{product.name}</h3>
                      </Link>
                      <div className="flex items-center justify-between">
                        {product.originalPrice ? (
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-lg text-red-600">${product.price.toFixed(2)}</p>
                            <p className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</p>
                          </div>
                        ) : (
                          <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
                        )}
                        <button
                          type="button"
                          aria-label={`Thêm ${product.name} vào giỏ hàng`}
                          className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all duration-300 hover:scale-110"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="text-center">
              <Button asChild variant="outline" size="lg" className="px-8 bg-transparent">
                <Link href="/shop">Xem Tất Cả Sản Phẩm</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: "Kẹo Bánh Truyền Thống Việt Nam từ Làng Nghề Thủ Công",
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/hoang-long-candy-logo.png`,
              },
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: featuredProducts.map((p, idx) => ({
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


