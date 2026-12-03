<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('salary_advances', function (Blueprint $table) {
            $table->id();

            $table->foreignId('employee_id')
                ->constrained('employees')
                ->cascadeOnDelete();

            $table->date('request_date');
            $table->decimal('amount', 15, 2);

            $table->text('reason')->nullable();

            $table->foreignId('approved_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('approved_at')->nullable();

            $table->string('status')->default('pending');

            $table->timestamps();
            $table->softDeletes();

            $table->index(
                ['employee_id', 'request_date'],
                'salary_advances_employee_request_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salary_advances');
    }
};
