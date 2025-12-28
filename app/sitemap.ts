import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { PRODUCTS, getProductHref } from "@/lib/products"
import { BLOG_ARTICLES, getBlogHref } from "@/lib/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  // Static pages
  const routes = ["", "/shop", "/gift-combos", "/craft-stories", "/about", "/contact", "/blog"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }))

  // Product pages
  const products = PRODUCTS.map((product) => ({
    url: `${baseUrl}${getProductHref(product)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const blogArticles = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}${getBlogHref(article.slug)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...routes, ...products, ...blogArticles]
}
