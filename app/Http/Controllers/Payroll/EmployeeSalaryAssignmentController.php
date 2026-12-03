<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\EmployeeSalaryAssignment;
use App\Models\SalaryStructure;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmployeeSalaryAssignmentController extends Controller
{
    public function index()
    {
        $assignments = EmployeeSalaryAssignment::with([
            'employee.personalDetail',
            'salaryStructure',
        ])
            ->latest()
            ->get()
            ->map(function ($assignment) {
                $employee = $assignment->employee;
                $personalDetail = $employee?->personalDetail;

                return [
                    'id' => $assignment->id,
                    'employee_id' => $assignment->employee_id,
                    'salary_structure_id' => $assignment->salary_structure_id,
                    'effective_from' => $assignment->effective_from,
                    'effective_to' => $assignment->effective_to,
                    'currency' => $assignment->currency,
                    'status' => $assignment->status,

                    'employee' => $employee ? [
                        'id' => $employee->id,
                        'employee_no' => $employee->employee_no,
                        'first_name' => $personalDetail?->first_name,
                        'last_name' => $personalDetail?->last_name,
                    ] : null,

                    'salary_structure' => $assignment->salaryStructure ? [
                        'id' => $assignment->salaryStructure->id,
                        'name' => $assignment->salaryStructure->name,
                        'code' => $assignment->salaryStructure->code,
                    ] : null,
                ];
            });

        return Inertia::render(
            'Payroll/EmployeeSalaryAssignments/Index',
            [
                'assignments' => $assignments,
            ]
        );
    }

    public function create()
    {
        $employees = Employee::with('personalDetail')
            ->get()
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,
                    'employee_no' => $employee->employee_no,
                    'first_name' => $employee->personalDetail?->first_name ?? '',
                    'last_name' => $employee->personalDetail?->last_name ?? '',
                ];
            });

        return Inertia::render(
            'Payroll/EmployeeSalaryAssignments/Create',
            [
                'employees' => $employees,
                'structures' => SalaryStructure::where(
                    'status',
                    'active'
                )->get(),
            ]
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => [
                'required',
                'exists:employees,id',
            ],
            'salary_structure_id' => [
                'required',
                'exists:salary_structures,id',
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
            'currency' => [
                'required',
                'string',
                'max:10',
            ],
            'status' => [
                'required',
                'string',
                'max:50',
            ],
        ]);

        EmployeeSalaryAssignment::create($validated);

        return redirect()
            ->route('payroll.employee-salary-assignments.index')
            ->with(
                'success',
                'Employee salary assignment created successfully.'
            );
    }

    public function show(
        EmployeeSalaryAssignment $employeeSalaryAssignment
    ) {
        return Inertia::render(
            'Payroll/EmployeeSalaryAssignments/Show',
            [
                'assignment' => $employeeSalaryAssignment->load([
                    'employee.personalDetail',
                    'salaryStructure.components.salaryComponent',
                    'components.salaryComponent',
                ]),
            ]
        );
    }

    public function edit(
        EmployeeSalaryAssignment $employeeSalaryAssignment
    ) {
        $employees = Employee::with('personalDetail')
            ->get()
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,
                    'employee_no' => $employee->employee_no,
                    'first_name' => $employee->personalDetail?->first_name ?? '',
                    'last_name' => $employee->personalDetail?->last_name ?? '',
                ];
            });

        return Inertia::render(
            'Payroll/EmployeeSalaryAssignments/Edit',
            [
                'assignment' => $employeeSalaryAssignment->load([
                    'employee.personalDetail',
                    'salaryStructure',
                    'components.salaryComponent',
                ]),
                'employees' => $employees,
                'structures' => SalaryStructure::where(
                    'status',
                    'active'
                )->get(),
            ]
        );
    }

    public function update(
        Request $request,
        EmployeeSalaryAssignment $employeeSalaryAssignment
    ) {
        $validated = $request->validate([
            'employee_id' => [
                'required',
                'exists:employees,id',
            ],
            'salary_structure_id' => [
                'required',
                'exists:salary_structures,id',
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
            'currency' => [
                'required',
                'string',
                'max:10',
            ],
            'status' => [
                'required',
                'string',
                'max:50',
            ],
        ]);

        $employeeSalaryAssignment->update($validated);

        return redirect()
            ->route('payroll.employee-salary-assignments.index')
            ->with(
                'success',
                'Employee salary assignment updated successfully.'
            );
    }

    public function destroy(
        EmployeeSalaryAssignment $employeeSalaryAssignment
    ) {
        $employeeSalaryAssignment->delete();

        return redirect()
            ->route('payroll.employee-salary-assignments.index')
            ->with(
                'success',
                'Employee salary assignment deleted successfully.'
            );
    }
}
