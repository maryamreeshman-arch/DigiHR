<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeLoan extends Model
{
    protected $fillable = [
        'tenant_id',
        'employee_id',
        'loan_number',
        'loan_amount',
        'interest_rate',
        'repayment_months',
        'monthly_installment',
        'purpose',
        'description',
        'application_date',
        'approved_date',
        'repayment_start_date',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'loan_amount' => 'decimal:2',
            'interest_rate' => 'decimal:2',
            'monthly_installment' => 'decimal:2',
            'application_date' => 'date',
            'approved_date' => 'date',
            'repayment_start_date' => 'date',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class);
    }
}
