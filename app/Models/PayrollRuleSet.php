<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PayrollRuleSet extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'tenant_id',
        'country',
        'name',
        'version',
        'monthly_working_days',
        'effective_from',
        'effective_to',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'monthly_working_days' => 'decimal:2',
            'effective_from' => 'date',
            'effective_to' => 'date',
        ];
    }

    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class);
    }

    public function payrollRuns(): HasMany
    {
        return $this->hasMany(
            PayrollRun::class,
            'rule_set_id'
        );
    }
}
