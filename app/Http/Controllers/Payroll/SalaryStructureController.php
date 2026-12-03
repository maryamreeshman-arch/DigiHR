<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\SalaryStructure;
use App\Models\SalaryComponent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SalaryStructureController extends Controller
{
    public function index()
    {
        $structures = SalaryStructure::with('components.salaryComponent')
            ->latest()
            ->get();

        return Inertia::render('Payroll/SalaryStructures/Index', [
            'structures' => $structures,
        ]);
    }

    public function create()
    {
        return Inertia::render('Payroll/SalaryStructures/Create', [
            'components' => SalaryComponent::where('status', 'active')
                ->orderBy('priority')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tenant_id' => ['required', 'exists:tenants,id'],
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'string', 'max:50'],

            'components' => ['nullable', 'array'],
            'components.*.salary_component_id' => [
                'required',
                'exists:salary_components,id',
            ],
            'components.*.fixed_amount' => ['nullable', 'numeric', 'min:0'],
            'components.*.percentage' => ['nullable', 'numeric', 'min:0'],
            'components.*.formula' => ['nullable', 'string'],
            'components.*.sequence' => ['required', 'integer', 'min:0'],
        ]);

        DB::transaction(function () use ($validated) {
            $structure = SalaryStructure::create([
                'tenant_id' => $validated['tenant_id'],
                'name' => $validated['name'],
                'code' => $validated['code'],
                'description' => $validated['description'] ?? null,
                'status' => $validated['status'],
            ]);

            foreach ($validated['components'] ?? [] as $component) {
                $structure->components()->create($component);
            }
        });

        return redirect()
            ->route('payroll.salary-structures.index')
            ->with('success', 'Salary structure created successfully.');
    }

    public function show(SalaryStructure $salaryStructure)
    {
        return Inertia::render('Payroll/SalaryStructures/Show', [
            'structure' => $salaryStructure->load(
                'components.salaryComponent'
            ),
        ]);
    }

    public function edit(SalaryStructure $salaryStructure)
    {
        return Inertia::render('Payroll/SalaryStructures/Edit', [
            'structure' => $salaryStructure->load(
                'components.salaryComponent'
            ),
            'components' => SalaryComponent::where('status', 'active')
                ->orderBy('priority')
                ->get(),
        ]);
    }

    public function update(
        Request $request,
        SalaryStructure $salaryStructure
    ) {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'string', 'max:50'],

            'components' => ['nullable', 'array'],
            'components.*.salary_component_id' => [
                'required',
                'exists:salary_components,id',
            ],
            'components.*.fixed_amount' => ['nullable', 'numeric', 'min:0'],
            'components.*.percentage' => ['nullable', 'numeric', 'min:0'],
            'components.*.formula' => ['nullable', 'string'],
            'components.*.sequence' => ['required', 'integer', 'min:0'],
        ]);

        DB::transaction(function () use ($validated, $salaryStructure) {
            $salaryStructure->update([
                'name' => $validated['name'],
                'code' => $validated['code'],
                'description' => $validated['description'] ?? null,
                'status' => $validated['status'],
            ]);

            $salaryStructure->components()->delete();

            foreach ($validated['components'] ?? [] as $component) {
                $salaryStructure->components()->create($component);
            }
        });

        return redirect()
            ->route('payroll.salary-structures.index')
            ->with('success', 'Salary structure updated successfully.');
    }

    public function destroy(SalaryStructure $salaryStructure)
    {
        if ($salaryStructure->employeeSalaryAssignments()->exists()) {
            return back()->with(
                'error',
                'This salary structure is assigned to employees and cannot be deleted.'
            );
        }

        $salaryStructure->delete();

        return redirect()
            ->route('payroll.salary-structures.index')
            ->with('success', 'Salary structure deleted successfully.');
    }
}
