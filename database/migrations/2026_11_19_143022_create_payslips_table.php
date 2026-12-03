<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payslips', function (Blueprint $table) {
            $table->id();

            $table->foreignId('payroll_employee_id')
                ->constrained('payroll_employees')
                ->cascadeOnDelete();

            $table->foreignId('employee_id')
                ->constrained('employees')
                ->cascadeOnDelete();

            $table->string('payslip_no', 100)->unique();

            $table->string('file_path')->nullable();

            $table->timestamp('generated_at')->nullable();
            $table->timestamp('published_at')->nullable();

            $table->string('status')->default('generated');

            $table->timestamps();
            $table->softDeletes();

            $table->index(
                ['employee_id', 'published_at'],
                'payslips_employee_published_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payslips');
    }
};
