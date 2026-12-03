import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string;
    last_name: string;
}

interface SalaryStructure {
    id: number;
    name: string;
    code: string;
}

interface Assignment {
    id: number;
    employee_id: number;
    salary_structure_id: number;
    effective_from: string;
    effective_to: string | null;
    currency: string;
    status: string;
}

interface Props {
    assignment: Assignment;
    employees: Employee[];
    structures: SalaryStructure[];
}

export default function Edit({
    assignment,
    employees,
    structures,
}: Props) {
    const [form, setForm] = useState({
        employee_id: String(assignment.employee_id),
        salary_structure_id: String(assignment.salary_structure_id),
        effective_from: assignment.effective_from,
        effective_to: assignment.effective_to ?? '',
        currency: assignment.currency,
        status: assignment.status,
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const updateField = (field: string, value: string) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        router.put(
            `/payroll/employee-salary-assignments/${assignment.id}`,
            form,
            {
                onError: (validationErrors) => {
                    setErrors(validationErrors as Record<string, string>);
                },
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <>
            <Head title="Edit Employee Salary Assignment" />

            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Edit Employee Salary Assignment
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Update the employee salary assignment details.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl space-y-6 rounded-lg border bg-white p-6 shadow-sm"
                >
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Employee *
                        </label>

                        <select
                            value={form.employee_id}
                            onChange={(e) =>
                                updateField('employee_id', e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 p-2.5"
                            required
                        >
                            <option value="">Select Employee</option>

                            {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                    {employee.employee_no} - {employee.first_name}{' '}
                                    {employee.last_name}
                                </option>
                            ))}
                        </select>

                        {errors.employee_id && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.employee_id}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Salary Structure *
                        </label>

                        <select
                            value={form.salary_structure_id}
                            onChange={(e) =>
                                updateField('salary_structure_id', e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 p-2.5"
                            required
                        >
                            <option value="">Select Salary Structure</option>

                            {structures.map((structure) => (
                                <option key={structure.id} value={structure.id}>
                                    {structure.code} - {structure.name}
                                </option>
                            ))}
                        </select>

                        {errors.salary_structure_id && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.salary_structure_id}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Effective From *
                            </label>

                            <input
                                type="date"
                                value={form.effective_from}
                                onChange={(e) =>
                                    updateField('effective_from', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 p-2.5"
                                required
                            />

                            {errors.effective_from && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.effective_from}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Effective To
                            </label>

                            <input
                                type="date"
                                value={form.effective_to}
                                min={form.effective_from || undefined}
                                onChange={(e) =>
                                    updateField('effective_to', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 p-2.5"
                            />

                            {errors.effective_to && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.effective_to}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Currency *
                            </label>

                            <select
                                value={form.currency}
                                onChange={(e) =>
                                    updateField('currency', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 p-2.5"
                                required
                            >
                                <option value="LKR">LKR - Sri Lankan Rupee</option>
                                <option value="USD">USD - US Dollar</option>
                                <option value="AED">AED - UAE Dirham</option>
                                <option value="MVR">MVR - Maldivian Rufiyaa</option>
                                <option value="QAR">QAR - Qatari Riyal</option>
                                <option value="SAR">SAR - Saudi Riyal</option>
                            </select>

                            {errors.currency && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.currency}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Status *
                            </label>

                            <select
                                value={form.status}
                                onChange={(e) =>
                                    updateField('status', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 p-2.5"
                                required
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>

                            {errors.status && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.status}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 border-t pt-5">
                        <Link
                            href="/payroll/employee-salary-assignments"
                            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Updating...' : 'Update Assignment'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
