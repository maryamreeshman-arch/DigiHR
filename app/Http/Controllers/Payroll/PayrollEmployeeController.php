<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\PayrollEmployee;
use Inertia\Inertia;

class PayrollEmployeeController extends Controller
{
    public function index()
    {
        $payrollEmployees = PayrollEmployee::with([
            'employee',
            'payrollRun.payrollPeriod',
            'lineItems.salaryComponent',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('Payroll/Employees/Index', [
            'payrollEmployees' => $payrollEmployees,
        ]);
    }

    public function show(PayrollEmployee $payrollEmployee)
    {
        $payrollEmployee->load([
            'employee',
            'payrollRun.company',
            'payrollRun.payrollPeriod',
            'lineItems.salaryComponent',
            'payslips',
            'salaryAdvanceRepayments.salaryAdvance',
        ]);

        return Inertia::render('Payroll/Employees/Show', [
            'payrollEmployee' => $payrollEmployee,
        ]);
    }
}
