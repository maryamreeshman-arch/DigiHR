import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface SalaryComponent {
    id: number;
    code: string;
    name: string;
    component_type: string;
    calculation_method: string;
    formula: string | null;
    taxable: boolean;
    epf_applicable: boolean;
    etf_applicable: boolean;
    recurring: boolean;
    priority: number;
    status: string;
}

interface Props {
    component: SalaryComponent;
}

export default function Edit({ component }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        code: component.code ?? '',
        name: component.name ?? '',
        component_type: component.component_type ?? 'earning',
        calculation_method: component.calculation_method ?? 'fixed',
        formula: component.formula ?? '',
        taxable: Boolean(component.taxable),
        epf_applicable: Boolean(component.epf_applicable),
        etf_applicable: Boolean(component.etf_applicable),
        recurring: Boolean(component.recurring),
        priority: String(component.priority ?? 1),
        status: component.status ?? 'active',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        put(`/payroll/salary-components/${component.id}`);
    };

    const inputClass =
        'w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200';

    return (
        <>
            <Head title="Edit Salary Component" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div>
                        <Link
                            href="/payroll/salary-components"
                            className="text-sm font-medium text-blue-600 hover:text-blue-800"
                        >
                            ← Back to Salary Components
                        </Link>

                        <h1 className="mt-3 text-2xl font-bold text-gray-900">
                            Edit Salary Component
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Update salary component information and settings.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                    >
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Component Code *
                                </label>
                                <input
                                    type="text"
                                    value={data.code}
                                    onChange={(e) =>
                                        setData('code', e.target.value.toUpperCase())
                                    }
                                    className={inputClass}
                                    required
                                />
                                {errors.code && (
                                    <p className="mt-1 text-sm text-red-600">{errors.code}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Component Name *
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Component Type *
                                </label>
                                <select
                                    value={data.component_type}
                                    onChange={(e) =>
                                        setData('component_type', e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                >
                                    <option value="earning">Earning</option>
                                    <option value="deduction">Deduction</option>
                                    <option value="employer_contribution">
                                        Employer Contribution
                                    </option>
                                </select>
                                {errors.component_type && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.component_type}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Calculation Method *
                                </label>
                                <select
                                    value={data.calculation_method}
                                    onChange={(e) =>
                                        setData('calculation_method', e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                >
                                    <option value="fixed">Fixed Amount</option>
                                    <option value="percentage">Percentage</option>
                                    <option value="formula">Formula</option>
                                    <option value="quantity_rate">Quantity × Rate</option>
                                </select>
                                {errors.calculation_method && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.calculation_method}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Priority *
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={data.priority}
                                    onChange={(e) => setData('priority', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                                {errors.priority && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.priority}
                                    </p>
                                )}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Formula
                                </label>
                                <textarea
                                    rows={3}
                                    value={data.formula}
                                    onChange={(e) => setData('formula', e.target.value)}
                                    className={inputClass}
                                    placeholder="Enter formula if applicable"
                                />
                                {errors.formula && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.formula}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4 border-t border-gray-200 pt-5">
                            <h2 className="text-base font-semibold text-gray-900">
                                Component Settings
                            </h2>

                            {([
                                ['taxable', 'Taxable'],
                                ['epf_applicable', 'EPF Applicable'],
                                ['etf_applicable', 'ETF Applicable'],
                                ['recurring', 'Recurring Component'],
                            ] as const).map(([field, label]) => (
                                <label
                                    key={field}
                                    className="flex items-center gap-3 text-sm text-gray-700"
                                >
                                    <input
                                        type="checkbox"
                                        checked={data[field]}
                                        onChange={(e) =>
                                            setData(field, e.target.checked)
                                        }
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Status *
                            </label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className={inputClass}
                                required
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="draft">Draft</option>
                            </select>
                            {errors.status && (
                                <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                            <Link
                                href="/payroll/salary-components"
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Component'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
