<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\PayrollPeriod;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PayrollPeriodController extends Controller
{
    public function index()
    {
        $periods = PayrollPeriod::with(['company'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Payroll/Periods/Index', [
            'periods' => $periods,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/Periods/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tenant_id' => ['required', 'exists:tenants,id'],
            'company_id' => ['required', 'exists:companies,id'],
            'name' => ['required', 'string', 'max:255'],
            'period_start' => ['required', 'date'],
            'period_end' => [
                'required',
                'date',
                'after_or_equal:period_start',
            ],
            'payment_date' => ['nullable', 'date'],
            'status' => ['required', 'string', 'max:50'],
        ]);

        PayrollPeriod::create($validated);

        return redirect()
            ->route('payroll.periods.index')
            ->with('success', 'Payroll period created successfully.');
    }

    public function show(PayrollPeriod $period)
    {
        $period->load('company');

        return Inertia::render('Payroll/Periods/Show', [
            'period' => $period,
        ]);
    }

    public function edit(PayrollPeriod $period)
    {
        return Inertia::render('Payroll/Periods/Edit', [
            'period' => $period,
        ]);
    }

    public function update(Request $request, PayrollPeriod $period)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'period_start' => ['required', 'date'],
            'period_end' => [
                'required',
                'date',
                'after_or_equal:period_start',
            ],
            'payment_date' => ['nullable', 'date'],
            'status' => ['required', 'string', 'max:50'],
        ]);

        $period->update($validated);

        return redirect()
            ->route('payroll.periods.index')
            ->with('success', 'Payroll period updated successfully.');
    }

    public function destroy(PayrollPeriod $period)
    {
        $period->delete();

        return redirect()
            ->route('payroll.periods.index')
            ->with('success', 'Payroll period deleted successfully.');
    }
}
