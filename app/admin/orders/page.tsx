import type { Metadata } from "next"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    FolderOpen,
    FileText,
    BarChart3,
    Settings,
    TrendingUp,
    TrendingDown,
    DollarSign,
    ShoppingBag,
    UserPlus,
    ArrowUpRight,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Dashboard - Admin - HoangLongCandy",
    description: "Overview of your business metrics and performance",
    robots: "noindex, nofollow",
}

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: true },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
    { icon: Users, label: "Customers", href: "/admin/customers", active: false },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

const stats = [
    {
        label: "Total Revenue",
        value: "₫45,250,000",
        change: "+12.5%",
        trend: "up",
        icon: DollarSign,
        bgColor: "bg-green-50",
        iconColor: "text-green-600",
    },
    {
        label: "Total Orders",
        value: "342",
        change: "+8.2%",
        trend: "up",
        icon: ShoppingBag,
        bgColor: "bg-blue-50",
        iconColor: "text-blue-600",
    },
    {
        label: "Products Sold",
        value: "1,248",
        change: "+23.1%",
        trend: "up",
        icon: Package,
        bgColor: "bg-purple-50",
        iconColor: "text-purple-600",
    },
    {
        label: "New Customers",
        value: "89",
        change: "-3.2%",
        trend: "down",
        icon: UserPlus,
        bgColor: "bg-orange-50",
        iconColor: "text-orange-600",
    },
]

const recentOrders = [
    { id: "ORD-2024-0342", customer: "Nguyễn Văn A", amount: 450000, status: "Completed", date: "2024-01-15" },
    { id: "ORD-2024-0341", customer: "Trần Thị B", amount: 320000, status: "Processing", date: "2024-01-15" },
    { id: "ORD-2024-0340", customer: "Lê Văn C", amount: 890000, status: "Pending", date: "2024-01-14" },
    { id: "ORD-2024-0339", customer: "Phạm Thị D", amount: 220000, status: "Completed", date: "2024-01-14" },
    { id: "ORD-2024-0338", customer: "Hoàng Văn E", amount: 560000, status: "Completed", date: "2024-01-13" },
]

const topProducts = [
    { name: "Bánh Đậu Xanh", sales: 234, revenue: 10530000 },
    { name: "Kẹo Dừa Bến Tre", sales: 189, revenue: 6048000 },
    { name: "Mè Xửng Huế", sales: 156, revenue: 4368000 },
    { name: "Hạt Sen Sấy", sales: 98, revenue: 11760000 },
]

export default function AdminDashboardPage() {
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
                        <span className="text-gray-900 font-medium">Dashboard</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
                        <p className="text-gray-600">Monitor your business performance and key metrics</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat) => {
                            const Icon = stat.icon
                            const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown
                            return (
                                <Card key={stat.label} className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                                            <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                                        </div>
                                        <div
                                            className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"
                                                }`}
                                        >
                                            <TrendIcon className="w-4 h-4" />
                                            {stat.change}
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                </Card>
                            )
                        })}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Recent Orders */}
                        <Card className="lg:col-span-2">
                            <div className="p-6 border-b flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                                <Button variant="ghost" size="sm" className="gap-1 text-red-600 hover:text-red-700">
                                    View All
                                    <ArrowUpRight className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="divide-y">
                                {recentOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <p className="font-medium text-sm text-gray-900 mb-1">{order.id}</p>
                                            <p className="text-sm text-gray-600">{order.customer}</p>
                                        </div>
                                        <div className="text-right mr-6">
                                            <p className="font-medium text-sm text-gray-900">₫{order.amount.toLocaleString()}</p>
                                            <p className="text-xs text-gray-500">{order.date}</p>
                                        </div>
                                        <div>
                                            <span
                                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${order.status === "Completed"
                                                        ? "bg-green-50 text-green-700"
                                                        : order.status === "Processing"
                                                            ? "bg-blue-50 text-blue-700"
                                                            : "bg-yellow-50 text-yellow-700"
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Top Products */}
                        <Card>
                            <div className="p-6 border-b">
                                <h2 className="text-lg font-semibold text-gray-900">Top Products</h2>
                            </div>
                            <div className="p-6 space-y-4">
                                {topProducts.map((product, index) => (
                                    <div key={product.name}>
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm font-medium text-gray-900">{product.name}</p>
                                            <p className="text-xs text-gray-500">{product.sales} sold</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                                                    style={{ width: `${(product.sales / 250) * 100}%` }}
                                                />
                                            </div>
                                            <p className="text-sm font-medium text-gray-900 min-w-[90px] text-right">
                                                ₫{(product.revenue / 1000000).toFixed(1)}M
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}
