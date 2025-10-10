import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Edit, 
    Trash2, 
    Eye, 
    MoreVertical,
    Package,
    TrendingUp,
    Users,
    DollarSign,
    Star,
    Heart,
    Share2,
    Settings,
    BarChart3,
    Calendar,
    Tag,
    Image as ImageIcon,
    Grid3X3,
    List,
    Filter,
    Search
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    condition: string;
    size: string;
    brand: string;
    color: string;
    images: string[];
    views: number;
    status: string;
    is_featured: boolean;
    created_at: string;
    updated_at: string;
    category: {
        id: number;
        name: string;
    };
}

interface ShopStats {
    totalItems: number;
    activeItems: number;
    totalViews: number;
    totalValue: number;
}

interface Props {
    products: Product[];
    stats: ShopStats;
}

export default function ShopProfile({ products, stats }: Props) {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchTerm, setSearchTerm] = useState('');

    const conditionLabels = {
        new: 'Brand New',
        like_new: 'Like New',
        good: 'Good',
        fair: 'Fair',
        poor: 'Poor'
    };

    const conditionColors = {
        new: 'bg-green-100 text-green-800 border-green-200',
        like_new: 'bg-blue-100 text-blue-800 border-blue-200',
        good: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        fair: 'bg-orange-100 text-orange-800 border-orange-200',
        poor: 'bg-red-100 text-red-800 border-red-200'
    };

    const handleDelete = (productId: number) => {
        if (confirm('Are you sure you want to delete this item?')) {
            router.delete(`/shop-profile/${productId}`);
        }
    };

    const handleToggleStatus = (productId: number, currentStatus: string) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
        router.patch(`/shop-profile/${productId}`, { status: newStatus });
    };

    const formatPrice = (price: number) => {
        return `₱${price.toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    };

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AppLayout>
            <Head title="Shop Profile - Manage Your Items" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/30 dark:to-green-800/20">
                {/* Hero Header */}
                <div className="relative bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 overflow-hidden">
                    <div className="absolute inset-0 bg-black opacity-20"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="flex items-center justify-between">
                            <div className="text-white">
                                <h1 className="text-4xl font-bold mb-2">My Shop Profile</h1>
                                <p className="text-xl text-pink-100 mb-4">Manage your items and track your shop performance</p>
                                <div className="flex items-center space-x-6 text-sm">
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        <span>Member since {new Date().getFullYear()}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Star className="w-4 h-4 mr-2 text-yellow-300" />
                                        <span>5.0 Rating</span>
                                    </div>
                                </div>
                            </div>
                            <div className="hidden md:block">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                    <div className="text-center">
                                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <Package className="w-10 h-10 text-white" />
                                        </div>
                                        <p className="text-white font-semibold">Shop Status</p>
                                        <p className="text-pink-100 text-sm">Active Seller</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-xl">
                                        <Package className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Items</p>
                                        <p className="text-3xl font-bold text-gray-900">{stats.totalItems}</p>
                                        <p className="text-xs text-green-600">+2 this week</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-xl">
                                        <TrendingUp className="h-8 w-8 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Active Items</p>
                                        <p className="text-3xl font-bold text-gray-900">{stats.activeItems}</p>
                                        <p className="text-xs text-green-600">Live now</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-xl">
                                        <Eye className="h-8 w-8 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Views</p>
                                        <p className="text-3xl font-bold text-gray-900">{stats.totalViews}</p>
                                        <p className="text-xs text-purple-600">+12 today</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-yellow-100 rounded-xl">
                                        <DollarSign className="h-8 w-8 text-yellow-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Value</p>
                                        <p className="text-3xl font-bold text-gray-900">{formatPrice(stats.totalValue)}</p>
                                        <p className="text-xs text-yellow-600">Inventory value</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Action Bar */}
                    <Card className="bg-white shadow-lg border-0 mb-8">
                        <CardContent className="p-6">
                            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                                <div className="flex items-center space-x-4">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        <input
                                            type="text"
                                            placeholder="Search your items..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        />
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Filter className="w-4 h-4 mr-2" />
                                        Filter
                                    </Button>
                                </div>
                                
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                        <Button
                                            variant={viewMode === 'grid' ? 'default' : 'ghost'}
                                            size="sm"
                                            onClick={() => setViewMode('grid')}
                                            className="h-8 w-8 p-0"
                                        >
                                            <Grid3X3 className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant={viewMode === 'list' ? 'default' : 'ghost'}
                                            size="sm"
                                            onClick={() => setViewMode('list')}
                                            className="h-8 w-8 p-0"
                                        >
                                            <List className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    
                                    <Link href="/marketplace/create">
                                        <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-lg">
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add New Item
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Items Management */}
                    <Card className="bg-white shadow-lg border-0">
                        <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-2xl font-bold text-gray-900">Your Items</CardTitle>
                                    <CardDescription className="text-gray-600">
                                        Manage your listed items. You can edit, activate/deactivate, or delete them.
                                    </CardDescription>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-gray-500">
                                    <span>{filteredProducts.length} items</span>
                                    <span>•</span>
                                    <span>{products.filter(p => p.status === 'active').length} active</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {filteredProducts.length === 0 ? (
                                <div className="text-center py-16">
                                    <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Package className="h-12 w-12 text-pink-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No items yet</h3>
                                    <p className="text-gray-500 mb-6 max-w-md mx-auto">
                                        Start building your shop by adding your first item. Showcase your products to the community!
                                    </p>
                                    <Link href="/marketplace/create">
                                        <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-lg px-8 py-3">
                                            <Plus className="w-5 h-5 mr-2" />
                                            Add Your First Item
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className={viewMode === 'grid' 
                                    ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                                    : "space-y-4"
                                }>
                                    {filteredProducts.map((product) => (
                                        <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                                            <CardContent className="p-0">
                                                {/* Product Image */}
                                                <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                                                    {product.images && product.images.length > 0 ? (
                                                        <img 
                                                            src={`/storage/${product.images[0]}`} 
                                                            alt={product.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <div className="text-center">
                                                                <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                                                <p className="text-sm text-gray-500">No image</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    {/* Overlay with actions */}
                                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                        <div className="flex space-x-2">
                                                            <Button size="sm" className="bg-white/90 hover:bg-white text-gray-900">
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button size="sm" className="bg-white/90 hover:bg-white text-gray-900">
                                                                <Heart className="h-4 w-4" />
                                                            </Button>
                                                            <Button size="sm" className="bg-white/90 hover:bg-white text-gray-900">
                                                                <Share2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Status Badge */}
                                                    <div className="absolute top-3 left-3">
                                                        <Badge className={
                                                            product.status === 'active' 
                                                                ? 'bg-green-100 text-green-800 border-green-200 shadow-sm' 
                                                                : 'bg-gray-100 text-gray-800 border-gray-200 shadow-sm'
                                                        }>
                                                            {product.status}
                                                        </Badge>
                                                    </div>
                                                    
                                                    {/* Featured Badge */}
                                                    {product.is_featured && (
                                                        <Badge className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-sm">
                                                            <Star className="h-3 w-3 mr-1" />
                                                            Featured
                                                        </Badge>
                                                    )}
                                                </div>
                                                
                                                {/* Product Info */}
                                                <div className="p-5">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                                                            <Tag className="h-3 w-3 mr-1" />
                                                            {product.category.name}
                                                        </Badge>
                                                        <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                                                            <Eye className="h-3 w-3 mr-1" />
                                                            {product.views}
                                                        </div>
                                                    </div>
                                                    
                                                    <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-pink-600 transition-colors">
                                                        {product.title}
                                                    </h3>
                                                    
                                                    <div className="flex items-center justify-between mb-3">
                                                        <span className="text-xl font-bold text-pink-600">
                                                            {formatPrice(product.price)}
                                                        </span>
                                                        <Badge className={conditionColors[product.condition as keyof typeof conditionColors]}>
                                                            {conditionLabels[product.condition as keyof typeof conditionLabels]}
                                                        </Badge>
                                                    </div>
                                                    
                                                    <div className="text-xs text-gray-500 mb-4 space-y-1">
                                                        <div className="flex items-center">
                                                            <span className="font-medium">Size:</span>
                                                            <span className="ml-2">{product.size}</span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <span className="font-medium">Color:</span>
                                                            <span className="ml-2">{product.color || 'N/A'}</span>
                                                        </div>
                                                        {product.brand && (
                                                            <div className="flex items-center">
                                                                <span className="font-medium">Brand:</span>
                                                                <span className="ml-2">{product.brand}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    {/* Action Buttons */}
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            className="text-xs"
                                                            onClick={() => setSelectedProduct(product)}
                                                        >
                                                            <Eye className="h-3 w-3 mr-1" />
                                                            View
                                                        </Button>
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            className="text-xs"
                                                            onClick={() => router.get(`/shop-profile/${product.id}/edit`)}
                                                        >
                                                            <Edit className="h-3 w-3 mr-1" />
                                                            Edit
                                                        </Button>
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            className="text-xs"
                                                            onClick={() => handleToggleStatus(product.id, product.status)}
                                                        >
                                                            {product.status === 'active' ? 'Hide' : 'Show'}
                                                        </Button>
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            onClick={() => handleDelete(product.id)}
                                                            className="text-red-600 hover:text-red-700 hover:bg-red-50 text-xs"
                                                        >
                                                            <Trash2 className="h-3 w-3 mr-1" />
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}