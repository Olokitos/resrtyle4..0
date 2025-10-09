import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { 
    Plus, 
    Search, 
    Filter, 
    Shirt, 
    Edit3, 
    Trash2, 
    ArrowLeft,
    Grid3X3,
    List,
    MoreVertical,
    Heart,
    Star,
    X
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Wardrobe',
        href: '/wardrobe',
    },
];

// Wardrobe data - starts empty
const categories = ['All', 'T-shirt', 'Short', 'Shoes', 'Underwear', 'Dress', 'Hat', 'Accessories'];
const colors = ['All', 'Black', 'White', 'Blue', 'Red', 'Green', 'Yellow', 'Pink', 'Purple', 'Brown', 'Gray'];

interface WardrobeItem {
    id: string;
    name: string;
    brand: string;
    category: string;
    color: string;
    styleNotes: string;
    dateAdded: string;
}

export default function Wardrobe() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedColor, setSelectedColor] = useState('All');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [wardrobeItems, setWardrobeItems] = useState<WardrobeItem[]>([]);
    const [isAddItemOpen, setIsAddItemOpen] = useState(false);
    const [newItem, setNewItem] = useState({
        name: '',
        brand: '',
        category: '',
        color: '',
        styleNotes: ''
    });

    // Filter items based on search and filters
    const filteredItems = wardrobeItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.styleNotes.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesColor = selectedColor === 'All' || item.color === selectedColor;
        
        return matchesSearch && matchesCategory && matchesColor;
    });

    // Handle adding new item
    const handleAddItem = () => {
        if (!newItem.name || !newItem.brand || !newItem.category || !newItem.color) {
            alert('Please fill in all required fields');
            return;
        }

        const item: WardrobeItem = {
            id: Date.now().toString(),
            name: newItem.name,
            brand: newItem.brand,
            category: newItem.category,
            color: newItem.color,
            styleNotes: newItem.styleNotes,
            dateAdded: new Date().toLocaleDateString()
        };

        setWardrobeItems(prev => [...prev, item]);
        setNewItem({ name: '', brand: '', category: '', color: '', styleNotes: '' });
        setIsAddItemOpen(false);
    };

    // Handle deleting item
    const handleDeleteItem = (id: string) => {
        setWardrobeItems(prev => prev.filter(item => item.id !== id));
    };

    const getColorBadgeVariant = (color: string) => {
        const colorMap: { [key: string]: string } = {
            'Black': 'secondary',
            'White': 'outline',
            'Blue': 'default',
            'Red': 'destructive',
            'Green': 'default',
            'Yellow': 'default',
            'Pink': 'default',
            'Purple': 'default',
            'Brown': 'default',
            'Gray': 'secondary'
        };
        return colorMap[color] || 'default';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Wardrobe" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
                <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link 
                            href={dashboard()}
                            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Back to Dashboard</span>
                        </Link>
                    </div>
                    <div className="text-center">
                        <div className="mx-auto w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                            <Shirt className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                        </div>
                    </div>
                </div>

                {/* Page Title */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">My Wardrobe</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Organize your sustainable fashion collection. Add, edit, and manage your clothing items to create amazing outfits.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{wardrobeItems.length}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Total Items</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{categories.length - 1}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{filteredItems.length}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Filtered Items</div>
                        </CardContent>
                    </Card>
                    <Card className="border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">0</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Outfits Created</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Controls Section */}
                <Card className="border-gray-200 dark:border-gray-700">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-xl">Manage Your Wardrobe</CardTitle>
                                <CardDescription>Add new items, search, and filter your collection</CardDescription>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Button
                                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setViewMode('grid')}
                                >
                                    <Grid3X3 className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant={viewMode === 'list' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setViewMode('list')}
                                >
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Add New Item Button */}
                        <div className="flex justify-start">
                            <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
                                <DialogTrigger asChild>
                                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add New Item
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[425px]">
                                    <DialogHeader>
                                        <DialogTitle>Add New Wardrobe Item</DialogTitle>
                                        <DialogDescription>
                                            Add a new item to your wardrobe collection. Fill in the details below.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="item-name">Item Name *</Label>
                                            <Input
                                                id="item-name"
                                                placeholder="e.g., Blue Cotton T-shirt"
                                                value={newItem.name}
                                                onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="item-brand">Brand *</Label>
                                            <Input
                                                id="item-brand"
                                                placeholder="e.g., Nike, Zara, H&M"
                                                value={newItem.brand}
                                                onChange={(e) => setNewItem(prev => ({ ...prev, brand: e.target.value }))}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="item-category">Category *</Label>
                                            <Select value={newItem.category} onValueChange={(value) => setNewItem(prev => ({ ...prev, category: value }))}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select category" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {categories.filter(cat => cat !== 'All').map((category) => (
                                                        <SelectItem key={category} value={category}>
                                                            {category}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="item-color">Color *</Label>
                                            <Select value={newItem.color} onValueChange={(value) => setNewItem(prev => ({ ...prev, color: value }))}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select color" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {colors.filter(color => color !== 'All').map((color) => (
                                                        <SelectItem key={color} value={color}>
                                                            {color}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="item-notes">Style Notes</Label>
                                            <Textarea
                                                id="item-notes"
                                                placeholder="Any additional notes about this item..."
                                                value={newItem.styleNotes}
                                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewItem(prev => ({ ...prev, styleNotes: e.target.value }))}
                                                rows={3}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end space-x-2">
                                        <Button variant="outline" onClick={() => setIsAddItemOpen(false)}>
                                            Cancel
                                        </Button>
                                        <Button onClick={handleAddItem} className="bg-purple-600 hover:bg-purple-700">
                                            Add Item
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                        {/* Search and Filters */}
                        <div className="grid gap-4 md:grid-cols-3">
                            {/* Search Items */}
                            <div className="space-y-2">
                                <Label htmlFor="search" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Search Items
                                </Label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="search"
                                        placeholder="Search by name, brand, or notes..."
                                        className="pl-10"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        maxLength={50}
                                    />
                                </div>
                            </div>

                            {/* Category Dropdown */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Category
                                </Label>
                                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem key={category} value={category}>
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Color Dropdown */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Color
                                </Label>
                                <Select value={selectedColor} onValueChange={setSelectedColor}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {colors.map((color) => (
                                            <SelectItem key={color} value={color}>
                                                {color}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Items Display */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Your Items ({filteredItems.length})
                        </h2>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            {searchTerm && `Searching for "${searchTerm}"`}
                        </div>
                    </div>

                    {filteredItems.length === 0 ? (
                        <Card className="border-gray-200 dark:border-gray-700">
                            <CardContent className="p-12 text-center">
                                <Shirt className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                    No items found
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    {searchTerm || selectedCategory !== 'All' || selectedColor !== 'All'
                                        ? 'Try adjusting your search or filters'
                                        : 'Start building your wardrobe by adding your first item'
                                    }
                                </p>
                                <Button 
                                    className="bg-purple-600 hover:bg-purple-700 text-white"
                                    onClick={() => setIsAddItemOpen(true)}
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add Your First Item
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className={viewMode === 'grid' 
                            ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                            : 'space-y-4'
                        }>
                            {filteredItems.map((item) => (
                                <Card key={item.id} className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg line-clamp-1" title={item.name}>
                                                    {item.name}
                                                </CardTitle>
                                                <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
                                                    {item.brand}
                                                </CardDescription>
                                            </div>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="sm">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <Edit3 className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        className="text-red-600"
                                                        onClick={() => handleDeleteItem(item.id)}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {/* Item Image Placeholder */}
                                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                                            <Shirt className="h-12 w-12 text-gray-400" />
                                        </div>

                                        {/* Item Details */}
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</span>
                                                <span className="text-sm text-gray-900 dark:text-white">{item.category}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Added</span>
                                                <span className="text-sm text-gray-900 dark:text-white">{item.dateAdded}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Color</span>
                                                <Badge variant={getColorBadgeVariant(item.color) as any}>
                                                    {item.color}
                                                </Badge>
                                            </div>
                                            {item.styleNotes && (
                                                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Style Notes</span>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2" title={item.styleNotes}>
                                                        {item.styleNotes}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex space-x-2 pt-3">
                                            <Button variant="outline" size="sm" className="flex-1">
                                                <Edit3 className="mr-2 h-4 w-4" />
                                                Edit
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm" 
                                                className="flex-1 text-red-600 hover:text-red-700"
                                                onClick={() => handleDeleteItem(item.id)}
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
                </div>
            </div>
        </AppLayout>
    );
}
