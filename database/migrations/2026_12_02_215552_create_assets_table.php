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
    Schema::create('assets', function (Blueprint $table) {
        $table->id();

        $table->foreignId('tenant_id')
            ->constrained()
            ->cascadeOnDelete();

        $table->foreignId('asset_category_id')
            ->constrained('asset_categories')
            ->cascadeOnDelete();

        $table->string('asset_no');
        $table->string('name');
        $table->string('serial_no')->nullable();

        $table->date('purchase_date')->nullable();
        $table->decimal('purchase_cost', 12, 2)->nullable();
        $table->date('warranty_expiry')->nullable();

        $table->enum('status', [
            'available',
            'assigned',
            'maintenance',
            'retired',
        ])->default('available');

        $table->timestamps();

        $table->unique(['tenant_id', 'asset_no']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assets');
    }
};
