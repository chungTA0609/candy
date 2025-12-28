"use client"

import Link from "next/link"
import { Search } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const isShopRoute =
    pathname === "/shop" ||
    pathname.startsWith("/shop/") ||
    pathname.startsWith("/traditional-cakes/") ||
    pathname.startsWith("/candies/") ||
    pathname.startsWith("/preserves/")
  const isBlogRoute = pathname === "/blog" || pathname.startsWith("/blog/")

  const navItems = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/shop", label: "Shop Sweets", active: isShopRoute },
    { href: "/blog", label: "Blog", active: isBlogRoute },
    { href: "/gift-combos", label: "Gift Combos", active: pathname === "/gift-combos" || pathname.startsWith("/gift-combos/") },
    { href: "/about", label: "About Us", active: pathname === "/about" || pathname.startsWith("/about/") },
  ] as const

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/hoang-long-candy-logo.png"
              alt="HoangLongCandy"
              width={40}
              height={40}
              className="object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg text-[#3D2817]">HoangLongCandy</span>
              <span className="text-xs text-gray-600 hidden sm:block">Giữ vị xưa – sống cùng thời đại</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors pb-1 border-b-2",
                  item.active ? "text-red-600 border-red-600" : "border-transparent hover:text-red-600 hover:border-red-200",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Search">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
