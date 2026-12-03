<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\EmployeeLoan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EmployeeLoanController extends Controller
{
    /**
     * Display employee loans.
     */
    public function index()
    {
        $tenantId = Auth::user()->tenant_id;

        $loans = EmployeeLoan::with(['employee.user'])
            ->where('tenant_id', $tenantId)
            ->latest()
            ->get();

        $employees = Employee::with('user:id,name')
            ->where('tenant_id', $tenantId)
            ->get()
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,
                    'employee_no' => $employee->employee_no,
                    'employee_name' => $employee->user?->name
                        ?? 'Name unavailable',
                ];
            });

        return Inertia::render('Loans/Index', [
            'loans' => $loans,
            'employees' => $employees,
        ]);
    }

    /**
     * Store a new employee loan.
     */
    public function store(Request $request)
    {
        $tenantId = Auth::user()->tenant_id;

        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'loan_amount' => 'required|numeric|min:1',
            'interest_rate' => 'required|numeric|min:0',
            'repayment_months' => 'required|integer|min:1',
            'purpose' => 'required|string|max:255',
            'description' => 'nullable|string',
            'application_date' => 'required|date',
        ]);

        $employee = Employee::where('id', $validated['employee_id'])
            ->where('tenant_id', $tenantId)
            ->firstOrFail();

        $loanAmount = (float) $validated['loan_amount'];
        $interestRate = (float) $validated['interest_rate'];
        $repaymentMonths = (int) $validated['repayment_months'];

        // Simple interest calculation
        $interestAmount = ($loanAmount * $interestRate) / 100;

        $totalRepayment = $loanAmount + $interestAmount;

        $monthlyInstallment = round(
            $totalRepayment / $repaymentMonths,
            2
        );

        EmployeeLoan::create([
            'tenant_id' => $tenantId,
            'employee_id' => $employee->id,
            'loan_number' => 'LN-' . strtoupper(uniqid()),
            'loan_amount' => $loanAmount,
            'interest_rate' => $interestRate,
            'repayment_months' => $repaymentMonths,
            'monthly_installment' => $monthlyInstallment,
            'purpose' => $validated['purpose'],
            'description' => $validated['description'] ?? null,
            'application_date' => $validated['application_date'],
            'status' => 'pending',
        ]);

        return redirect()
            ->route('loans.index')
            ->with('success', 'Employee loan application created successfully.');
    }

    /**
     * Update loan status.
     */
    public function update(Request $request, EmployeeLoan $employeeLoan)
    {
        $tenantId = Auth::user()->tenant_id;

        abort_if(
            $employeeLoan->tenant_id != $tenantId,
            403,
            'Unauthorized access to this loan.'
        );

        $validated = $request->validate([
            'status' => 'required|in:pending,approved,rejected,completed',
            'approved_date' => 'nullable|date',
            'repayment_start_date' => 'nullable|date',
        ]);

        $employeeLoan->update([
            'status' => $validated['status'],
            'approved_date' => $validated['approved_date'] ?? null,
            'repayment_start_date' =>
                $validated['repayment_start_date'] ?? null,
        ]);

        return redirect()
            ->route('loans.index')
            ->with('success', 'Loan status updated successfully.');
    }

    /**
     * Delete an employee loan.
     */
    public function destroy(EmployeeLoan $employeeLoan)
    {
        $tenantId = Auth::user()->tenant_id;

        abort_if(
            $employeeLoan->tenant_id != $tenantId,
            403,
            'Unauthorized access to this loan.'
        );

        $employeeLoan->delete();

        return redirect()
            ->route('loans.index')
            ->with('success', 'Employee loan deleted successfully.');
    }
}
