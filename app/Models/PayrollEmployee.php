<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PayrollEmployee extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'payroll_run_id',
        'employee_id',
        'working_days',
        'present_days',
        'leave_days',
        'no_pay_days',
        'overtime_minutes',
        'gross_salary',
        'total_deductions',
        'net_salary',
        'employer_contribution',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'working_days' => 'decimal:2',
            'present_days' => 'decimal:2',
            'leave_days' => 'decimal:2',
            'no_pay_days' => 'decimal:2',
            'overtime_minutes' => 'integer',
            'gross_salary' => 'decimal:2',
            'total_deductions' => 'decimal:2',
            'net_salary' => 'decimal:2',
            'employer_contribution' => 'decimal:2',
        ];
    }

    public function payrollRun(): BelongsTo
    {
        return $this->belongsTo(PayrollRun::class);
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function lineItems(): HasMany
    {
        return $this->hasMany(PayrollLineItem::class);
    }

    public function payslips(): HasMany
    {
        return $this->hasMany(Payslip::class);
    }

    public function salaryAdvanceRepayments(): HasMany
    {
        return $this->hasMany(SalaryAdvanceRepayment::class);
    }
}
