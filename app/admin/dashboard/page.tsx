import type { Metadata } from "next"
import Link from "next/link"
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
    Download,
    Filter,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    Eye,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Order Management - Admin - HoangLongCandy",
    description: "Manage customer orders and fulfillment",
    robots: "noindex, nofollow",
}

const orders = [
    {
        id: "ORD-2024-0342",
        customer: "Nguyễn Văn A",
        email: "nguyenvana@email.com",
        items: 3,
        total: 450000,
        status: "Completed",
        payment: "Paid",
        date: "2024-01-15 14:30",
    },
    {
        id: "ORD-2024-0341",
        customer: "Trần Thị B",
        email: "tranthib@email.com",
        items: 2,
        total: 320000,
        status: "Processing",
        payment: "Paid",
        date: "2024-01-15 11:20",
    },
    {
        id: "ORD-2024-0340",
        customer: "Lê Văn C",
        email: "levanc@email.com",
        items: 5,
        total: 890000,
        status: "Pending",
        payment: "Pending",
        date: "2024-01-14 16:45",
    },
    {
        id: "ORD-2024-0339",
        customer: "Phạm Thị D",
        email: "phamthid@email.com",
        items: 1,
        total: 220000,
        status: "Completed",
        payment: "Paid",
        date: "2024-01-14 09:15",
    },
    {
        id: "ORD-2024-0338",
        customer: "Hoàng Văn E",
        email: "hoangvane@email.com",
        items: 4,
        total: 560000,
        status: "Shipped",
        payment: "Paid",
        date: "2024-01-13 13:50",
    },
]

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: false },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: true },
    { icon: Users, label: "Customers", href: "/admin/customers", active: false },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

export default function AdminOrdersPage() {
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
                        <span className="text-gray-900 font-medium">Orders</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
                            <p className="text-gray-600">Track and manage customer orders and fulfillment</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button variant="outline" className="gap-2 bg-transparent">
                                <Filter className="w-4 h-4" />
                                Filter
                            </Button>
                            <Button variant="outline" className="gap-2 bg-transparent">
                                <Download className="w-4 h-4" />
                                Export
                            </Button>
                        </div>
                    </div>

                    {/* Filters */}
                    <Card className="p-4 mb-6">
                        <div className="flex items-center gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input placeholder="Search by order ID or customer..." className="pl-10" />
                            </div>

                            <Select defaultValue="all-status">
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="All Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all-status">All Status</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="processing">Processing</SelectItem>
                                    <SelectItem value="shipped">Shipped</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select defaultValue="all-payment">
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Payment Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all-payment">All Payment</SelectItem>
                                    <SelectItem value="paid">Paid</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="refunded">Refunded</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </Card>

                    {/* Orders Table */}
                    <Card>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b">
                                    <tr>
                                        <th className="w-12 px-4 py-3">
                                            <Checkbox />
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Order ID
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Customer
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Items
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Total
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Payment
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-4">
                                                <Checkbox />
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="font-mono text-sm font-medium text-gray-900">{order.id}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                                                    <p className="text-xs text-gray-500">{order.email}</p>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm text-gray-900">{order.items} items</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm font-medium text-gray-900">₫{order.total.toLocaleString()}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        order.status === "Completed"
                                                            ? "bg-green-50 text-green-700 border-green-200"
                                                            : order.status === "Shipped"
                                                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                                                : order.status === "Processing"
                                                                    ? "bg-purple-50 text-purple-700 border-purple-200"
                                                                    : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                    }
                                                >
                                                    {order.status}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-4">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        order.payment === "Paid"
                                                            ? "bg-green-50 text-green-700 border-green-200"
                                                            : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                    }
                                                >
                                                    {order.payment}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm text-gray-600">{order.date}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Button variant="ghost" size="icon">
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </div>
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
                                <span className="font-medium">128</span> results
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
