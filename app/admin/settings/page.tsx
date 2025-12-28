import type { Metadata } from "next"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    FolderOpen,
    FileText,
    BarChart3,
    Settings,
    Store,
    Globe,
    Bell,
    Shield,
    CreditCard,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Settings - Admin - HoangLongCandy",
    description: "Configure your store settings and preferences",
    robots: "noindex, nofollow",
}

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: false },
    { icon: Package, label: "Products", href: "/admin", active: false },
    { icon: ShoppingCart, label: "Orders", href: "/admin/orders", active: false },
    { icon: Users, label: "Customers", href: "/admin/customers", active: false },
    { icon: FolderOpen, label: "Collections", href: "/admin/collections", active: false },
    { icon: FileText, label: "SEO Articles", href: "/admin/blog", active: false },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics", active: false },
]

export default function AdminSettingsPage() {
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
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-red-50 text-red-600 transition-colors"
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
                        <span className="text-gray-900 font-medium">Settings</span>
                    </div>
                </div>

                <div className="p-8">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
                        <p className="text-gray-600">Configure your store settings and preferences</p>
                    </div>

                    <Tabs defaultValue="general" className="space-y-6">
                        <TabsList className="bg-white border">
                            <TabsTrigger value="general" className="gap-2">
                                <Store className="w-4 h-4" />
                                General
                            </TabsTrigger>
                            <TabsTrigger value="seo" className="gap-2">
                                <Globe className="w-4 h-4" />
                                SEO
                            </TabsTrigger>
                            <TabsTrigger value="notifications" className="gap-2">
                                <Bell className="w-4 h-4" />
                                Notifications
                            </TabsTrigger>
                            <TabsTrigger value="security" className="gap-2">
                                <Shield className="w-4 h-4" />
                                Security
                            </TabsTrigger>
                            <TabsTrigger value="payment" className="gap-2">
                                <CreditCard className="w-4 h-4" />
                                Payment
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="general" className="space-y-6">
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Store Information</h2>
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="store-name">Store Name</Label>
                                        <Input id="store-name" defaultValue="HoangLongCandy" />
                                    </div>
                                    <div>
                                        <Label htmlFor="store-email">Contact Email</Label>
                                        <Input id="store-email" type="email" defaultValue="contact@hoanglongcandy.com" />
                                    </div>
                                    <div>
                                        <Label htmlFor="store-phone">Phone Number</Label>
                                        <Input id="store-phone" defaultValue="+84 901 234 567" />
                                    </div>
                                    <div>
                                        <Label htmlFor="store-address">Address</Label>
                                        <Textarea id="store-address" defaultValue="123 Nguyễn Huệ, District 1, Ho Chi Minh City" />
                                    </div>
                                    <Button className="bg-red-600 hover:bg-red-700">Save Changes</Button>
                                </div>
                            </Card>
                        </TabsContent>

                        <TabsContent value="seo" className="space-y-6">
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">SEO Settings</h2>
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="meta-title">Meta Title</Label>
                                        <Input
                                            id="meta-title"
                                            defaultValue="HoangLongCandy - Vietnamese Traditional Sweets"
                                            maxLength={60}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
                                    </div>
                                    <div>
                                        <Label htmlFor="meta-description">Meta Description</Label>
                                        <Textarea
                                            id="meta-description"
                                            defaultValue="Authentic Vietnamese traditional sweets. From mooncakes to coconut candy, discover the rich heritage of Vietnam through its beloved delicacies."
                                            maxLength={160}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
                                    </div>
                                    <div>
                                        <Label htmlFor="keywords">Keywords</Label>
                                        <Input
                                            id="keywords"
                                            defaultValue="Vietnamese sweets, traditional candy, mooncakes, banh dau xanh, coconut candy"
                                        />
                                    </div>
                                    <Button className="bg-red-600 hover:bg-red-700">Save SEO Settings</Button>
                                </div>
                            </Card>
                        </TabsContent>

                        <TabsContent value="notifications" className="space-y-6">
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h2>
                                <div className="space-y-4">
                                    <p className="text-sm text-gray-600">Email notifications configuration will be added here.</p>
                                    <Button className="bg-red-600 hover:bg-red-700">Save Notification Settings</Button>
                                </div>
                            </Card>
                        </TabsContent>

                        <TabsContent value="security" className="space-y-6">
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h2>
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="current-password">Current Password</Label>
                                        <Input id="current-password" type="password" />
                                    </div>
                                    <div>
                                        <Label htmlFor="new-password">New Password</Label>
                                        <Input id="new-password" type="password" />
                                    </div>
                                    <div>
                                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                                        <Input id="confirm-password" type="password" />
                                    </div>
                                    <Button className="bg-red-600 hover:bg-red-700">Update Password</Button>
                                </div>
                            </Card>
                        </TabsContent>

                        <TabsContent value="payment" className="space-y-6">
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Settings</h2>
                                <div className="space-y-4">
                                    <p className="text-sm text-gray-600">Payment gateway configuration will be added here.</p>
                                    <Button className="bg-red-600 hover:bg-red-700">Save Payment Settings</Button>
                                </div>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    )
}
