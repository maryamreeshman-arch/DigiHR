<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Payslip;
use App\Models\PayrollRun;
use App\Models\PayrollEmployee;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PayslipController extends Controller
{
    /**
     * Display all generated payslips.
     */
    public function index()
    {
        $payslips = Payslip::with([
            'employee',
            'payrollEmployee.payrollRun.payrollPeriod',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('Payroll/Payslips/Index', [
            'payslips' => $payslips,
        ]);
    }

    /**
     * Display a single payslip.
     */
    public function show(Payslip $payslip)
    {
        $payslip->load([
            'employee',
            'payrollEmployee.payrollRun.company',
            'payrollEmployee.payrollRun.payrollPeriod',
            'payrollEmployee.lineItems',
        ]);

        return Inertia::render('Payroll/Payslips/Show', [
            'payslip' => $payslip,
        ]);
    }

    /**
     * Generate payslips for a payroll run.
     */
    public function generate(PayrollRun $payrollRun)
    {
        // Allow payslip generation for calculated or paid payroll.
        if (!in_array($payrollRun->status, [
            'CALCULATED',
            'PAID',
        ])) {
            throw ValidationException::withMessages([
                'payroll_run' =>
                    'Only calculated or paid payroll runs can generate payslips.',
            ]);
        }

        // Get calculated employee payroll records.
        $employees = PayrollEmployee::with('employee')
            ->where('payroll_run_id', $payrollRun->id)
            ->where('status', 'calculated')
            ->get();

        if ($employees->isEmpty()) {
            throw ValidationException::withMessages([
                'payroll_run' =>
                    'No calculated employee payroll records found.',
            ]);
        }

        DB::transaction(function () use ($employees, $payrollRun) {

            foreach ($employees as $payrollEmployee) {

                // Skip if employee relation is missing.
                if (!$payrollEmployee->employee) {
                    continue;
                }

                $payslipNumber = 'PS-'
                    . $payrollRun->id . '-'
                    . $payrollEmployee->employee_id;

                // Find existing payslip, including soft-deleted records.
                $payslip = Payslip::withTrashed()
                    ->where(
                        'payroll_employee_id',
                        $payrollEmployee->id
                    )
                    ->first();

                if (!$payslip) {
                    $payslip = new Payslip();
                }

                // Restore previously deleted payslip.
                if ($payslip->trashed()) {
                    $payslip->restore();
                }

                // Create or update payslip.
                $payslip->fill([
                    'payroll_employee_id' => $payrollEmployee->id,
                    'employee_id' => $payrollEmployee->employee_id,
                    'payslip_no' => $payslipNumber,
                    'generated_at' => now(),
                    'status' => 'generated',
                ]);

                $payslip->save();
            }
        });

        return redirect()
            ->route('payroll.payslips.index')
            ->with(
                'success',
                'Payslips generated successfully.'
            );
    }
}
