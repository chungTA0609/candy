import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { BLOG_ARTICLES, getBlogHref } from "@/lib/blog"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `Blog | ${SITE_NAME}`,
  description: "Câu chuyện làng nghề, văn hoá trà, và những món ngọt truyền thống Việt Nam.",
  openGraph: {
    title: `Blog | ${SITE_NAME}`,
    description: "Câu chuyện làng nghề, văn hoá trà, và những món ngọt truyền thống Việt Nam.",
    type: "website",
    url: `${SITE_URL}/blog`,
  },
}

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <p className="text-sm font-semibold text-red-600 tracking-wider uppercase">Blog</p>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Góc Chuyện Ngọt</h1>
          <p className="text-gray-600 leading-relaxed text-pretty">
            Khám phá câu chuyện đằng sau những món kẹo bánh truyền thống—từ nguyên liệu, làng nghề đến cách thưởng thức cùng trà.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={getBlogHref(article.slug)}
              className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover-lift smooth-color"
            >
              <div className="relative aspect-[4/3] bg-gray-100">
                <Image
                  src={article.heroImage || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5 space-y-3">
                <Badge className="w-fit bg-red-100 text-red-700 hover:bg-red-200">{article.category}</Badge>
                <h2 className="font-bold text-lg group-hover:text-red-600 transition-colors line-clamp-2">{article.title}</h2>
                <p className="text-sm text-gray-600 line-clamp-2">{article.description}</p>
                <p className="text-xs text-gray-500">
                  {article.date} · {article.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}


