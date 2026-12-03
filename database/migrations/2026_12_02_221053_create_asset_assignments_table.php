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
    Schema::create('asset_assignments', function (Blueprint $table) {
        $table->id();

        $table->foreignId('asset_id')
            ->constrained('assets')
            ->cascadeOnDelete();

        $table->foreignId('employee_id')
            ->constrained('employees')
            ->cascadeOnDelete();

        $table->date('assigned_date');
        $table->date('returned_date')->nullable();

        $table->string('condition_out')->nullable();
        $table->string('condition_in')->nullable();

        $table->enum('status', [
            'assigned',
            'returned',
        ])->default('assigned');

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('asset_assignments');
    }
};
