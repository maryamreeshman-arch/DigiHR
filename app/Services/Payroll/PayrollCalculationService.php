<?php

namespace App\Services\Payroll;

use App\Models\AttendanceRecord;
use App\Models\EmployeeSalaryAssignment;
use App\Models\EmployeeSalaryComponent;
use App\Models\LeaveRequest;
use App\Models\PayrollEmployee;
use App\Models\PayrollLineItem;
use App\Models\PayrollRun;
use App\Models\SalaryStructureComponent;
use App\Models\SalaryComponent;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Carbon\Carbon;

class PayrollCalculationService
{
    public function calculate(PayrollRun $run): PayrollRun
    {
        if (in_array($run->status, [
            'LOCKED',
            'PAID',
            'CANCELLED',
            'APPROVED',
            'UNDER_REVIEW',
        ])) {
            throw ValidationException::withMessages([
                'status' => 'This payroll run cannot be recalculated in its current status.',
            ]);
        }

        return DB::transaction(function () use ($run) {

            $run->update([
                'status' => 'CALCULATING',
                'started_at' => now(),
                'completed_at' => null,
            ]);

            $period = $run->payrollPeriod;

            if (!$period) {
                throw ValidationException::withMessages([
                    'payroll_period_id' => 'Payroll period not found.',
                ]);
            }

            $periodStart = Carbon::parse(
                $period->period_start
            )->toDateString();

            $periodEnd = Carbon::parse(
                $period->period_end
            )->toDateString();

            $assignments = EmployeeSalaryAssignment::with([
                'employee',
                'salaryStructure',
            ])
                ->where('status', 'active')
                ->whereHas('employee', function ($query) use ($run) {
                    $query->where('company_id', $run->company_id)
                        ->where('tenant_id', $run->tenant_id);
                })
                ->whereDate('effective_from', '<=', $periodEnd)
                ->where(function ($query) use ($periodStart) {
                    $query->whereNull('effective_to')
                        ->orWhereDate(
                            'effective_to',
                            '>=',
                            $periodStart
                        );
                })
                ->get();

            foreach ($assignments as $assignment) {

                if (
                    !$assignment->employee ||
                    !$assignment->salaryStructure
                ) {
                    continue;
                }

                $employee = $assignment->employee;

                /*
                |--------------------------------------------------------------------------
                | Attendance Integration
                |--------------------------------------------------------------------------
                */

                $attendanceRecords = AttendanceRecord::where(
                    'tenant_id',
                    $run->tenant_id
                )
                    ->where('employee_id', $employee->id)
                    ->whereBetween('attendance_date', [
                        $periodStart,
                        $periodEnd,
                    ])
                    ->get();

                $presentDates = $attendanceRecords
                    ->where('status', 'present')
                    ->map(function ($record) {
                        return Carbon::parse(
                            $record->attendance_date
                        )->toDateString();
                    })
                    ->unique()
                    ->values();

                /*
                |--------------------------------------------------------------------------
                | Approved Leave Integration
                |--------------------------------------------------------------------------
                */

                $approvedLeaveRequests = LeaveRequest::with([
                    'leaveType',
                    'days',
                ])
                    ->where('tenant_id', $run->tenant_id)
                    ->where('employee_id', $employee->id)
                    ->where('status', 'approved')
                    ->whereDate('start_date', '<=', $periodEnd)
                    ->whereDate('end_date', '>=', $periodStart)
                    ->get();

                $paidLeaveDays = 0;
                $unpaidLeaveDays = 0;

                $leaveDates = [];

                foreach ($approvedLeaveRequests as $leaveRequest) {

                    $isPaid = (bool) (
                        $leaveRequest->leaveType?->paid ?? true
                    );

                    foreach ($leaveRequest->days as $leaveDay) {

                        $leaveDate = Carbon::parse(
                            $leaveDay->date
                        )->toDateString();

                        if (
                            $leaveDate < $periodStart ||
                            $leaveDate > $periodEnd
                        ) {
                            continue;
                        }

                        $duration = strtolower(
                            trim((string) $leaveDay->duration)
                        );

                        $dayType = strtolower(
                            trim((string) $leaveDay->day_type)
                        );

                        if (is_numeric($leaveDay->duration)) {

                            $dayValue = (float) $leaveDay->duration;

                        } elseif (
                            str_contains($duration, 'half') ||
                            str_contains($dayType, 'half')
                        ) {

                            $dayValue = 0.5;

                        } else {

                            $dayValue = 1;
                        }

                        if ($dayValue <= 0) {
                            continue;
                        }

                        // Prevent duplicate leave-date counting.
                        if (isset($leaveDates[$leaveDate])) {
                            continue;
                        }

                        $leaveDates[$leaveDate] = true;

                        if ($isPaid) {
                            $paidLeaveDays += $dayValue;
                        } else {
                            $unpaidLeaveDays += $dayValue;
                        }
                    }
                }

                /*
                |--------------------------------------------------------------------------
                | Final Attendance Summary
                |--------------------------------------------------------------------------
                */

                $presentDays = $presentDates
                    ->filter(function ($date) use ($leaveDates) {
                        return !isset($leaveDates[$date]);
                    })
                    ->count();

                $paidLeaveDays = round($paidLeaveDays, 2);
                $unpaidLeaveDays = round($unpaidLeaveDays, 2);

                $totalLeaveDays = round(
                    $paidLeaveDays + $unpaidLeaveDays,
                    2
                );

                $accountedDays = round(
                    $presentDays + $totalLeaveDays,
                    2
                );

                /*
                |--------------------------------------------------------------------------
                | Salary Structure Components
                |--------------------------------------------------------------------------
                */

                $structureComponents = SalaryStructureComponent::with(
                    'salaryComponent'
                )
                    ->where(
                        'salary_structure_id',
                        $assignment->salary_structure_id
                    )
                    ->orderBy('sequence')
                    ->get();

                $employeeOverrides = EmployeeSalaryComponent::with(
                    'salaryComponent'
                )
                    ->where(
                        'employee_salary_assignment_id',
                        $assignment->id
                    )
                    ->whereDate('effective_from', '<=', $periodEnd)
                    ->where(function ($query) use ($periodStart) {
                        $query->whereNull('effective_to')
                            ->orWhereDate(
                                'effective_to',
                                '>=',
                                $periodStart
                            );
                    })
                    ->get()
                    ->keyBy('salary_component_id');

                /*
                |--------------------------------------------------------------------------
                | Create or Update Payroll Employee
                |--------------------------------------------------------------------------
                */

                $payrollEmployee = PayrollEmployee::updateOrCreate(
                    [
                        'payroll_run_id' => $run->id,
                        'employee_id' => $employee->id,
                    ],
                    [
                        'working_days' => $accountedDays,
                        'present_days' => $presentDays,
                        'leave_days' => $totalLeaveDays,
                        'no_pay_days' => $unpaidLeaveDays,
                        'overtime_minutes' => 0,
                        'gross_salary' => 0,
                        'total_deductions' => 0,
                        'net_salary' => 0,
                        'employer_contribution' => 0,
                        'status' => 'calculating',
                    ]
                );

                /*
                 * Remove previous calculation lines
                 * before recalculating.
                 */

                PayrollLineItem::where(
                    'payroll_employee_id',
                    $payrollEmployee->id
                )->delete();

                $grossSalary = 0;
                $totalDeductions = 0;
                $employerContribution = 0;

                /*
                |--------------------------------------------------------------------------
                | Calculate Salary Components
                |--------------------------------------------------------------------------
                */

                foreach ($structureComponents as $structureComponent) {

                    $component = $structureComponent->salaryComponent;

                    if (
                        !$component ||
                        $component->status !== 'active'
                    ) {
                        continue;
                    }

                    /*
                     * NO_PAY is calculated separately below.
                     * Avoid counting it twice.
                     */

                    if ($component->code === 'NO_PAY') {
                        continue;
                    }

                    $override = $employeeOverrides->get(
                        $component->id
                    );

                    // Employee-specific values take priority.
                    $amount = $override?->amount
                        ?? $structureComponent->fixed_amount;

                    $percentage = $override?->percentage
                        ?? $structureComponent->percentage;

                    $formula = $override?->formula
                        ?? $structureComponent->formula
                        ?? $component->formula;

                    $quantity = null;
                    $rate = null;
                    $calculationReference = '';

                    switch ($component->calculation_method) {

                        case 'fixed':

                            $lineAmount = (float) ($amount ?? 0);

                            $calculationReference = 'Fixed amount';

                            break;

                        case 'percentage':

                            $percentageValue = (float) (
                                $percentage ?? 0
                            );

                            // Percentage uses accumulated earnings.
                            $baseAmount = $grossSalary;

                            $lineAmount = $baseAmount
                                * ($percentageValue / 100);

                            $calculationReference =
                                "Percentage: {$percentageValue}% of {$baseAmount}";

                            break;

                        case 'formula':

                            if (
                                $formula === null ||
                                trim((string) $formula) === ''
                            ) {
                                $lineAmount = 0;

                                $calculationReference =
                                    'No formula configured';

                                break;
                            }

                            // Only numeric formula values are supported.
                            if (!is_numeric($formula)) {
                                throw ValidationException::withMessages([
                                    'formula' =>
                                        "Component '{$component->name}' has an unsupported formula. Use a numeric value for now.",
                                ]);
                            }

                            $lineAmount = (float) $formula;

                            $calculationReference =
                                "Formula value: {$formula}";

                            break;

                        case 'quantity_rate':

                            // Quantity/rate providers are not connected yet.
                            $lineAmount = 0;

                            $calculationReference =
                                'Pending quantity and rate data integration';

                            break;

                        default:

                            $lineAmount = 0;

                            $calculationReference =
                                'Unsupported calculation method';

                            break;
                    }

                    $lineAmount = round($lineAmount, 2);

                    if (
                        $component->component_type === 'earning'
                    ) {

                        $grossSalary += $lineAmount;

                    } elseif (
                        $component->component_type === 'deduction'
                    ) {

                        $totalDeductions += $lineAmount;

                    } elseif (
                        $component->component_type === 'employer_contribution'
                    ) {

                        $employerContribution += $lineAmount;
                    }

                    PayrollLineItem::create([
                        'payroll_employee_id' =>
                            $payrollEmployee->id,

                        'salary_component_id' =>
                            $component->id,

                        'component_code' =>
                            $component->code,

                        'component_name' =>
                            $component->name,

                        'category' =>
                            $component->component_type,

                        'quantity' =>
                            $quantity,

                        'rate' =>
                            $rate,

                        'amount' =>
                            $lineAmount,

                        'calculation_reference' =>
                            $calculationReference,
                    ]);
                }

                /*
                |--------------------------------------------------------------------------
                | Calculate No-Pay Leave Deduction
                |--------------------------------------------------------------------------
                */

                if ($unpaidLeaveDays > 0) {

                    $ruleSet = $run->ruleSet;

                    $monthlyWorkingDays = (float) (
                        $ruleSet?->monthly_working_days ?? 0
                    );

                    if ($monthlyWorkingDays <= 0) {
                        throw ValidationException::withMessages([
                            'monthly_working_days' =>
                                'Please configure monthly working days in the payroll rule set.',
                        ]);
                    }

                    $noPayComponent = SalaryComponent::where(
                        'tenant_id',
                        $run->tenant_id
                    )
                        ->where('code', 'NO_PAY')
                        ->where('component_type', 'deduction')
                        ->where('status', 'active')
                        ->first();

                    if (!$noPayComponent) {
                        throw ValidationException::withMessages([
                            'salary_component' =>
                                'Please create an active deduction salary component with code NO_PAY.',
                        ]);
                    }

                    $dailySalary = $grossSalary
                        / $monthlyWorkingDays;

                    $noPayDeduction = round(
                        $dailySalary * $unpaidLeaveDays,
                        2
                    );

                    $totalDeductions += $noPayDeduction;

                    PayrollLineItem::create([
                        'payroll_employee_id' =>
                            $payrollEmployee->id,

                        'salary_component_id' =>
                            $noPayComponent->id,

                        'component_code' =>
                            $noPayComponent->code,

                        'component_name' =>
                            $noPayComponent->name,

                        'category' =>
                            'deduction',

                        'quantity' =>
                            $unpaidLeaveDays,

                        'rate' =>
                            round($dailySalary, 2),

                        'amount' =>
                            $noPayDeduction,

                        'calculation_reference' =>
                            "No-pay deduction: {$grossSalary} / {$monthlyWorkingDays} × {$unpaidLeaveDays}",
                    ]);
                }

                /*
                |--------------------------------------------------------------------------
                | Save Payroll Totals
                |--------------------------------------------------------------------------
                */

                $grossSalary = round($grossSalary, 2);

                $totalDeductions = round(
                    $totalDeductions,
                    2
                );

                $employerContribution = round(
                    $employerContribution,
                    2
                );

                $netSalary = round(
                    $grossSalary - $totalDeductions,
                    2
                );

                $payrollEmployee->update([
                    'working_days' => $accountedDays,
                    'present_days' => $presentDays,
                    'leave_days' => $totalLeaveDays,
                    'no_pay_days' => $unpaidLeaveDays,

                    'gross_salary' => $grossSalary,
                    'total_deductions' => $totalDeductions,
                    'net_salary' => $netSalary,

                    'employer_contribution' =>
                        $employerContribution,

                    'status' => 'calculated',
                ]);
            }

            /*
            |--------------------------------------------------------------------------
            | Complete Payroll Run
            |--------------------------------------------------------------------------
            */

            $run->update([
                'status' => 'CALCULATED',
                'completed_at' => now(),
            ]);

            return $run->fresh();
        });
    }
}
