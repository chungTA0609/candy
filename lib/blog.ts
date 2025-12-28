export type BlogArticle = {
  slug: string
  title: string
  description: string
  category: string
  author: { name: string; avatar: string }
  date: string
  readTime: string
  heroImage: string
  content: {
    intro: string
    sections: Array<{
      heading: string
      text: string
      text2?: string
      quote?: { text: string; author: string }
      images?: Array<{ src: string; alt: string }>
    }>
  }
  relatedProducts: Array<{ id: string; name: string; region?: string; price: string; image: string }>
  relatedArticles: Array<{ slug: string; title: string; category: string; image: string }>
  comments: Array<{ id: string; author: string; date: string; text: string }>
  datePublished?: string
  dateModified?: string
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "nghe-thuat-lam-banh-trung-thu",
    title: "Nghệ Thuật Làm Bánh Trung Thu: Truyền Thống Gia Đình",
    description: "Khám phá quy trình làm bánh trung thu truyền thống từ việc chọn hạt sen đến khuôn bánh gia truyền.",
    category: "NGHỀ THỦ CÔNG & TRUYỀN THỐNG",
    author: {
      name: "Linh Nguyễn",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    date: "12 Tháng 10, 2023",
    readTime: "5 phút đọc",
    heroImage: "/traditional-vietnamese-tea-set-mung-bean-cakes-lot.jpg",
    content: {
      intro:
        "Quá trình chuẩn bị bắt đầu từ nhiều tuần trước, chọn lựa hạt sen tốt nhất và chuẩn bị dầu mè và đường mía. Hương thơm của dầu mè và vị ngọt của đường mía tạo nên hương vị đặc trưng của Trung Thu, nhắc nhắc nhở chúng ta về sự kiên nhẫn và tay nghề được truyền qua nhiều thế hệ.",
      sections: [
        {
          heading: "Chọn Nguyên Liệu",
          text: "Trái tim của bất kỳ loại bánh trung thu truyền thống nào nằm ở phần nhân của nó. Đối với chúng tôi, điều đó có nghĩa là hạt sen có nguồn gốc từ các hồ Hải Dương. Những hạt sen này được luộc cho đến khi mềm, sau đó được nghiền thành một loại bột mịn như lụa. Đó là một quá trình đòi hỏi nhiều lao động mà máy móc không thể tái tạo được sự tinh tế đó.",
          quote: {
            text: "Chúng tôi không chỉ nướng bánh; chúng tôi làm kỷ niệm. Mỗi khuôn bánh chứa đựng một điều ước về sự sum vầy và hạnh phúc.",
            author: "Bà Nội của chúng tôi",
          },
          images: [
            {
              src: "/mung-bean-cake-on-wooden-tray-tea.jpg",
              alt: "Nguyên liệu và bánh truyền thống",
            },
            {
              src: "/vietnamese-mung-bean-cakes-stacked-plate.jpg",
              alt: "Bánh truyền thống xếp chồng",
            },
          ],
        },
        {
          heading: "Quy Trình Đúc Bánh",
          text: "Ép bột vào khuôn gỗ đòi hỏi một nhịp điệu cụ thể. Quá mềm, và các đường viền của khuôn dính vào bàn để tháo bánh là nhịp điệu của những cái gõ nhẹ của chúng tôi. Tiếng gõ của khuôn gỗ lên bàn để tháo bánh là nhịp điệu của mùa thu của chúng tôi.",
          text2:
            "Ngày nay, chúng tôi duy trì những phương pháp này. Mặc dù công nghệ hiện đại giúp chia sẻ hương vị với nhiều người hơn, cốt lõi của quá trình vẫn không thay đổi. Chúng tôi mời bạn nếm thử không chỉ một món ngọt, mà là một phần di sản.",
        },
      ],
    },
    relatedProducts: [
      {
        id: "banh-dau-xanh",
        name: "Bánh Đậu Xanh",
        region: "HẢI DƯƠNG",
        price: "12.00",
        image: "/vietnamese-green-bean-cake.jpg",
      },
      {
        id: "keo-dua",
        name: "Kẹo Dừa",
        price: "6.00",
        image: "/vietnamese-coconut-candy-wrapped.jpg",
      },
      {
        id: "keo-lac-vung",
        name: "Kẹo Lạc Vừng",
        price: "8.50",
        image: "/vietnamese-sesame-peanut-candy.jpg",
      },
    ],
    relatedArticles: [
      {
        slug: "phep-uong-tra-o-viet-nam",
        title: "Phép Uống Trà ở Việt Nam",
        category: "VĂN HÓA",
        image: "/traditional-vietnamese-tea-set-mung-bean-cakes-lot.jpg",
      },
      {
        slug: "lam-keo-dua-ben-tre",
        title: "Tại Sao Chúng Tôi Dùng Dừa Trong Kẹo",
        category: "NGUYÊN LIỆU",
        image: "/vietnamese-coconut-candy-with-sesame.jpg",
      },
      {
        slug: "huong-dan-qua-tet",
        title: "Chuẩn Bị Nhà Cửa Đón Tết",
        category: "LỄ HỘI",
        image: "/lunar-new-year-gift-box-red-traditional-sweets.jpg",
      },
    ],
    comments: [
      {
        id: "1",
        author: "Minh Trần",
        date: "2 ngày trước",
        text: "Bánh trung thu này là yêu thích tuyệt đối của tôi. Tôi yêu cách bạn giữ công thức truyền thống đó một cách quý giá, nó nhắc nhở tôi về bà của tôi.",
      },
      {
        id: "2",
        author: "Sarah Jenkins",
        date: "4 ngày trước",
        text: "Đóng gói thật đẹp! Tôi đã gửi những chiếc này đến Mỹ và bao bì rất đẹp cho quà tặng.",
      },
    ],
    datePublished: "2023-10-12",
    dateModified: "2023-10-12",
  },
]

export const BLOG_ARTICLES_BY_SLUG = Object.fromEntries(BLOG_ARTICLES.map((a) => [a.slug, a])) as Record<string, BlogArticle>

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES_BY_SLUG[slug]
}

export function getBlogHref(slug: string): string {
  return `/blog/${slug}`
}


