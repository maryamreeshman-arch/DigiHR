<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('salary_structure_components', function (Blueprint $table) {
            $table->id();

            $table->foreignId('salary_structure_id')
                ->constrained('salary_structures')
                ->cascadeOnDelete();

            $table->foreignId('salary_component_id')
                ->constrained('salary_components')
                ->cascadeOnDelete();

            $table->decimal('fixed_amount', 15, 2)->nullable();
            $table->decimal('percentage', 8, 2)->nullable();
            $table->text('formula')->nullable();

            $table->integer('sequence')->default(0);

            $table->timestamps();

            $table->unique(
                ['salary_structure_id', 'salary_component_id'],
                'salary_structure_components_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salary_structure_components');
    }
};
