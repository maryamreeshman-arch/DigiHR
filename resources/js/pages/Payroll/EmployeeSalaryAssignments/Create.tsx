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

interface Props {
    employees: Employee[];
    structures: SalaryStructure[];
}

export default function Create({ employees, structures }: Props) {
    const [form, setForm] = useState({
        employee_id: '',
        salary_structure_id: '',
        effective_from: '',
        effective_to: '',
        currency: 'LKR',
        status: 'active',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        router.post('/payroll/employee-salary-assignments', form, {
            onError: (validationErrors) => {
                setErrors(validationErrors as Record<string, string>);
            },
            onFinish: () => setProcessing(false),
        });
    };

    const updateField = (field: string, value: string) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const inputClass =
        'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200';

    const labelClass =
        'mb-2 block text-sm font-semibold text-gray-800';

    const errorClass =
        'mt-1 text-sm font-medium text-red-600';

    return (
        <>
            <Head title="Create Employee Salary Assignment" />

            <div className="min-h-screen bg-gray-950 p-6">
                <div className="mx-auto max-w-4xl">

                    {/* Page Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-100">
                            Create Employee Salary Assignment
                        </h1>

                        <p className="mt-1 text-sm text-gray-400">
                            Assign a salary structure to an employee.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-lg"
                    >
                        {/* Employee */}
                        <div>
                            <label className={labelClass}>
                                Employee *
                            </label>

                            <select
                                value={form.employee_id}
                                onChange={(e) =>
                                    updateField('employee_id', e.target.value)
                                }
                                className={inputClass}
                                required
                            >
                                <option value="">
                                    Select Employee
                                </option>

                                {employees.map((employee) => (
                                    <option
                                        key={employee.id}
                                        value={employee.id}
                                        className="bg-white text-gray-900"
                                    >
                                        {employee.employee_no} - {employee.first_name} {employee.last_name}
                                    </option>
                                ))}
                            </select>

                            {errors.employee_id && (
                                <p className={errorClass}>
                                    {errors.employee_id}
                                </p>
                            )}
                        </div>

                        {/* Salary Structure */}
                        <div>
                            <label className={labelClass}>
                                Salary Structure *
                            </label>

                            <select
                                value={form.salary_structure_id}
                                onChange={(e) =>
                                    updateField('salary_structure_id', e.target.value)
                                }
                                className={inputClass}
                                required
                            >
                                <option value="">
                                    {structures.length === 0
                                        ? 'No Salary Structures Available'
                                        : 'Select Salary Structure'}
                                </option>

                                {structures.map((structure) => (
                                    <option
                                        key={structure.id}
                                        value={structure.id}
                                        className="bg-white text-gray-900"
                                    >
                                        {structure.code} - {structure.name}
                                    </option>
                                ))}
                            </select>

                            {errors.salary_structure_id && (
                                <p className={errorClass}>
                                    {errors.salary_structure_id}
                                </p>
                            )}

                            {structures.length === 0 && (
                                <p className="mt-2 text-sm font-medium text-amber-600">
                                    No salary structures found. Please create a salary structure first.
                                </p>
                            )}
                        </div>

                        {/* Effective Dates */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    Effective From *
                                </label>

                                <input
                                    type="date"
                                    value={form.effective_from}
                                    onChange={(e) =>
                                        updateField('effective_from', e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                />

                                {errors.effective_from && (
                                    <p className={errorClass}>
                                        {errors.effective_from}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Effective To
                                </label>

                                <input
                                    type="date"
                                    value={form.effective_to}
                                    min={form.effective_from || undefined}
                                    onChange={(e) =>
                                        updateField('effective_to', e.target.value)
                                    }
                                    className={inputClass}
                                />

                                {errors.effective_to && (
                                    <p className={errorClass}>
                                        {errors.effective_to}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Currency and Status */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    Currency *
                                </label>

                                <select
                                    value={form.currency}
                                    onChange={(e) =>
                                        updateField('currency', e.target.value)
                                    }
                                    className={inputClass}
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
                                    <p className={errorClass}>
                                        {errors.currency}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Status *
                                </label>

                                <select
                                    value={form.status}
                                    onChange={(e) =>
                                        updateField('status', e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>

                                {errors.status && (
                                    <p className={errorClass}>
                                        {errors.status}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-5 sm:flex-row">
                            <Link
                                href="/payroll/employee-salary-assignments"
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing || structures.length === 0}
                                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Assignment'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
