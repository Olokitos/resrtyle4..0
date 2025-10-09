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

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        // Get wardrobe statistics
        $wardrobeCount = \App\Models\WardrobeItem::where('user_id', auth()->id())->count();
        
        // For now, we'll set outfits and trades to 0 since we don't have those features yet
        $outfitsCreated = 0; // TODO: Implement outfits feature
        $itemsTraded = 0; // TODO: Implement marketplace feature
        
        return Inertia::render('dashboard', [
            'stats' => [
                'wardrobeItems' => $wardrobeCount,
                'outfitsCreated' => $outfitsCreated,
                'itemsTraded' => $itemsTraded,
            ]
        ]);
    })->name('dashboard');
    
    Route::resource('wardrobe', App\Http\Controllers\WardrobeController::class);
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
