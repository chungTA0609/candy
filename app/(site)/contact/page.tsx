import type { Metadata } from "next"
import Link from "next/link"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: `Contact | ${SITE_NAME}`,
  description: "Get in touch with HoangLongCandy for orders, partnerships, and bulk gifting.",
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description: "Get in touch with HoangLongCandy for orders, partnerships, and bulk gifting.",
    type: "website",
    url: `${SITE_URL}/contact`,
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-sm font-semibold text-red-600 tracking-wider uppercase">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Liên hệ {SITE_NAME}</h1>
          <p className="text-gray-600 leading-relaxed text-pretty">
            Bạn cần tư vấn đơn hàng, đặt quà số lượng lớn, hoặc hợp tác với làng nghề? Hãy gửi email cho chúng tôi.
          </p>

          <div className="rounded-2xl border border-gray-200 p-6 space-y-3">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold">contact@hoanglongcandy.com</p>
              </div>
              <a
                className="inline-flex items-center justify-center rounded-md bg-red-600 hover:bg-red-700 text-white px-6 h-11 font-medium smooth-color"
                href="mailto:contact@hoanglongcandy.com"
              >
                Gửi email
              </a>
            </div>
            <p className="text-sm text-gray-500">
              Hoặc quay lại <Link href="/shop" className="text-red-600 hover:underline">cửa hàng</Link> để xem sản phẩm.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}


