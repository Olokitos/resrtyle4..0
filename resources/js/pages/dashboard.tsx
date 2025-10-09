import AppLayoutTemplate from '@/layouts/app/app-header-layout';
import { dashboard } from '@/routes';
import { edit } from '@/routes/profile';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { User, Shirt, Store, ArrowRight, Settings, ShoppingBag, Heart, RefreshCw } from 'lucide-react';
import { useAuthNavigation } from '@/hooks/use-auth-navigation';

import { Button } from '@/components/ui/button';

interface DashboardStats {
    wardrobeItems: number;
    outfitsCreated: number;
    itemsTraded: number;
}

interface DashboardProps {
    stats: DashboardStats;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ stats }: DashboardProps) {
    useAuthNavigation();
    const [isRefreshing, setIsRefreshing] = useState(false);

    const refreshStats = () => {
        setIsRefreshing(true);
        router.reload({ 
            only: ['stats'],
            onFinish: () => setIsRefreshing(false)
        });
    };

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
                <div className="flex h-full flex-1 flex-col gap-8 overflow-x-auto rounded-xl p-6">
                {/* Welcome Section */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                        Welcome to Restyle
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Transform your wardrobe, reduce waste, and discover sustainable fashion. 
                        Manage your profile, organize your wardrobe, and explore the marketplace.
                    </p>
                </div>

                {/* Main Action Buttons */}
                <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto w-full">
                    {/* Manage Profile Card */}
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="p-8 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                <User className="h-8 w-8 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                                Manage Profile
                            </h3>
                            <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                                Update your personal information, change password, and manage account settings.
                            </p>
                            <Link href={edit()}>
                                <Button className="w-full bg-green-600 hover:bg-green-700 text-white group-hover:scale-105 transition-transform duration-200">
                                    <Settings className="mr-2 h-4 w-4" />
                                    Manage Profile
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Manage Wardrobe Card */}
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="p-8 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
                                <Shirt className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                                Manage Wardrobe
                            </h3>
                            <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                                Organize your clothes, create outfits, and track your sustainable fashion journey.
                            </p>
                            <Link href="/wardrobe">
                                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white group-hover:scale-105 transition-transform duration-200">
                                    <Heart className="mr-2 h-4 w-4" />
                                    Manage Wardrobe
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Marketplace Card */}
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="p-8 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                <Store className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                                Marketplace
                            </h3>
                            <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                                Buy, sell, and trade sustainable fashion items with the Restyle community.
                            </p>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white group-hover:scale-105 transition-transform duration-200">
                                <ShoppingBag className="mr-2 h-4 w-4" />
                                Explore Marketplace
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Quick Stats Section */}
                <div className="max-w-4xl mx-auto w-full">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Your Sustainable Fashion Journey
                        </h2>
                        <Button
                            onClick={refreshStats}
                            variant="outline"
                            size="sm"
                            disabled={isRefreshing}
                            className="flex items-center gap-2"
                        >
                            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                            {isRefreshing ? 'Refreshing...' : 'Refresh Stats'}
                        </Button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-xl bg-white dark:bg-gray-800 p-6 border border-gray-200 dark:border-gray-600 text-center">
                            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">{stats.wardrobeItems}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Items in Wardrobe</div>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-gray-800 p-6 border border-gray-200 dark:border-gray-600 text-center">
                            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">{stats.outfitsCreated}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Outfits Created</div>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-gray-800 p-6 border border-gray-200 dark:border-gray-600 text-center">
                            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">{stats.itemsTraded}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Items Traded</div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="max-w-2xl mx-auto text-center">
                    <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                        Ready to start your sustainable fashion journey?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Begin by managing your profile, then explore your wardrobe and discover amazing items in our marketplace.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href={edit()}>
                            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                                Get Started
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className="border-gray-300 dark:border-gray-600">
                            Learn More
                        </Button>
                    </div>
                </div>
                </div>
            </div>
        </AppLayoutTemplate>
    );
}
