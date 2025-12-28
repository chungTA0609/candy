import Link from "next/link"
import { Mail, Instagram, Facebook } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#3D2817] text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/hoang-long-candy-logo.png"
                alt="HoangLongCandy"
                width={32}
                height={32}
                className="object-contain brightness-0 invert"
              />
              <span className="font-bold text-lg">HoangLongCandy</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-2">Giữ vị xưa – sống cùng thời đại</p>
            <p className="text-xs text-gray-500">© 2025 HoangLongCandy. All rights reserved.</p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/gift-combos" className="hover:text-white transition-colors">
                  Gift Sets
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/craft-stories" className="hover:text-white transition-colors">
                  Craft Villages
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-400">
          <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="mailto:contact@hoanglongcandy.com" aria-label="Email" className="hover:text-white transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
