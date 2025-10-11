<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            // Add new columns for escrow flow and commission tracking
            $table->decimal('sale_price', 10, 2)->after('amount'); // Original product price
            $table->decimal('commission_amount', 10, 2)->default(0)->after('sale_price'); // 2% commission
            $table->decimal('seller_earnings', 10, 2)->default(0)->after('commission_amount'); // 98% seller receives
            $table->string('payment_proof_path')->nullable()->after('payment_method'); // Screenshot upload path
            $table->string('gcash_reference')->nullable()->after('payment_proof_path'); // GCash reference number
            $table->timestamp('shipped_at')->nullable()->after('gcash_reference'); // When seller marks as shipped
            $table->timestamp('delivered_at')->nullable()->after('shipped_at'); // When buyer confirms delivery
            $table->timestamp('released_at')->nullable()->after('delivered_at'); // When payment released to seller
            
            // Update status enum
            $table->enum('status', ['pending_payment', 'payment_submitted', 'payment_verified', 'shipped', 'delivered', 'completed', 'cancelled', 'refunded'])->default('pending_payment')->change();
            
            // Update payment_method enum
            $table->enum('payment_method', ['manual', 'gcash'])->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropColumn([
                'sale_price',
                'commission_amount', 
                'seller_earnings',
                'payment_proof_path',
                'gcash_reference',
                'shipped_at',
                'delivered_at',
                'released_at'
            ]);
            
            // Revert status enum
            $table->enum('status', ['pending', 'completed', 'cancelled', 'refunded'])->default('pending')->change();
            
            // Revert payment_method enum
            $table->enum('payment_method', ['cash', 'bank_transfer', 'digital_wallet'])->nullable()->change();
        });
    }
};
