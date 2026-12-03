<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('employee_salary_assignments', function (Blueprint $table) {
            $table->id();

            $table->foreignId('employee_id')
                ->constrained('employees')
                ->cascadeOnDelete();

            $table->foreignId('salary_structure_id')
                ->constrained('salary_structures')
                ->cascadeOnDelete();

            $table->date('effective_from');
            $table->date('effective_to')->nullable();

            $table->string('currency', 10)->default('LKR');
            $table->string('status')->default('active');

            $table->timestamps();
            $table->softDeletes();

            $table->index(
                ['employee_id', 'effective_from'],
                'employee_salary_assignments_employee_effective_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('employee_salary_assignments');
    }
};
