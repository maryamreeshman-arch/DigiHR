<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('salary_advance_repayments', function (Blueprint $table) {
            $table->id();

            $table->foreignId('salary_advance_id')
                ->constrained('salary_advances')
                ->cascadeOnDelete();

            $table->foreignId('payroll_employee_id')
                ->constrained('payroll_employees')
                ->cascadeOnDelete();

            $table->decimal('amount', 15, 2);

            $table->date('payment_date');

            $table->timestamps();

            $table->index(
                ['salary_advance_id', 'payment_date'],
                'salary_advance_repayments_advance_payment_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salary_advance_repayments');
    }
};
