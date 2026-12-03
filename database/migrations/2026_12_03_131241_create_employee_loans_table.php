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
    Schema::create('employee_loans', function (Blueprint $table) {
        $table->id();

        $table->foreignId('tenant_id')
            ->constrained()
            ->cascadeOnDelete();

        $table->foreignId('employee_id')
            ->constrained('employees')
            ->cascadeOnDelete();

        $table->string('loan_number')->unique();
        $table->decimal('loan_amount', 12, 2);
        $table->decimal('interest_rate', 5, 2)->default(0);
        $table->unsignedInteger('repayment_months');
        $table->decimal('monthly_installment', 12, 2);

        $table->string('purpose');
        $table->text('description')->nullable();

        $table->date('application_date');
        $table->date('approved_date')->nullable();
        $table->date('repayment_start_date')->nullable();

        $table->string('status')->default('pending');

        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employee_loans');
    }
};
