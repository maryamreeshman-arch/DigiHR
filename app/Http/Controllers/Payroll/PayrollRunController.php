<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\PayrollPeriod;
use App\Models\PayrollRuleSet;
use App\Models\PayrollRun;
use App\Services\Payroll\PayrollCalculationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PayrollRunController extends Controller
{
    public function index()
    {
        $runs = PayrollRun::with([
            'company',
            'payrollPeriod',
            'ruleSet',
            'creator',
            'approver',
        ])->latest()->get();

        return Inertia::render('Payroll/Runs/Index', [
            'runs' => $runs,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/Runs/Create', [
            'companies' => Company::latest()->get(),

            'periods' => PayrollPeriod::where('status', 'open')
                ->latest()
                ->get(),

            'ruleSets' => PayrollRuleSet::where('status', 'active')
                ->latest()
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tenant_id' => ['required', 'exists:tenants,id'],
            'company_id' => ['required', 'exists:companies,id'],
            'payroll_period_id' => [
                'required',
                'exists:payroll_periods,id',
            ],
            'rule_set_id' => [
                'nullable',
                'exists:payroll_rule_sets,id',
            ],
            'run_number' => ['required', 'integer', 'min:1'],
        ]);

        $validated['status'] = 'DRAFT';
        $validated['created_by'] = Auth::id();

        PayrollRun::create($validated);

        return redirect()
            ->route('payroll.runs.index')
            ->with('success', 'Payroll run created successfully.');
    }

    public function show(PayrollRun $run)
    {
        $run->load([
            'company',
            'payrollPeriod',
            'ruleSet',
            'creator',
            'approver',
            'payrollEmployees.employee',
            'payrollEmployees.lineItems.salaryComponent',
        ]);

        return Inertia::render('Payroll/Runs/Show', [
            'run' => $run,
        ]);
    }

    public function edit(PayrollRun $run)
    {
        return Inertia::render('Payroll/Runs/Edit', [
            'run' => $run,
            'periods' => PayrollPeriod::latest()->get(),
            'ruleSets' => PayrollRuleSet::where('status', 'active')->get(),
        ]);
    }

    public function update(Request $request, PayrollRun $run)
    {
        if (in_array($run->status, [
            'LOCKED',
            'PAID',
            'CANCELLED',
        ])) {
            return back()->with(
                'error',
                'This payroll run cannot be edited in its current status.'
            );
        }

        $validated = $request->validate([
            'payroll_period_id' => [
                'required',
                'exists:payroll_periods,id',
            ],
            'rule_set_id' => [
                'nullable',
                'exists:payroll_rule_sets,id',
            ],
            'run_number' => ['required', 'integer', 'min:1'],
        ]);

        $run->update($validated);

        return redirect()
            ->route('payroll.runs.index')
            ->with('success', 'Payroll run updated successfully.');
    }

    public function destroy(PayrollRun $run)
    {
        if (!in_array($run->status, [
            'DRAFT',
            'CANCELLED',
        ])) {
            return back()->with(
                'error',
                'Only draft or cancelled payroll runs can be deleted.'
            );
        }

        $run->delete();

        return redirect()
            ->route('payroll.runs.index')
            ->with('success', 'Payroll run deleted successfully.');
    }

    /**
     * Calculate payroll.
     */
    public function calculate(
        PayrollRun $payrollRun,
        PayrollCalculationService $calculationService
    ) {
        try {
            $calculationService->calculate($payrollRun);

            return redirect()
                ->route('payroll.runs.show', $payrollRun->id)
                ->with('success', 'Payroll calculated successfully.');

        } catch (ValidationException $e) {
            throw $e;

        } catch (\Throwable $e) {
            return back()->withErrors([
                'calculation' => 'Payroll calculation failed: '
                    . $e->getMessage(),
            ]);
        }
    }

    /**
     * Submit calculated payroll for review.
     */
    public function submitForReview(PayrollRun $payrollRun)
    {
        if ($payrollRun->status !== 'CALCULATED') {
            return back()->with(
                'error',
                'Only calculated payroll can be submitted for review.'
            );
        }

        $payrollRun->update([
            'status' => 'UNDER_REVIEW',
        ]);

        return back()->with(
            'success',
            'Payroll submitted for review.'
        );
    }

    /**
     * Approve payroll.
     */
    public function approve(PayrollRun $payrollRun)
    {
        if ($payrollRun->status !== 'UNDER_REVIEW') {
            return back()->with(
                'error',
                'Only payroll under review can be approved.'
            );
        }

        $payrollRun->update([
            'status' => 'APPROVED',
            'approved_at' => now(),
            'approved_by' => Auth::id(),
        ]);

        return back()->with(
            'success',
            'Payroll approved successfully.'
        );
    }

    /**
     * Lock approved payroll.
     */
    public function lock(PayrollRun $payrollRun)
    {
        if ($payrollRun->status !== 'APPROVED') {
            return back()->with(
                'error',
                'Only approved payroll can be locked.'
            );
        }

        $payrollRun->update([
            'status' => 'LOCKED',
            'locked_at' => now(),
        ]);

        return back()->with(
            'success',
            'Payroll locked successfully.'
        );
    }

    /**
     * Mark locked payroll as paid.
     */
    public function markPaid(PayrollRun $payrollRun)
    {
        if ($payrollRun->status !== 'LOCKED') {
            return back()->with(
                'error',
                'Only locked payroll can be marked as paid.'
            );
        }

        $payrollRun->update([
            'status' => 'PAID',
        ]);

        return back()->with(
            'success',
            'Payroll marked as paid successfully.'
        );
    }
}
