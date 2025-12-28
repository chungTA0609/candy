import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FolderOpen,
  FileText,
  BarChart3,
  Settings,
  Search,
  Upload,
  Plus,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Product Management - Admin Dashboard - HoangLongCandy",
  description: "Manage your inventory, prices, and product details",
  robots: "noindex, nofollow",
}

const products = [
  {
    id: 1,
    name: "Bánh Đậu Xanh Rồng Vàng",
    sku: "BDX-RV-01",
    image: "/vietnamese-mung-bean-cakes-stacked-plate.jpg",
    category: "Traditional Cakes",
    price: 45000,
    inventory: 158,
    status: "In Stock",
  },
  {
    id: 2,
    name: "Kẹo Dừa Bến Tre (Original)",
    sku: "KDBT-01",
    image: "/coconut-candy-wrapped-green-plate.jpg",
    category: "Candies",
    price: 32000,
    inventory: 12,
    status: "Low Stock",
  },
  {
    id: 3,
    name: "Mè Xửng Huế",
    sku: "MXH-CR-05",
    image: "/sesame-candy-me-xung-plate-white.jpg",
    category: "Snacks",
    price: 28000,
    inventory: 0,
    status: "Out of Stock",
  },
  {
    id: 4,
    name: "Hạt Sen Sấy Khô",
    sku: "HSS-K-12",
    image: "/lotus-seeds-dried-bowl-dark-background.jpg",
    category: "Dried Fruits",
    price: 120000,
    inventory: 45,
    status: "In Stock",
  },
  {
    id: 5,
    name: "Trà Sen Hồ Tây (Premium)",
    sku: "TS-HT-PRE",
    image: "/lotus-tea-premium-pink-packaging.jpg",
    category: "Beverages",
    price: 250000,
    inventory: 8,
    status: "Low Stock",
  },
]

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin", active: false },
  { icon: Package, label: "Products", href: "/admin", active: true },
  { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
  { icon: Users, label: "Customers", href: "/admin/customers", active: false },
  { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
  { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
  { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

export default function AdminProductsPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">VietSweets</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  item.active ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t space-y-3">
          <Link
            href="/admin/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Settings className="w-5 h-5" />
            Settings
          </Link>

          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">AU</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
              <p className="text-xs text-gray-500 truncate">admin@vietsweets.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Breadcrumb */}
        <div className="bg-white border-b px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/admin" className="hover:text-gray-900">
              Home
            </Link>
            <span>/</span>
            <Link href="/admin" className="hover:text-gray-900">
              Products
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">List</span>
          </div>
        </div>

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
              <p className="text-gray-600">Manage your inventory, prices, and product details.</p>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Upload className="w-4 h-4" />
                Export
              </Button>
              <Button className="bg-red-600 hover:bg-red-700 gap-2">
                <Plus className="w-4 h-4" />
                Add New Product
              </Button>
            </div>
          </div>

          {/* Filters */}
          <Card className="p-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search by product name or SKU..." className="pl-10" />
              </div>

              <Select defaultValue="all-categories">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-categories">All Categories</SelectItem>
                  <SelectItem value="traditional-cakes">Traditional Cakes</SelectItem>
                  <SelectItem value="candies">Candies</SelectItem>
                  <SelectItem value="snacks">Snacks</SelectItem>
                  <SelectItem value="dried-fruits">Dried Fruits</SelectItem>
                  <SelectItem value="beverages">Beverages</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all-status">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-status">All Status</SelectItem>
                  <SelectItem value="in-stock">In Stock</SelectItem>
                  <SelectItem value="low-stock">Low Stock</SelectItem>
                  <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Product Table */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="w-12 px-4 py-3">
                      <Checkbox />
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Price (VND)
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Inventory
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <Checkbox />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900">{product.name}</p>
                            <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-gray-900">{product.category}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm font-medium text-gray-900">{product.price.toLocaleString()} ₫</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-gray-900">{product.inventory} in stock</span>
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={
                            product.status === "In Stock"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : product.status === "Low Stock"
                                ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                : "bg-red-50 text-red-700 border-red-200"
                          }
                        >
                          {product.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t bg-white">
              <p className="text-sm text-gray-600">
                Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of{" "}
                <span className="font-medium">42</span> results
              </p>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled>
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <Button variant="default" size="icon" className="bg-red-600 hover:bg-red-700">
                  1
                </Button>
                <Button variant="outline" size="icon">
                  2
                </Button>
                <Button variant="outline" size="icon">
                  3
                </Button>
                <span className="px-2 text-gray-500">...</span>

                <Button variant="outline" size="icon">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}