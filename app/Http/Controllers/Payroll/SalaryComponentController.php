<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\SalaryComponent;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SalaryComponentController extends Controller
{
    public function index()
    {
        $components = SalaryComponent::latest()->get();

        return Inertia::render('Payroll/SalaryComponents/Index', [
            'components' => $components,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/SalaryComponents/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tenant_id' => ['required', 'exists:tenants,id'],
            'code' => ['required', 'string', 'max:50'],
            'name' => ['required', 'string', 'max:255'],
            'component_type' => ['required', 'string', 'max:50'],
            'calculation_method' => ['required', 'string', 'max:50'],
            'formula' => ['nullable', 'string'],
            'taxable' => ['required', 'boolean'],
            'epf_applicable' => ['required', 'boolean'],
            'etf_applicable' => ['required', 'boolean'],
            'recurring' => ['required', 'boolean'],
            'priority' => ['required', 'integer', 'min:0'],
            'status' => ['required', 'string', 'max:50'],
        ]);

        $exists = SalaryComponent::where('tenant_id', $validated['tenant_id'])
            ->where('code', $validated['code'])
            ->exists();

        if ($exists) {
            return back()
                ->withErrors(['code' => 'This component code already exists.'])
                ->withInput();
        }

        SalaryComponent::create($validated);

        return redirect()
            ->route('payroll.salary-components.index')
            ->with('success', 'Salary component created successfully.');
    }

    public function show(SalaryComponent $salaryComponent)
    {
        return Inertia::render('Payroll/SalaryComponents/Show', [
            'component' => $salaryComponent,
        ]);
    }

    public function edit(SalaryComponent $salaryComponent)
    {
        return Inertia::render('Payroll/SalaryComponents/Edit', [
            'component' => $salaryComponent,
        ]);
    }

    public function update(Request $request, SalaryComponent $salaryComponent)
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50'],
            'name' => ['required', 'string', 'max:255'],
            'component_type' => ['required', 'string', 'max:50'],
            'calculation_method' => ['required', 'string', 'max:50'],
            'formula' => ['nullable', 'string'],
            'taxable' => ['required', 'boolean'],
            'epf_applicable' => ['required', 'boolean'],
            'etf_applicable' => ['required', 'boolean'],
            'recurring' => ['required', 'boolean'],
            'priority' => ['required', 'integer', 'min:0'],
            'status' => ['required', 'string', 'max:50'],
        ]);

        $exists = SalaryComponent::where('tenant_id', $salaryComponent->tenant_id)
            ->where('code', $validated['code'])
            ->where('id', '!=', $salaryComponent->id)
            ->exists();

        if ($exists) {
            return back()
                ->withErrors(['code' => 'This component code already exists.'])
                ->withInput();
        }

        $salaryComponent->update($validated);

        return redirect()
            ->route('payroll.salary-components.index')
            ->with('success', 'Salary component updated successfully.');
    }

    public function destroy(SalaryComponent $salaryComponent)
    {
        if (
            $salaryComponent->salaryStructureComponents()->exists() ||
            $salaryComponent->employeeSalaryComponents()->exists() ||
            $salaryComponent->payrollLineItems()->exists()
        ) {
            return back()->with(
                'error',
                'This salary component is already in use and cannot be deleted.'
            );
        }

        $salaryComponent->delete();

        return redirect()
            ->route('payroll.salary-components.index')
            ->with('success', 'Salary component deleted successfully.');
    }
}
