import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Facebook, Twitter, Share2, ChevronRight } from "lucide-react"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import { getBlogArticle, getBlogHref } from "@/lib/blog"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getBlogArticle(slug)

  if (!article) {
    return {
      title: `Không Tìm Thấy Bài Viết | ${SITE_NAME}`,
    }
  }

  return {
    title: `${article.title} | Blog ${SITE_NAME}`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: `${SITE_URL}${getBlogHref(article.slug)}`,
      images: [article.heroImage],
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getBlogArticle(slug)

  if (!article) {
    notFound()
  }

  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Breadcrumbs */}
        <div className="border-b border-gray-200">
          <div className="container mx-auto px-4 lg:px-8 py-4">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-red-600 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-red-600 transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 line-clamp-1">{article.title}</span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <article className="container mx-auto px-4 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-200">{article.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{article.title}</h1>

            {/* Author Info */}
            <div className="flex items-center gap-3 mb-8">
              <Image
                src={article.author.avatar || "/placeholder.svg"}
                alt={article.author.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold">{article.author.name}</p>
                <p className="text-sm text-gray-500">
                  {article.date} · {article.readTime}
                </p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 rounded-2xl overflow-hidden mb-12">
              <Image
                src={article.heroImage || "/placeholder.svg"}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-12">
            {/* Article Content */}
            <div className="lg:col-span-3 max-w-3xl">
              {/* Intro */}
              <p className="text-lg leading-relaxed text-gray-700 mb-8 first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                {article.content.intro}
              </p>

              {/* Content Sections */}
              {article.content.sections.map((section, index) => (
                <div key={index} className="mb-12">
                  <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
                  <p className="text-gray-700 leading-relaxed mb-6">{section.text}</p>

                  {section.quote && (
                    <blockquote className="border-l-4 border-red-600 pl-6 my-8 italic text-gray-700 bg-red-50 py-4 rounded-r-lg">
                      <p className="mb-2">{section.quote.text}</p>
                      <footer className="text-sm not-italic font-semibold">— {section.quote.author}</footer>
                    </blockquote>
                  )}

                  {section.images && (
                    <div className="grid md:grid-cols-2 gap-4 my-8">
                      {section.images.map((img, imgIndex) => (
                        <div key={imgIndex} className="relative h-64 rounded-xl overflow-hidden">
                          <Image src={img.src || "/placeholder.svg"} alt={img.alt} fill className="object-cover" sizes="400px" />
                        </div>
                      ))}
                    </div>
                  )}

                  {section.text2 && <p className="text-gray-700 leading-relaxed mt-6">{section.text2}</p>}
                </div>
              ))}

              {/* Tags & Share */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-t border-b border-gray-200">
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm font-semibold text-gray-700">Chia sẻ:</span>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Share2 className="w-4 h-4" />
                    Sao chép
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">#TruyềnThống</Badge>
                  <Badge variant="outline">#ViệtNamFood</Badge>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6">Bình luận ({article.comments.length})</h3>

                {/* Comment Form */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h4 className="font-semibold mb-4">Để lại bình luận</h4>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input placeholder="Tên" />
                      <Input type="email" placeholder="Email" />
                    </div>
                    <Textarea placeholder="Tin nhắn của bạn..." rows={4} />
                    <Button className="bg-red-600 hover:bg-red-700 text-white">Đăng Bình Luận</Button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                  {article.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{comment.author}</span>
                          <span className="text-sm text-gray-500">{comment.date}</span>
                          {comment.author === SITE_NAME && <Badge className="bg-red-600 text-white text-xs">ADMIN</Badge>}
                        </div>
                        <p className="text-gray-700">{comment.text}</p>
                        <Button variant="link" className="text-sm text-gray-600 p-0 h-auto mt-2">
                          Trả lời
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Enjoy This Story - Related Product */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden sticky top-24">
                <div className="bg-red-600 text-white px-4 py-2 text-sm font-semibold flex items-center gap-2">
                  <span>📖</span> THÍCH CÂU CHUYỆN NÀY
                </div>
                <div className="p-4">
                  <div className="relative h-48 rounded-lg overflow-hidden mb-3">
                    <Image
                      src={article.relatedProducts[0]?.image || "/placeholder.svg"}
                      alt={article.relatedProducts[0]?.name ?? "Related product"}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                    <Badge className="absolute top-2 right-2 bg-green-600 text-white">Gợi ý</Badge>
                  </div>
                  {article.relatedProducts[0]?.region && <p className="text-xs text-gray-500 mb-1">{article.relatedProducts[0].region}</p>}
                  <h4 className="font-semibold mb-2 line-clamp-2">{article.relatedProducts[0]?.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">${article.relatedProducts[0]?.price}</span>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      Thêm +
                    </Button>
                  </div>
                </div>

                {/* Other Treats Mentioned */}
                <div className="border-t border-gray-200 p-4">
                  <p className="text-sm font-semibold mb-3">Các món khác được đề cập:</p>
                  <div className="space-y-3">
                    {article.relatedProducts.slice(1).map((product) => (
                      <Link
                        key={product.id}
                        href="/shop"
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <div className="relative w-12 h-12 rounded flex-shrink-0">
                          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover rounded" sizes="48px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium group-hover:text-red-600 transition-colors line-clamp-1">{product.name}</p>
                          <p className="text-xs text-gray-500">${product.price}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="border-t border-gray-200 bg-gradient-to-br from-red-50 to-orange-50 p-4">
                  <h4 className="font-semibold mb-2">Tham Gia Sweet Club</h4>
                  <p className="text-xs text-gray-600 mb-3">Nhận câu chuyện độc quyền và ưu đãi đặc biệt.</p>
                  <Input type="email" placeholder="Địa chỉ email của bạn" className="mb-2 bg-white text-sm h-9" />
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white h-9 text-sm">Đăng Ký</Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          <div className="max-w-7xl mx-auto mt-16">
            <h3 className="text-2xl font-bold mb-8">Bạn cũng có thể thích</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {article.relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={getBlogHref(related.slug)}
                  className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover-lift smooth-color"
                >
                  <div className="relative h-48">
                    <Image src={related.image || "/placeholder.svg"} alt={related.title} fill className="object-cover" sizes="400px" />
                  </div>
                  <div className="p-5 space-y-3">
                    <Badge className="w-fit bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs">{related.category}</Badge>
                    <h4 className="font-bold group-hover:text-red-600 transition-colors line-clamp-2">{related.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      {/* JSON-LD Schema for Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            image: article.heroImage,
            author: {
              "@type": "Person",
              name: article.author.name,
            },
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/hoang-long-candy-logo.png`,
              },
            },
            datePublished: article.datePublished,
            dateModified: article.dateModified,
          }),
        }}
      />
    </>
  )
}


