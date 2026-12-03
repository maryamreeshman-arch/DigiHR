<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payroll_rule_sets', function (Blueprint $table) {
            $table->id();

            $table->foreignId('tenant_id')
                ->constrained('tenants')
                ->cascadeOnDelete();

            $table->string('country', 100);
            $table->string('name');
            $table->string('version', 50);

            $table->date('effective_from');
            $table->date('effective_to')->nullable();

            $table->string('status')->default('active');

            $table->timestamps();
            $table->softDeletes();

            $table->unique(
                ['tenant_id', 'country', 'name', 'version'],
                'payroll_rule_sets_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payroll_rule_sets');
    }
};
