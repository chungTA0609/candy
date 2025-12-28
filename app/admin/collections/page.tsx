import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
    Plus,
    Eye,
    Edit,
    Trash2,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Collections Management - Admin - HoangLongCandy",
    description: "Organize products into themed collections",
    robots: "noindex, nofollow",
}

const collections = [
    {
        id: 1,
        name: "Traditional Mooncakes",
        slug: "traditional-mooncakes",
        image: "/traditional-mooncakes-on-wooden-plate.jpg",
        products: 24,
        status: "Published",
        featured: true,
    },
    {
        id: 2,
        name: "Tet Holiday Gifts",
        slug: "tet-holiday-gifts",
        image: "/lunar-new-year-gift-box-red-traditional-sweets.jpg",
        products: 18,
        status: "Published",
        featured: true,
    },
    {
        id: 3,
        name: "Premium Tea Collection",
        slug: "premium-tea-collection",
        image: "/vietnamese-tea-set-with-sweets.jpg",
        products: 12,
        status: "Published",
        featured: false,
    },
    {
        id: 4,
        name: "Coconut Specialties",
        slug: "coconut-specialties",
        image: "/coconut-candy-wrapped-green-plate.jpg",
        products: 15,
        status: "Published",
        featured: false,
    },
    {
        id: 5,
        name: "Summer 2024 Collection",
        slug: "summer-2024",
        image: "/placeholder.svg?height=200&width=200",
        products: 8,
        status: "Draft",
        featured: false,
    },
]

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: false },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
    { icon: Users, label: "Customers", href: "/admin/customers", active: false },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: true },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

export default function AdminCollectionsPage() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-60 bg-white border-r flex flex-col">
                <div className="p-6 border-b">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg">HoangLongCandy</span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${item.active ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-100"
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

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
                            <p className="text-xs text-gray-500 truncate">admin@hoanglongcandy.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="bg-white border-b px-8 py-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Link href="/admin/dashboard" className="hover:text-gray-900">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium">Collections</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Collections Management</h1>
                            <p className="text-gray-600">Organize products into themed collections for better discovery</p>
                        </div>

                        <Button className="bg-red-600 hover:bg-red-700 gap-2">
                            <Plus className="w-4 h-4" />
                            New Collection
                        </Button>
                    </div>

                    {/* Search */}
                    <Card className="p-4 mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input placeholder="Search collections..." className="pl-10" />
                        </div>
                    </Card>

                    {/* Collections Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {collections.map((collection) => (
                            <Card key={collection.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="aspect-video relative bg-gray-100">
                                    <Image
                                        src={collection.image || "/placeholder.svg"}
                                        alt={collection.name}
                                        fill
                                        className="object-cover"
                                    />
                                    {collection.featured && (
                                        <div className="absolute top-3 right-3">
                                            <Badge className="bg-red-600 text-white">Featured</Badge>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg text-gray-900 mb-1">{collection.name}</h3>
                                            <p className="text-sm text-gray-500">/{collection.slug}</p>
                                        </div>
                                        <Badge
                                            variant="outline"
                                            className={
                                                collection.status === "Published"
                                                    ? "bg-green-50 text-green-700 border-green-200"
                                                    : "bg-gray-50 text-gray-700 border-gray-200"
                                            }
                                        >
                                            {collection.status}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-4">{collection.products} products</p>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                                            <Eye className="w-4 h-4" />
                                            View
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                                            <Edit className="w-4 h-4" />
                                            Edit
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            <Trash2 className="w-4 h-4 text-red-600" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
