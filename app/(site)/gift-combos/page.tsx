import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `Hộp Quà Tặng - Bộ Sưu Tập Quà Tặng Tinh Tuyển | ${SITE_NAME}`,
  description:
    "Tôn vinh truyền thống và thể hiện lòng biết ơn với các bộ quà kẹo bánh thủ công. Đóng gói hoàn hảo cho Tết Nguyên Đán, sum họp gia đình và quà tặng doanh nghiệp.",
  keywords: "hộp quà tặng, quà tặng tết, bánh kẹo tết, quà tặng doanh nghiệp, quà tặng gia đình, kẹo truyền thống",
  openGraph: {
    title: `Bộ Sưu Tập Quà Tặng Tinh Tuyển | ${SITE_NAME}`,
    description:
      "Tôn vinh truyền thống với các bộ quà kẹo bánh thủ công. Hoàn hảo cho Tết Nguyên Đán và sum họp gia đình.",
    type: "website",
    url: `${SITE_URL}/gift-combos`,
  },
}

const giftCollections = [
  {
    id: "lunar-new-year",
    badge: "Best Seller",
    badgeVariant: "red" as const,
    tag: "Seasonal Special",
    title: "Lunar New Year (Tet) Collection",
    description:
      "A prosperous assortment of candied fruits (Mứt), melon seeds, and ginger jams. Beautifully packaged in lucky red boxes to symbolize new beginnings, fortune, and family reunion.",
    price: "₫1,200,000",
    image: "/lunar-new-year-gift-box-red-traditional-sweets.jpg",
    imageAlt: "Lunar New Year gift collection with red boxes and traditional sweets",
  },
  {
    id: "family-appreciation",
    badge: "Heritage Choice",
    badgeVariant: "gray" as const,
    tag: "For Heritage Lovers",
    title: "Family & Elders Appreciation Set",
    description:
      "Soft, nostalgic flavors designed for refined palates. Includes premium lotus seeds, mung bean cakes (Bánh Đậu Xanh), and jasmine tea. A gesture of deep respect, longevity, and filial piety.",
    price: "₫950,000",
    image: "/traditional-vietnamese-tea-set-mung-bean-cakes-lot.jpg",
    imageAlt: "Traditional tea set with mung bean cakes and lotus seeds",
  },
  {
    id: "corporate-hamper",
    badge: "Premium",
    badgeVariant: "brown" as const,
    tag: "Business Gifting",
    title: "The Grand Corporate Hamper",
    description:
      "Elevate your professional relationships with our premium selection. Featuring gold-foiled packaging, assorted dried fruits, roasted cashews, and premium Oolong tea. An impression of elegance and gratitude.",
    price: "₫1,850,000",
    image: "/luxury-gift-hamper-brown-box-ribbon-premium-sweets.jpg",
    imageAlt: "Luxury corporate gift hamper with brown box and ribbon",
  },
]

export default function GiftCombosPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-4">Di Sản & Thủ Công</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Bộ Sưu Tập Quà Tặng Tinh Tuyển</h1>
            <p className="text-lg text-gray-600 leading-relaxed text-pretty">
              Tôn vinh truyền thống và thể hiện lòng biết ơn với các bộ quà kẹo bánh thủ công. Đóng gói hoàn hảo cho Tết
              Nguyên Đán, sum họp gia đình và quà tặng doanh nghiệp.
            </p>
          </div>
        </section>

        {/* Gift Collections */}
        <section className="container mx-auto px-4 lg:px-8 pb-20">
          <div className="space-y-16">
            {giftCollections.map((collection, index) => (
              <div
                key={collection.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        collection.badgeVariant === "red"
                          ? "bg-red-100 text-red-700"
                          : collection.badgeVariant === "brown"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {collection.badge}
                    </span>
                    <span className="text-sm text-gray-600">{collection.tag}</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-balance">{collection.title}</h2>

                  <p className="text-gray-600 leading-relaxed text-pretty">{collection.description}</p>

                  <div className="flex items-center gap-4 pt-4">
                    <p className="text-3xl font-bold">{collection.price}</p>
                    <div className="flex gap-3">
                      <Button className="bg-red-600 hover:bg-red-700 text-white gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        Mua Bộ Quà
                      </Button>
                      <Button variant="outline" className="bg-transparent">
                        Xem chi tiết
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Custom Bulk Order CTA */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Cần Đơn Hàng Số Lượng Lớn Theo Yêu Cầu?</h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-pretty">
              Cho đám cưới, sự kiện hay đơn hàng doanh nghiệp lớn, chúng tôi cung cấp bao bì tùy chỉnh và lựa chọn sản
              phẩm phù hợp với nhu cầu cụ thể và ngân sách của bạn.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Liên Hệ Đội Ngũ Doanh Nghiệp
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      {/* JSON-LD Schema for Collection Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Bộ Sưu Tập Quà Tặng Tinh Tuyển",
            description:
              "Bộ quà kẹo bánh truyền thống Việt Nam thủ công cho Tết Nguyên Đán, sum họp gia đình và quà tặng doanh nghiệp.",
            url: `${SITE_URL}/gift-combos`,
            breadcrumb: {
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
                  name: "Hộp Quà Tặng",
                  item: `${SITE_URL}/gift-combos`,
                },
              ],
            },
          }),
        }}
      />
    </>
  )
}


