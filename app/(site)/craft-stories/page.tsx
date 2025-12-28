import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `Craft Stories | ${SITE_NAME}`,
  description: "Discover the craft villages behind Vietnam’s beloved traditional sweets.",
  openGraph: {
    title: `Craft Stories | ${SITE_NAME}`,
    description: "Discover the craft villages behind Vietnam’s beloved traditional sweets.",
    type: "website",
    url: `${SITE_URL}/craft-stories`,
  },
}

const stories = [
  {
    slug: "hue",
    regionLabel: "Miền Trung",
    title: "Hồn Cốt Huế",
    description:
      "Khám phá hương vị thanh nhã của cố đô—nơi những món ngọt như Mè Xửng gắn liền với văn hóa trà và lòng hiếu khách.",
    image: "/hue-vietnam-map-with-markers.jpg",
  },
  {
    slug: "ben-tre",
    regionLabel: "Miền Nam",
    title: "Nghề Dừa Bến Tre",
    description:
      "Từ vườn dừa xanh mát đến từng viên kẹo dừa mềm dẻo—câu chuyện về nghề thủ công và tình đất phương Nam.",
    image: "/ben-tre-mekong-delta-map-vietnam.jpg",
  },
]

export default function CraftStoriesPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <p className="text-sm font-semibold text-red-600 tracking-wider uppercase">Di Sản</p>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Câu Chuyện Làng Nghề</h1>
          <p className="text-gray-600 leading-relaxed text-pretty">
            Mỗi món ngọt truyền thống đều mang theo dấu ấn vùng đất và bàn tay nghệ nhân. Cùng {SITE_NAME} khám phá những
            câu chuyện phía sau.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={`/craft-stories/${story.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover-lift smooth-color image-zoom-subtle"
            >
              <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
                <Image
                  src={story.image}
                  alt={`Bản đồ ${story.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium">
                  {story.regionLabel}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors">{story.title}</h3>
                <p className="text-gray-600 leading-relaxed">{story.description}</p>
                <div className="flex items-center gap-2 text-red-600 font-medium">
                  Xem câu chuyện
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}


