<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // If user is authenticated, redirect to dashboard
    if (auth()->check()) {
        return redirect()->route('dashboard');
    }
    
    return Inertia::render('welcome');
})->name('home');

Route::get('/terms-of-service', function () {
    return Inertia::render('terms-of-service');
})->name('terms-of-service');

Route::get('/privacy-policy', function () {
    return Inertia::render('privacy-policy');
})->name('privacy-policy');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        // Get wardrobe statistics
        $wardrobeCount = \App\Models\WardrobeItem::where('user_id', auth()->id())->count();
        
        // For now, we'll set outfits and trades to 0 since we don't have those features yet
        $outfitsCreated = 0; // TODO: Implement outfits feature
        $itemsTraded = 0; // TODO: Implement marketplace feature
        
        // Get marketplace statistics
        $marketplaceStats = [
            'totalProducts' => \App\Models\Product::where('status', 'active')->count(),
            'totalCategories' => \App\Models\Category::where('is_active', true)->count(),
            'featuredProducts' => \App\Models\Product::where('status', 'active')->where('is_featured', true)->count(),
            'recentProducts' => \App\Models\Product::where('status', 'active')->where('created_at', '>=', now()->subDays(7))->count(),
        ];
        
        return Inertia::render('dashboard', [
            'stats' => [
                'wardrobeItems' => $wardrobeCount,
                'outfitsCreated' => $outfitsCreated,
                'itemsTraded' => $itemsTraded,
                'marketplaceStats' => $marketplaceStats,
            ]
        ]);
    })->name('dashboard');
    
    Route::resource('wardrobe', App\Http\Controllers\WardrobeController::class);
    Route::resource('marketplace', App\Http\Controllers\MarketplaceController::class)->except(['show']);
    Route::get('marketplace/{product}', [App\Http\Controllers\MarketplaceController::class, 'show'])->name('marketplace.show');
    Route::get('marketplace/create', [App\Http\Controllers\MarketplaceController::class, 'create'])->name('marketplace.create');
    
    // Shop Profile Routes
    Route::get('shop-profile', [App\Http\Controllers\ShopProfileController::class, 'index'])->name('shop-profile.index');
    Route::get('shop-profile/{product}/edit', [App\Http\Controllers\ShopProfileController::class, 'edit'])->name('shop-profile.edit');
    Route::patch('shop-profile/{product}', [App\Http\Controllers\ShopProfileController::class, 'update'])->name('shop-profile.update');
    Route::delete('shop-profile/{product}', [App\Http\Controllers\ShopProfileController::class, 'destroy'])->name('shop-profile.destroy');
    Route::patch('shop-profile/{product}/toggle-status', [App\Http\Controllers\ShopProfileController::class, 'toggleStatus'])->name('shop-profile.toggle-status');
    
    // Message Routes
    Route::get('messages', [App\Http\Controllers\MessageController::class, 'index'])->name('messages.index');
    Route::get('messages/{conversation}', [App\Http\Controllers\MessageController::class, 'show'])->name('messages.show');
    Route::post('messages/start', [App\Http\Controllers\MessageController::class, 'start'])->name('messages.start');
    Route::post('messages/{conversation}', [App\Http\Controllers\MessageController::class, 'store'])->name('messages.store');
    Route::get('messages/conversation/get', [App\Http\Controllers\MessageController::class, 'getConversation'])->name('messages.get-conversation');
    
    // Debug route for testing
    Route::get('debug/product/{id}', function($id) {
        $product = \App\Models\Product::with(['user', 'category'])->find($id);
        if (!$product) {
            return response()->json(['error' => 'Product not found']);
        }
        return response()->json([
            'id' => $product->id,
            'title' => $product->title,
            'user' => $product->user ? $product->user->name : 'No user',
            'category' => $product->category ? $product->category->name : 'No category',
            'has_user' => $product->user ? true : false,
            'has_category' => $product->category ? true : false,
        ]);
    });
});

// Admin routes
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('admin/dashboard');
    })->name('dashboard');
    
    Route::resource('users', App\Http\Controllers\Admin\UserController::class);
    Route::post('users/{user}/reset-password', [App\Http\Controllers\Admin\UserController::class, 'resetPassword'])->name('users.reset-password');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
