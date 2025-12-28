import type { Metadata } from "next"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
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
    UserPlus,
    Mail,
    Phone,
    ChevronLeft,
    ChevronRight,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Customer Management - Admin - HoangLongCandy",
    description: "Manage customer accounts and relationships",
    robots: "noindex, nofollow",
}

const customers = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        email: "nguyenvana@email.com",
        phone: "+84 901 234 567",
        orders: 12,
        spent: 5420000,
        joined: "2023-08-15",
        status: "Active",
    },
    {
        id: 2,
        name: "Trần Thị B",
        email: "tranthib@email.com",
        phone: "+84 912 345 678",
        orders: 8,
        spent: 3280000,
        joined: "2023-09-22",
        status: "Active",
    },
    {
        id: 3,
        name: "Lê Văn C",
        email: "levanc@email.com",
        phone: "+84 923 456 789",
        orders: 15,
        spent: 7890000,
        joined: "2023-07-10",
        status: "VIP",
    },
    {
        id: 4,
        name: "Phạm Thị D",
        email: "phamthid@email.com",
        phone: "+84 934 567 890",
        orders: 3,
        spent: 920000,
        joined: "2023-12-05",
        status: "Active",
    },
    {
        id: 5,
        name: "Hoàng Văn E",
        email: "hoangvane@email.com",
        phone: "+84 945 678 901",
        orders: 0,
        spent: 0,
        joined: "2024-01-12",
        status: "Inactive",
    },
]

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: false },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
    { icon: Users, label: "Customers", href: "/admin/customers", active: true },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

export default function AdminCustomersPage() {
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
                        <span className="text-gray-900 font-medium">Customers</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Customer Management</h1>
                            <p className="text-gray-600">View and manage customer accounts and relationships</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button variant="outline" className="gap-2 bg-transparent">
                                <Download className="w-4 h-4" />
                                Export
                            </Button>
                            <Button className="bg-red-600 hover:bg-red-700 gap-2">
                                <UserPlus className="w-4 h-4" />
                                Add Customer
                            </Button>
                        </div>
                    </div>

                    {/* Search */}
                    <Card className="p-4 mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input placeholder="Search by name, email, or phone..." className="pl-10" />
                        </div>
                    </Card>

                    {/* Customer Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <Card className="p-6">
                            <p className="text-sm text-gray-600 mb-1">Total Customers</p>
                            <p className="text-2xl font-bold text-gray-900">1,248</p>
                        </Card>
                        <Card className="p-6">
                            <p className="text-sm text-gray-600 mb-1">Active Customers</p>
                            <p className="text-2xl font-bold text-gray-900">892</p>
                        </Card>
                        <Card className="p-6">
                            <p className="text-sm text-gray-600 mb-1">VIP Customers</p>
                            <p className="text-2xl font-bold text-gray-900">156</p>
                        </Card>
                        <Card className="p-6">
                            <p className="text-sm text-gray-600 mb-1">New This Month</p>
                            <p className="text-2xl font-bold text-gray-900">89</p>
                        </Card>
                    </div>

                    {/* Customers Table */}
                    <Card>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b">
                                    <tr>
                                        <th className="w-12 px-4 py-3">
                                            <Checkbox />
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Customer
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Contact
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Orders
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Total Spent
                                        </th>
                                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            Joined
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
                                    {customers.map((customer) => (
                                        <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-4">
                                                <Checkbox />
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-white text-sm font-bold">
                                                            {customer.name.split(" ").pop()?.charAt(0)}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-sm text-gray-900">{customer.name}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Mail className="w-3 h-3" />
                                                        {customer.email}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Phone className="w-3 h-3" />
                                                        {customer.phone}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm text-gray-900">{customer.orders}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm font-medium text-gray-900">₫{customer.spent.toLocaleString()}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="text-sm text-gray-600">{customer.joined}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        customer.status === "VIP"
                                                            ? "bg-purple-50 text-purple-700 border-purple-200"
                                                            : customer.status === "Active"
                                                                ? "bg-green-50 text-green-700 border-green-200"
                                                                : "bg-gray-50 text-gray-700 border-gray-200"
                                                    }
                                                >
                                                    {customer.status}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-4">
                                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                                    View Details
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
                                <span className="font-medium">1,248</span> results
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
