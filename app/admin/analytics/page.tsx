import type { Metadata } from "next"
import Link from "next/link"
import { Card } from "@/components/ui/card"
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
    TrendingUp,
    DollarSign,
    Eye,
    Calendar,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Analytics - Admin - HoangLongCandy",
    description: "View business analytics and insights",
    robots: "noindex, nofollow",
}

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: false },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
    { icon: Users, label: "Customers", href: "/admin/customers", active: false },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: true },
]

const topPages = [
    { page: "/shop", views: 12453, bounce: "42.3%", avgTime: "3:24" },
    { page: "/banh-dau-xanh", views: 8921, bounce: "35.1%", avgTime: "4:12" },
    { page: "/gift-combos", views: 6734, bounce: "38.7%", avgTime: "2:48" },
    { page: "/blog/making-mooncakes", views: 5612, bounce: "28.9%", avgTime: "5:36" },
    { page: "/", views: 4893, bounce: "45.2%", avgTime: "2:15" },
]

const trafficSources = [
    { source: "Organic Search", visitors: 15234, percentage: 42 },
    { source: "Direct", visitors: 9821, percentage: 27 },
    { source: "Social Media", visitors: 6543, percentage: 18 },
    { source: "Referral", visitors: 3456, percentage: 10 },
    { source: "Email", visitors: 1098, percentage: 3 },
]

export default function AdminAnalyticsPage() {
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
                        <span className="text-gray-900 font-medium">Analytics</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Insights</h1>
                            <p className="text-gray-600">Monitor your website traffic and user behavior</p>
                        </div>

                        <Select defaultValue="30days">
                            <SelectTrigger className="w-48">
                                <Calendar className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Select period" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="7days">Last 7 days</SelectItem>
                                <SelectItem value="30days">Last 30 days</SelectItem>
                                <SelectItem value="90days">Last 90 days</SelectItem>
                                <SelectItem value="year">Last year</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <Card className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                                    <Eye className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                                    <TrendingUp className="w-4 h-4" />
                                    +12.5%
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">Page Views</p>
                            <p className="text-2xl font-bold text-gray-900">156,342</p>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                                    <Users className="w-6 h-6 text-purple-600" />
                                </div>
                                <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                                    <TrendingUp className="w-4 h-4" />
                                    +8.2%
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">Unique Visitors</p>
                            <p className="text-2xl font-bold text-gray-900">42,891</p>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                                    <DollarSign className="w-6 h-6 text-green-600" />
                                </div>
                                <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                                    <TrendingUp className="w-4 h-4" />
                                    +15.7%
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
                            <p className="text-2xl font-bold text-gray-900">3.24%</p>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                                    <BarChart3 className="w-6 h-6 text-orange-600" />
                                </div>
                                <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                                    <TrendingUp className="w-4 h-4" />
                                    +6.3%
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">Avg. Session</p>
                            <p className="text-2xl font-bold text-gray-900">3:42</p>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Top Pages */}
                        <Card>
                            <div className="p-6 border-b">
                                <h2 className="text-lg font-semibold text-gray-900">Top Pages</h2>
                            </div>
                            <div className="divide-y">
                                {topPages.map((page, index) => (
                                    <div key={page.page} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-3 flex-1">
                                                <span className="text-sm font-bold text-gray-400">#{index + 1}</span>
                                                <span className="text-sm font-medium text-gray-900 font-mono">{page.page}</span>
                                            </div>
                                            <span className="text-sm font-bold text-gray-900">{page.views.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs text-gray-600 ml-8">
                                            <span>Bounce: {page.bounce}</span>
                                            <span>Avg. Time: {page.avgTime}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Traffic Sources */}
                        <Card>
                            <div className="p-6 border-b">
                                <h2 className="text-lg font-semibold text-gray-900">Traffic Sources</h2>
                            </div>
                            <div className="p-6 space-y-5">
                                {trafficSources.map((source) => (
                                    <div key={source.source}>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-900">{source.source}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm text-gray-600">{source.visitors.toLocaleString()}</span>
                                                <span className="text-sm font-medium text-gray-900 min-w-[40px] text-right">
                                                    {source.percentage}%
                                                </span>
                                            </div>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                                                style={{ width: `${source.percentage}%` }}
                                            />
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
