<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payroll_employees', function (Blueprint $table) {
            $table->id();

            $table->foreignId('payroll_run_id')
                ->constrained('payroll_runs')
                ->cascadeOnDelete();

            $table->foreignId('employee_id')
                ->constrained('employees')
                ->cascadeOnDelete();

            $table->decimal('working_days', 8, 2)->default(0);
            $table->decimal('present_days', 8, 2)->default(0);
            $table->decimal('leave_days', 8, 2)->default(0);
            $table->decimal('no_pay_days', 8, 2)->default(0);

            $table->integer('overtime_minutes')->default(0);

            $table->decimal('gross_salary', 15, 2)->default(0);
            $table->decimal('total_deductions', 15, 2)->default(0);
            $table->decimal('net_salary', 15, 2)->default(0);
            $table->decimal('employer_contribution', 15, 2)->default(0);

            $table->string('status')->default('pending');

            $table->timestamps();
            $table->softDeletes();

            $table->unique(
                ['payroll_run_id', 'employee_id'],
                'payroll_employees_run_employee_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payroll_employees');
    }
};
