import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { 
    Users, 
    UserCheck, 
    UserX, 
    Shield, 
    Settings, 
    BarChart3,
    ArrowLeft,
    Crown,
    Activity,
    TrendingUp
} from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
    },
];

export default function AdminDashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/30 dark:to-green-800/20">
                <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link 
                            href="/dashboard"
                            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Back to Dashboard</span>
                        </Link>
                    </div>
                    <div className="text-center">
                        <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                            <Crown className="h-8 w-8 text-red-600 dark:text-red-400" />
                        </div>
                    </div>
                </div>

                {/* Page Title */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Manage users, monitor system activity, and oversee the Restyle platform. 
                        You have full administrative privileges to manage user accounts and system settings.
                    </p>
                </div>

                {/* Admin Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">0</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600 dark:text-green-400">0</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Active Users</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">0</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">New This Week</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">0</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Items in Wardrobes</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Admin Actions */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* User Management */}
                    <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl text-gray-900 dark:text-white">User Management</CardTitle>
                                    <CardDescription>Manage user accounts and permissions</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                View, edit, and manage user accounts. Update user information, reset passwords, and delete accounts.
                            </p>
                            <div className="space-y-2">
                                <Link href="/admin/users">
                                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                        <Users className="mr-2 h-4 w-4" />
                                        Manage Users
                                    </Button>
                                </Link>
                                <Link href="/admin/users/create">
                                    <Button variant="outline" className="w-full">
                                        <UserCheck className="mr-2 h-4 w-4" />
                                        Create User
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* System Settings */}
                    <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <Settings className="h-5 w-5 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl text-gray-900 dark:text-white">System Settings</CardTitle>
                                    <CardDescription>Configure platform settings</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Manage system-wide settings, configure platform options, and monitor system health.
                            </p>
                            <div className="space-y-2">
                                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                                    <Settings className="mr-2 h-4 w-4" />
                                    System Settings
                                </Button>
                                <Button variant="outline" className="w-full">
                                    <BarChart3 className="mr-2 h-4 w-4" />
                                    View Analytics
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <Card className="border-gray-200 dark:border-gray-700">
                    <CardHeader>
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                <Activity className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">Recent Activity</CardTitle>
                                <CardDescription>Latest system and user activity</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="text-center py-8">
                                <Activity className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                    No recent activity
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Activity will appear here as users interact with the platform.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-gray-200 dark:border-gray-700">
                    <CardHeader>
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">Quick Actions</CardTitle>
                                <CardDescription>Common administrative tasks</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                            <Button variant="outline" className="h-20 flex-col">
                                <UserCheck className="h-6 w-6 mb-2" />
                                <span className="text-sm">Verify Users</span>
                            </Button>
                            <Button variant="outline" className="h-20 flex-col">
                                <Shield className="h-6 w-6 mb-2" />
                                <span className="text-sm">Security Audit</span>
                            </Button>
                            <Button variant="outline" className="h-20 flex-col">
                                <BarChart3 className="h-6 w-6 mb-2" />
                                <span className="text-sm">Generate Report</span>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
                </div>
            </div>
        </AppLayout>
    );
}
