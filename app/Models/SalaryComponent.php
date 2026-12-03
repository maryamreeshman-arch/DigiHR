<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SalaryComponent extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'tenant_id',
        'code',
        'name',
        'component_type',
        'calculation_method',
        'formula',
        'taxable',
        'epf_applicable',
        'etf_applicable',
        'recurring',
        'priority',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'taxable' => 'boolean',
            'epf_applicable' => 'boolean',
            'etf_applicable' => 'boolean',
            'recurring' => 'boolean',
            'priority' => 'integer',
        ];
    }

    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class);
    }

    public function salaryStructureComponents(): HasMany
    {
        return $this->hasMany(SalaryStructureComponent::class);
    }

    public function employeeSalaryComponents(): HasMany
    {
        return $this->hasMany(EmployeeSalaryComponent::class);
    }

    public function payrollLineItems(): HasMany
    {
        return $this->hasMany(PayrollLineItem::class);
    }

    public function payrollAdjustments(): HasMany
    {
        return $this->hasMany(PayrollAdjustment::class, 'component_id');
    }
}
