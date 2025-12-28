import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SITE_NAME, SITE_URL } from "@/lib/site"

const stories = {
  hue: {
    title: "Hồn Cốt Huế",
    subtitle: "Miền Trung",
    image: "/hue-vietnam-map-with-markers.jpg",
    body: [
      "Huế nổi tiếng với văn hóa ẩm thực tinh tế và nhịp sống chậm rãi. Những món ngọt nơi đây thường mang vị thanh, thơm dịu, phù hợp thưởng thức cùng trà.",
      "Từ Mè Xửng đến các loại mứt và bánh truyền thống, mỗi công đoạn đều đòi hỏi sự kiên nhẫn và tỉ mỉ của nghệ nhân.",
    ],
  },
  "ben-tre": {
    title: "Nghề Dừa Bến Tre",
    subtitle: "Miền Nam",
    image: "/ben-tre-mekong-delta-map-vietnam.jpg",
    body: [
      "Bến Tre được mệnh danh là “xứ dừa” của Việt Nam. Dừa tươi trở thành nguyên liệu chủ đạo tạo nên nhiều món ngọt trứ danh.",
      "Kẹo dừa truyền thống được nấu chậm đến độ dẻo chuẩn, sau đó cắt viên và bọc giấy gạo để ăn tiện lợi, không dính tay.",
    ],
  },
} satisfies Record<string, { title: string; subtitle: string; image: string; body: string[] }>

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const story = stories[slug as keyof typeof stories]
  if (!story) return { title: `Not Found | ${SITE_NAME}` }

  return {
    title: `${story.title} | ${SITE_NAME}`,
    description: `Câu chuyện làng nghề: ${story.title}`,
    openGraph: {
      title: `${story.title} | ${SITE_NAME}`,
      description: `Câu chuyện làng nghề: ${story.title}`,
      type: "article",
      url: `${SITE_URL}/craft-stories/${slug}`,
      images: [{ url: story.image, alt: story.title }],
    },
  }
}

export default async function CraftStoryDetailPage({ params }: Props) {
  const { slug } = await params
  const story = stories[slug as keyof typeof stories]
  if (!story) notFound()

  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-4 lg:px-8 py-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Trang Chủ
          </Link>
          <span>/</span>
          <Link href="/craft-stories" className="hover:text-gray-900 transition-colors">
            Câu Chuyện Làng Nghề
          </Link>
          <span>/</span>
          <span className="text-gray-900">{story.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image src={story.image} alt={story.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium">{story.subtitle}</div>
          </div>

          <div className="space-y-5">
            <p className="text-sm font-semibold text-red-600 tracking-wider uppercase">{story.subtitle}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">{story.title}</h1>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {story.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-red-600 hover:bg-red-700 text-white px-6 h-11 font-medium smooth-color"
              >
                Xem sản phẩm
              </Link>
              <Link
                href="/gift-combos"
                className="inline-flex items-center justify-center rounded-md border border-gray-200 hover:bg-gray-50 px-6 h-11 font-medium smooth-color"
              >
                Bộ quà tặng
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


