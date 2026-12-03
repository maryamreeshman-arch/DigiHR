import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface PayrollPeriod {
    id: number;
    tenant_id: number;
    company_id: number;
    name: string;
    period_start: string;
    period_end: string;
    payment_date: string | null;
    status: string;
}

interface Props {
    period: PayrollPeriod;
}

export default function Edit({ period }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        tenant_id: String(period.tenant_id),
        company_id: String(period.company_id),
        name: period.name,
        period_start: period.period_start?.substring(0, 10) || '',
        period_end: period.period_end?.substring(0, 10) || '',
        payment_date: period.payment_date?.substring(0, 10) || '',
        status: period.status,
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        put(`/payroll/periods/${period.id}`);
    };

    return (
        <>
            <Head title="Edit Payroll Period" />

            <div className="space-y-6 p-6">
                <div>
                    <Link
                        href="/payroll/periods"
                        className="text-sm text-blue-600 hover:underline"
                    >
                        ← Back to Payroll Periods
                    </Link>

                    <h1 className="mt-3 text-2xl font-bold text-gray-900">
                        Edit Payroll Period
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Update the payroll period details.
                    </p>
                </div>

                <form
                    onSubmit={submit}
                    className="max-w-3xl space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Tenant ID *
                            </label>

                            <input
                                type="number"
                                value={data.tenant_id}
                                onChange={(e) =>
                                    setData('tenant_id', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            />

                            {errors.tenant_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.tenant_id}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Company ID *
                            </label>

                            <input
                                type="number"
                                value={data.company_id}
                                onChange={(e) =>
                                    setData('company_id', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            />

                            {errors.company_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.company_id}
                                </p>
                            )}
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Period Name *
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Period Start Date *
                            </label>

                            <input
                                type="date"
                                value={data.period_start}
                                onChange={(e) =>
                                    setData('period_start', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            />

                            {errors.period_start && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.period_start}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Period End Date *
                            </label>

                            <input
                                type="date"
                                value={data.period_end}
                                onChange={(e) =>
                                    setData('period_end', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                required
                            />

                            {errors.period_end && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.period_end}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Payment Date
                            </label>

                            <input
                                type="date"
                                value={data.payment_date}
                                onChange={(e) =>
                                    setData('payment_date', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            {errors.payment_date && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.payment_date}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Status *
                            </label>

                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            >
                                <option value="draft">Draft</option>
                                <option value="open">Open</option>
                                <option value="closed">Closed</option>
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
                            href="/payroll/periods"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Updating...' : 'Update Period'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
