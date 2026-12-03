<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\SalaryAdvance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SalaryAdvanceController extends Controller
{
    public function index()
    {
        $salaryAdvances = SalaryAdvance::with([
            'employee',
            'approver',
            'repayments',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('Payroll/SalaryAdvances/Index', [
            'salaryAdvances' => $salaryAdvances,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/SalaryAdvances/Create', [
            'employees' => Employee::select(
                'id',
                'employee_no',
                'first_name',
                'last_name'
            )->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => ['required', 'exists:employees,id'],
            'request_date' => ['required', 'date'],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'reason' => ['nullable', 'string', 'max:1000'],
        ]);

        $validated['status'] = 'pending';
        $validated['approved_by'] = null;
        $validated['approved_at'] = null;

        SalaryAdvance::create($validated);

        return redirect()
            ->route('payroll.salary-advances.index')
            ->with('success', 'Salary advance request created successfully.');
    }

    public function show(SalaryAdvance $salaryAdvance)
    {
        $salaryAdvance->load([
            'employee',
            'approver',
            'repayments.payrollEmployee.payrollRun',
        ]);

        return Inertia::render('Payroll/SalaryAdvances/Show', [
            'salaryAdvance' => $salaryAdvance,
        ]);
    }

    public function edit(SalaryAdvance $salaryAdvance)
    {
        if ($salaryAdvance->status !== 'pending') {
            return redirect()
                ->route('payroll.salary-advances.index')
                ->with('error', 'Only pending requests can be edited.');
        }

        return Inertia::render('Payroll/SalaryAdvances/Edit', [
            'salaryAdvance' => $salaryAdvance,
            'employees' => Employee::select(
                'id',
                'employee_no',
                'first_name',
                'last_name'
            )->get(),
        ]);
    }

    public function update(Request $request, SalaryAdvance $salaryAdvance)
    {
        if ($salaryAdvance->status !== 'pending') {
            return back()->with('error', 'Only pending requests can be updated.');
        }

        $validated = $request->validate([
            'employee_id' => ['required', 'exists:employees,id'],
            'request_date' => ['required', 'date'],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'reason' => ['nullable', 'string', 'max:1000'],
        ]);

        $salaryAdvance->update($validated);

        return redirect()
            ->route('payroll.salary-advances.index')
            ->with('success', 'Salary advance request updated successfully.');
    }

    public function destroy(SalaryAdvance $salaryAdvance)
    {
        if ($salaryAdvance->status !== 'pending') {
            return back()->with('error', 'Only pending requests can be deleted.');
        }

        if ($salaryAdvance->repayments()->exists()) {
            return back()->with('error', 'This salary advance has repayment records and cannot be deleted.');
        }

        $salaryAdvance->delete();

        return redirect()
            ->route('payroll.salary-advances.index')
            ->with('success', 'Salary advance request deleted successfully.');
    }
}
