export type ProductCategory = "traditional-cakes" | "candies" | "preserves"

export type Product = {
  id: string
  slug: string
  category: ProductCategory
  categoryName: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  badge?: string
  description: string
  longDescription: string
  ingredients: string[]
  origin: string
  weight: string
  inStock: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: "banh-dau-xanh",
    slug: "banh-dau-xanh",
    category: "traditional-cakes",
    categoryName: "Bánh truyền thống",
    name: "Bánh Đậu Xanh",
    price: 12.0,
    image: "/vietnamese-green-bean-cake.jpg",
    badge: "CHẤT LƯỢNG CAO CẤP",
    description: "Bánh đậu xanh thủ công, thơm nhẹ và tan mềm khi dùng cùng trà nóng.",
    longDescription:
      "Bánh Đậu Xanh là đặc sản truyền thống được làm từ đậu xanh tuyển chọn, xay mịn và sên cùng đường để đạt độ tơi, mịn đặc trưng. Vị ngọt thanh, hương thơm dịu, phù hợp để biếu tặng hoặc thưởng thức hằng ngày.",
    ingredients: ["Đậu xanh", "Đường mía", "Dầu thực vật", "Hương bưởi (tùy dòng)"],
    origin: "Hải Dương, Việt Nam",
    weight: "300g (12 pieces)",
    inStock: true,
  },
  {
    id: "keo-lac-vung",
    slug: "keo-lac-vung",
    category: "candies",
    categoryName: "Kẹo",
    name: "Kẹo Lạc Vừng",
    price: 8.5,
    image: "/vietnamese-sesame-peanut-candy.jpg",
    badge: "HÀ NỘI",
    description: "Kẹo lạc vừng giòn thơm, ngọt vừa, đậm vị lạc rang và mè.",
    longDescription:
      "Kẹo lạc vừng là món quà vặt quen thuộc của người Việt: lạc rang và mè được áo trong lớp mạch nha/đường, tạo độ giòn và thơm bùi. Phù hợp nhâm nhi cùng trà và làm quà biếu.",
    ingredients: ["Lạc (đậu phộng)", "Mè (vừng)", "Mạch nha/đường", "Muối"],
    origin: "Hà Nội, Việt Nam",
    weight: "250g",
    inStock: true,
  },
  {
    id: "me-gung",
    slug: "me-gung",
    category: "preserves",
    categoryName: "Mứt",
    name: "Mứt Me Gừng",
    price: 10.2,
    originalPrice: 12.0,
    discount: 15,
    image: "/vietnamese-ginger-tamarind-candy.jpg",
    badge: "ƯU ĐÃI",
    description: "Chua ngọt hài hòa, cay nhẹ ấm bụng — món mứt hợp khẩu vị ngày Tết.",
    longDescription:
      "Mứt me gừng kết hợp vị chua thanh của me và vị cay ấm của gừng, tạo hậu vị dễ chịu. Thường được dùng đãi khách dịp lễ Tết hoặc ăn vặt hằng ngày.",
    ingredients: ["Me", "Gừng", "Đường", "Muối"],
    origin: "Việt Nam",
    weight: "200g",
    inStock: true,
  },
  {
    id: "keo-dua",
    slug: "keo-dua",
    category: "candies",
    categoryName: "Kẹo",
    name: "Kẹo Dừa",
    price: 6.0,
    image: "/vietnamese-coconut-candy-wrapped.jpg",
    badge: "BẾN TRE",
    description: "Kẹo dừa mềm dẻo, béo thơm vị dừa, bọc giấy gạo ăn được.",
    longDescription:
      "Kẹo dừa là đặc sản nổi tiếng miền Tây. Dừa tươi được nấu cùng đường đến độ dẻo chuẩn, sau đó cắt viên và bọc giấy gạo để ăn không bị dính tay.",
    ingredients: ["Nước cốt dừa", "Cơm dừa", "Đường", "Giấy gạo"],
    origin: "Bến Tre, Việt Nam",
    weight: "200g (20 pieces)",
    inStock: true,
  },
]

export const PRODUCTS_BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p])) as Record<string, Product>

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS_BY_SLUG[slug]
}

export function getProductHref(product: Pick<Product, "category" | "slug">): string {
  return `/${product.category}/${product.slug}`
}


