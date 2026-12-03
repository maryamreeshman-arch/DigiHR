<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('salary_components', function (Blueprint $table) {
            $table->id();

            $table->foreignId('tenant_id')
                ->constrained('tenants')
                ->cascadeOnDelete();

            $table->string('code', 50);
            $table->string('name');

            $table->string('component_type', 50);
            $table->string('calculation_method', 50);

            $table->text('formula')->nullable();

            $table->boolean('taxable')->default(false);
            $table->boolean('epf_applicable')->default(false);
            $table->boolean('etf_applicable')->default(false);
            $table->boolean('recurring')->default(true);

            $table->integer('priority')->default(0);

            $table->string('status')->default('active');

            $table->timestamps();
            $table->softDeletes();

            $table->unique(
                ['tenant_id', 'code'],
                'salary_components_tenant_code_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salary_components');
    }
};
