<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\PayrollRuleSet;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PayrollRuleSetController extends Controller
{
    public function index()
    {
        $ruleSets = PayrollRuleSet::latest()->get();

        return Inertia::render('Payroll/RuleSets/Index', [
            'ruleSets' => $ruleSets,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/RuleSets/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tenant_id' => ['required', 'exists:tenants,id'],
            'country' => ['required', 'string', 'max:100'],
            'name' => ['required', 'string', 'max:255'],
            'version' => ['required', 'string', 'max:50'],
            'effective_from' => ['required', 'date'],
            'effective_to' => [
                'nullable',
                'date',
                'after_or_equal:effective_from',
            ],
            'status' => ['required', 'string', 'max:50'],
        ]);

        $exists = PayrollRuleSet::where('tenant_id', $validated['tenant_id'])
            ->where('country', $validated['country'])
            ->where('name', $validated['name'])
            ->where('version', $validated['version'])
            ->exists();

        if ($exists) {
            return back()
                ->withErrors([
                    'version' => 'This rule set version already exists.',
                ])
                ->withInput();
        }

        PayrollRuleSet::create($validated);

        return redirect()
            ->route('payroll.rule-sets.index')
            ->with('success', 'Payroll rule set created successfully.');
    }

    public function show(PayrollRuleSet $payrollRuleSet)
    {
        return Inertia::render('Payroll/RuleSets/Show', [
            'ruleSet' => $payrollRuleSet,
        ]);
    }

    public function edit(PayrollRuleSet $payrollRuleSet)
    {
        return Inertia::render('Payroll/RuleSets/Edit', [
            'ruleSet' => $payrollRuleSet,
        ]);
    }

    public function update(
        Request $request,
        PayrollRuleSet $payrollRuleSet
    ) {
        $validated = $request->validate([
            'country' => ['required', 'string', 'max:100'],
            'name' => ['required', 'string', 'max:255'],
            'version' => ['required', 'string', 'max:50'],
            'effective_from' => ['required', 'date'],
            'effective_to' => [
                'nullable',
                'date',
                'after_or_equal:effective_from',
            ],
            'status' => ['required', 'string', 'max:50'],
        ]);

        $exists = PayrollRuleSet::where('tenant_id', $payrollRuleSet->tenant_id)
            ->where('country', $validated['country'])
            ->where('name', $validated['name'])
            ->where('version', $validated['version'])
            ->where('id', '!=', $payrollRuleSet->id)
            ->exists();

        if ($exists) {
            return back()
                ->withErrors([
                    'version' => 'This rule set version already exists.',
                ])
                ->withInput();
        }

        $payrollRuleSet->update($validated);

        return redirect()
            ->route('payroll.rule-sets.index')
            ->with('success', 'Payroll rule set updated successfully.');
    }

    public function destroy(PayrollRuleSet $payrollRuleSet)
    {
        if ($payrollRuleSet->payrollRuns()->exists()) {
            return back()->with(
                'error',
                'This rule set is already used in payroll runs and cannot be deleted.'
            );
        }

        $payrollRuleSet->delete();

        return redirect()
            ->route('payroll.rule-sets.index')
            ->with('success', 'Payroll rule set deleted successfully.');
    }
}
