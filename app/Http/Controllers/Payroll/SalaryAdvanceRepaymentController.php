<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\SalaryAdvanceRepayment;
use Inertia\Inertia;

class SalaryAdvanceRepaymentController extends Controller
{
    public function index()
    {
        $repayments = SalaryAdvanceRepayment::with([
            'salaryAdvance.employee',
            'payrollEmployee.employee',
            'payrollEmployee.payrollRun.payrollPeriod',
        ])
            ->latest('payment_date')
            ->paginate(15);

        return Inertia::render('Payroll/SalaryAdvanceRepayments/Index', [
            'repayments' => $repayments,
        ]);
    }

    public function show(SalaryAdvanceRepayment $salaryAdvanceRepayment)
    {
        $salaryAdvanceRepayment->load([
            'salaryAdvance.employee',
            'payrollEmployee.employee',
            'payrollEmployee.payrollRun.company',
            'payrollEmployee.payrollRun.payrollPeriod',
        ]);

        return Inertia::render('Payroll/SalaryAdvanceRepayments/Show', [
            'repayment' => $salaryAdvanceRepayment,
        ]);
    }
}
