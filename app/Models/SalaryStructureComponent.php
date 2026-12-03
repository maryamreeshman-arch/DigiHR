<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalaryStructureComponent extends Model
{
    protected $fillable = [
        'salary_structure_id',
        'salary_component_id',
        'fixed_amount',
        'percentage',
        'formula',
        'sequence',
    ];

    protected function casts(): array
    {
        return [
            'fixed_amount' => 'decimal:2',
            'percentage' => 'decimal:2',
            'sequence' => 'integer',
        ];
    }

    public function salaryStructure(): BelongsTo
    {
        return $this->belongsTo(SalaryStructure::class);
    }

    public function salaryComponent(): BelongsTo
    {
        return $this->belongsTo(SalaryComponent::class);
    }
}
