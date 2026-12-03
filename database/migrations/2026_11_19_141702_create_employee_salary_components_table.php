<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('employee_salary_components', function (Blueprint $table) {
            $table->id();

            $table->foreignId('employee_salary_assignment_id')
                ->constrained('employee_salary_assignments')
                ->cascadeOnDelete();

            $table->foreignId('salary_component_id')
                ->constrained('salary_components')
                ->cascadeOnDelete();

            $table->decimal('amount', 15, 2)->nullable();
            $table->decimal('percentage', 8, 2)->nullable();
            $table->text('formula')->nullable();

            $table->date('effective_from');
            $table->date('effective_to')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index(
                ['employee_salary_assignment_id', 'salary_component_id'],
                'employee_salary_components_assignment_component_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('employee_salary_components');
    }
};
