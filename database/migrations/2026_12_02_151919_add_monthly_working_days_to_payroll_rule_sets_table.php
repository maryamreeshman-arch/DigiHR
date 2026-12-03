<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('payroll_rule_sets', function (Blueprint $table) {
            $table->decimal('monthly_working_days', 5, 2)
                ->nullable()
                ->after('version');
        });
    }

    public function down(): void
    {
        Schema::table('payroll_rule_sets', function (Blueprint $table) {
            $table->dropColumn('monthly_working_days');
        });
    }
};