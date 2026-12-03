<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\EmployeeSalaryAssignment;
use App\Models\EmployeeSalaryComponent;
use App\Models\SalaryComponent;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmployeeSalaryComponentController extends Controller
{
    public function index()
    {
        $components = EmployeeSalaryComponent::with([
            'employeeSalaryAssignment.employee',
            'employeeSalaryAssignment.salaryStructure',
            'salaryComponent',
        ])
            ->latest()
            ->get();

        return Inertia::render(
            'Payroll/EmployeeSalaryComponents/Index',
            [
                'components' => $components,
            ]
        );
    }

    public function create()
    {
        return Inertia::render(
            'Payroll/EmployeeSalaryComponents/Create',
            [
                'assignments' => EmployeeSalaryAssignment::with([
                    'employee',
                    'salaryStructure',
                ])
                    ->where('status', 'active')
                    ->get(),

                'salaryComponents' => SalaryComponent::where(
                    'status',
                    'active'
                )->get(),
            ]
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_salary_assignment_id' => [
                'required',
                'exists:employee_salary_assignments,id',
            ],
            'salary_component_id' => [
                'required',
                'exists:salary_components,id',
            ],
            'amount' => [
                'nullable',
                'numeric',
                'min:0',
            ],
            'percentage' => [
                'nullable',
                'numeric',
                'min:0',
                'max:100',
            ],
            'formula' => [
                'nullable',
                'string',
            ],
            'effective_from' => [
                'required',
                'date',
            ],
            'effective_to' => [
                'nullable',
                'date',
                'after_or_equal:effective_from',
            ],
        ]);

        if (
            $validated['amount'] === null &&
            $validated['percentage'] === null &&
            empty($validated['formula'])
        ) {
            return back()
                ->withErrors([
                    'amount' => 'Enter an amount, percentage, or formula.',
                ])
                ->withInput();
        }

        EmployeeSalaryComponent::create($validated);

        return redirect()
            ->route('payroll.employee-salary-components.index')
            ->with(
                'success',
                'Employee salary override created successfully.'
            );
    }

    public function show(
        EmployeeSalaryComponent $employeeSalaryComponent
    ) {
        return Inertia::render(
            'Payroll/EmployeeSalaryComponents/Show',
            [
                'component' => $employeeSalaryComponent->load([
                    'employeeSalaryAssignment.employee',
                    'employeeSalaryAssignment.salaryStructure',
                    'salaryComponent',
                ]),
            ]
        );
    }

    public function edit(
        EmployeeSalaryComponent $employeeSalaryComponent
    ) {
        return Inertia::render(
            'Payroll/EmployeeSalaryComponents/Edit',
            [
                'component' => $employeeSalaryComponent->load([
                    'employeeSalaryAssignment',
                    'salaryComponent',
                ]),

                'assignments' => EmployeeSalaryAssignment::with([
                    'employee',
                    'salaryStructure',
                ])
                    ->where('status', 'active')
                    ->get(),

                'salaryComponents' => SalaryComponent::where(
                    'status',
                    'active'
                )->get(),
            ]
        );
    }

    public function update(
        Request $request,
        EmployeeSalaryComponent $employeeSalaryComponent
    ) {
        $validated = $request->validate([
            'employee_salary_assignment_id' => [
                'required',
                'exists:employee_salary_assignments,id',
            ],
            'salary_component_id' => [
                'required',
                'exists:salary_components,id',
            ],
            'amount' => [
                'nullable',
                'numeric',
                'min:0',
            ],
            'percentage' => [
                'nullable',
                'numeric',
                'min:0',
                'max:100',
            ],
            'formula' => [
                'nullable',
                'string',
            ],
            'effective_from' => [
                'required',
                'date',
            ],
            'effective_to' => [
                'nullable',
                'date',
                'after_or_equal:effective_from',
            ],
        ]);

        if (
            $validated['amount'] === null &&
            $validated['percentage'] === null &&
            empty($validated['formula'])
        ) {
            return back()
                ->withErrors([
                    'amount' => 'Enter an amount, percentage, or formula.',
                ])
                ->withInput();
        }

        $employeeSalaryComponent->update($validated);

        return redirect()
            ->route('payroll.employee-salary-components.index')
            ->with(
                'success',
                'Employee salary override updated successfully.'
            );
    }

    public function destroy(
        EmployeeSalaryComponent $employeeSalaryComponent
    ) {
        $employeeSalaryComponent->delete();

        return redirect()
            ->route('payroll.employee-salary-components.index')
            ->with(
                'success',
                'Employee salary override deleted successfully.'
            );
    }
}
