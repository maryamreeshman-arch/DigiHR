<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\PayrollAdjustment;
use App\Models\PayrollRun;
use App\Models\Employee;
use App\Models\SalaryComponent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PayrollAdjustmentController extends Controller
{
    public function index()
    {
        $adjustments = PayrollAdjustment::with([
            'payrollRun',
            'employee',
            'salaryComponent',
            'approver',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('Payroll/Adjustments/Index', [
            'adjustments' => $adjustments,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/Adjustments/Create', [
            'payrollRuns' => PayrollRun::whereIn(
                'status',
                ['DRAFT', 'CALCULATED', 'UNDER_REVIEW']
            )->get(),

            'employees' => Employee::select(
                'id',
                'employee_no',
                'first_name',
                'last_name'
            )->get(),

            'components' => SalaryComponent::where('status', 'active')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'payroll_run_id' => [
                'required',
                'exists:payroll_runs,id',
            ],
            'employee_id' => [
                'required',
                'exists:employees,id',
            ],
            'component_id' => [
                'nullable',
                'exists:salary_components,id',
            ],
            'amount' => [
                'required',
                'numeric',
                'min:0.01',
            ],
            'type' => [
                'required',
                'string',
                'max:50',
            ],
            'reason' => [
                'required',
                'string',
            ],
        ]);

        $validated['status'] = 'pending';
        $validated['approved_by'] = null;

        PayrollAdjustment::create($validated);

        return redirect()
            ->route('payroll.adjustments.index')
            ->with('success', 'Payroll adjustment created successfully.');
    }

    public function show(PayrollAdjustment $payrollAdjustment)
    {
        return Inertia::render('Payroll/Adjustments/Show', [
            'adjustment' => $payrollAdjustment->load([
                'payrollRun',
                'employee',
                'salaryComponent',
                'approver',
            ]),
        ]);
    }

    public function edit(PayrollAdjustment $payrollAdjustment)
    {
        if ($payrollAdjustment->status !== 'pending') {
            return back()->with(
                'error',
                'Only pending adjustments can be edited.'
            );
        }

        return Inertia::render('Payroll/Adjustments/Edit', [
            'adjustment' => $payrollAdjustment,

            'payrollRuns' => PayrollRun::whereIn(
                'status',
                ['DRAFT', 'CALCULATED', 'UNDER_REVIEW']
            )->get(),

            'employees' => Employee::select(
                'id',
                'employee_no',
                'first_name',
                'last_name'
            )->get(),

            'components' => SalaryComponent::where('status', 'active')
                ->get(),
        ]);
    }

    public function update(
        Request $request,
        PayrollAdjustment $payrollAdjustment
    ) {
        if ($payrollAdjustment->status !== 'pending') {
            return back()->with(
                'error',
                'Only pending adjustments can be updated.'
            );
        }

        $validated = $request->validate([
            'payroll_run_id' => [
                'required',
                'exists:payroll_runs,id',
            ],
            'employee_id' => [
                'required',
                'exists:employees,id',
            ],
            'component_id' => [
                'nullable',
                'exists:salary_components,id',
            ],
            'amount' => [
                'required',
                'numeric',
                'min:0.01',
            ],
            'type' => [
                'required',
                'string',
                'max:50',
            ],
            'reason' => [
                'required',
                'string',
            ],
        ]);

        $payrollAdjustment->update($validated);

        return redirect()
            ->route('payroll.adjustments.index')
            ->with('success', 'Payroll adjustment updated successfully.');
    }

    public function destroy(PayrollAdjustment $payrollAdjustment)
    {
        if ($payrollAdjustment->status !== 'pending') {
            return back()->with(
                'error',
                'Only pending adjustments can be deleted.'
            );
        }

        $payrollAdjustment->delete();

        return redirect()
            ->route('payroll.adjustments.index')
            ->with('success', 'Payroll adjustment deleted successfully.');
    }
}
