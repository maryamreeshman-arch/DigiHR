<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payroll_line_items', function (Blueprint $table) {
            $table->id();

            $table->foreignId('payroll_employee_id')
                ->constrained('payroll_employees')
                ->cascadeOnDelete();

            $table->foreignId('salary_component_id')
                ->nullable()
                ->constrained('salary_components')
                ->nullOnDelete();

            $table->string('component_code', 50);
            $table->string('component_name');

            $table->string('category', 50);

            $table->decimal('quantity', 12, 2)->nullable();
            $table->decimal('rate', 15, 2)->nullable();
            $table->decimal('amount', 15, 2)->default(0);

            $table->text('calculation_reference')->nullable();

            $table->timestamps();

            $table->index(
                ['payroll_employee_id', 'category'],
                'payroll_line_items_employee_category_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payroll_line_items');
    }
};
