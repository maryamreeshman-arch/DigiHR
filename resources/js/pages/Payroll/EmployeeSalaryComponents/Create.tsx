import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string;
    last_name: string;
}

interface SalaryStructure {
    id: number;
    name: string;
}

interface Assignment {
    id: number;
    employee?: Employee;
    salaryStructure?: SalaryStructure;
}

interface SalaryComponent {
    id: number;
    name: string;
    code: string;
    component_type: string;
}

interface Props {
    assignments: Assignment[];
    salaryComponents: SalaryComponent[];
}

export default function Create({ assignments, salaryComponents }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        employee_salary_assignment_id: '',
        salary_component_id: '',
        amount: '',
        percentage: '',
        formula: '',
        effective_from: '',
        effective_to: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post('/payroll/employee-salary-components');
    };

    return (
        <>
            <Head title="Add Employee Salary Override" />

            <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold">
                            Add Employee Salary Override
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Add an employee-specific salary component.
                        </p>
                    </div>

                    <form
                        onSubmit={submit}
                        className="space-y-6 rounded-lg bg-white p-6 shadow"
                    >
                        {/* Employee Salary Assignment */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Employee Salary Assignment *
                            </label>

                            <select
                                value={data.employee_salary_assignment_id}
                                onChange={(e) =>
                                    setData('employee_salary_assignment_id', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            >
                                <option value="">Select Assignment</option>

                                {assignments.map((assignment) => (
                                    <option key={assignment.id} value={assignment.id}>
                                        {assignment.employee
                                            ? `${assignment.employee.employee_no} - ${assignment.employee.first_name} ${assignment.employee.last_name}`
                                            : `Assignment #${assignment.id}`}
                                        {' - '}
                                        {assignment.salaryStructure?.name ?? 'No Structure'}
                                    </option>
                                ))}
                            </select>

                            {errors.employee_salary_assignment_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.employee_salary_assignment_id}
                                </p>
                            )}
                        </div>

                        {/* Salary Component */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Salary Component *
                            </label>

                            <select
                                value={data.salary_component_id}
                                onChange={(e) =>
                                    setData('salary_component_id', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            >
                                <option value="">Select Salary Component</option>

                                {salaryComponents.map((component) => (
                                    <option key={component.id} value={component.id}>
                                        {component.code} - {component.name}
                                    </option>
                                ))}
                            </select>

                            {errors.salary_component_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.salary_component_id}
                                </p>
                            )}
                        </div>

                        {/* Amount */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Amount
                            </label>

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.amount}
                                onChange={(e) => setData('amount', e.target.value)}
                                placeholder="Enter fixed amount"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.amount && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.amount}
                                </p>
                            )}
                        </div>

                        {/* Percentage */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Percentage (%)
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.01"
                                value={data.percentage}
                                onChange={(e) => setData('percentage', e.target.value)}
                                placeholder="Enter percentage"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.percentage && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.percentage}
                                </p>
                            )}
                        </div>

                        {/* Formula */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Formula
                            </label>

                            <textarea
                                value={data.formula}
                                onChange={(e) => setData('formula', e.target.value)}
                                rows={3}
                                placeholder="Enter calculation formula (optional)"
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.formula && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.formula}
                                </p>
                            )}
                        </div>

                        <p className="text-sm text-gray-500">
                            Enter at least one value: Amount, Percentage, or Formula.
                        </p>

                        {/* Effective From */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Effective From *
                            </label>

                            <input
                                type="date"
                                value={data.effective_from}
                                onChange={(e) => setData('effective_from', e.target.value)}
                                required
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.effective_from && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.effective_from}
                                </p>
                            )}
                        </div>

                        {/* Effective To */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Effective To
                            </label>

                            <input
                                type="date"
                                min={data.effective_from || undefined}
                                value={data.effective_to}
                                onChange={(e) => setData('effective_to', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.effective_to && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.effective_to}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 border-t pt-5">
                            <Link
                                href="/payroll/employee-salary-components"
                                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Override'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
