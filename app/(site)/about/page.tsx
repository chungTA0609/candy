import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `About Us | ${SITE_NAME}`,
  description: "Learn about HoangLongCandy and our mission to preserve traditional Vietnamese sweets and craft villages.",
  openGraph: {
    title: `About Us | ${SITE_NAME}`,
    description: "Learn about HoangLongCandy and our mission to preserve traditional Vietnamese sweets and craft villages.",
    type: "website",
    url: `${SITE_URL}/about`,
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold text-red-600 tracking-wider uppercase">Our Story</p>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Giữ vị xưa – sống cùng thời đại</h1>
            <p className="text-gray-600 leading-relaxed text-pretty">
              {SITE_NAME} kết nối những người yêu ẩm thực với các nghệ nhân làng nghề trên khắp Việt Nam. Chúng tôi mong
              muốn gìn giữ hương vị truyền thống, đồng thời mang đến trải nghiệm mua sắm hiện đại, thuận tiện và tin cậy.
            </p>
            <p className="text-gray-600 leading-relaxed text-pretty">
              Từ bánh đậu xanh, kẹo dừa đến các món mứt ngày Tết—mỗi sản phẩm đều chứa đựng câu chuyện về vùng đất, con
              người và kỹ nghệ thủ công đã được truyền qua nhiều thế hệ.
            </p>
            <div className="flex gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-red-600 hover:bg-red-700 text-white px-6 h-11 font-medium smooth-color"
              >
                Khám phá sản phẩm
              </Link>
              <Link
                href="/craft-stories"
                className="inline-flex items-center justify-center rounded-md border border-gray-200 hover:bg-gray-50 px-6 h-11 font-medium smooth-color"
              >
                Câu chuyện làng nghề
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/traditional-vietnamese-tea-set-mung-bean-cakes-lot.jpg"
                alt="Traditional Vietnamese tea set with sweets"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


