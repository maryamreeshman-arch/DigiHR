import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        tenant_id: '',
        company_id: '',
        name: '',
        period_start: '',
        period_end: '',
        payment_date: '',
        status: 'open',
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/payroll/periods');
    };

    const inputClass =
        'w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2.5 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500';

    const labelClass =
        'mb-2 block text-sm font-medium text-gray-200';

    const errorClass =
        'mt-1 text-sm text-red-400';

    return (
        <>
            <Head title="Create Payroll Period" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                {/* Header */}
                <div>
                    <Link
                        href="/payroll/periods"
                        className="text-sm text-blue-400 hover:text-blue-300 hover:underline"
                    >
                        ← Back to Payroll Periods
                    </Link>

                    <h1 className="mt-4 text-2xl font-bold text-white">
                        Create Payroll Period
                    </h1>

                    <p className="mt-1 text-sm text-gray-400">
                        Create a new payroll period for your company.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={submit}
                    className="max-w-3xl space-y-6 rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg"
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Tenant ID */}
                        <div>
                            <label className={labelClass}>
                                Tenant ID *
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={data.tenant_id}
                                onChange={(e) =>
                                    setData('tenant_id', e.target.value)
                                }
                                placeholder="Enter tenant ID"
                                className={inputClass}
                                required
                            />

                            {errors.tenant_id && (
                                <p className={errorClass}>
                                    {errors.tenant_id}
                                </p>
                            )}
                        </div>

                        {/* Company ID */}
                        <div>
                            <label className={labelClass}>
                                Company ID *
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={data.company_id}
                                onChange={(e) =>
                                    setData('company_id', e.target.value)
                                }
                                placeholder="Enter company ID"
                                className={inputClass}
                                required
                            />

                            {errors.company_id && (
                                <p className={errorClass}>
                                    {errors.company_id}
                                </p>
                            )}
                        </div>

                        {/* Period Name */}
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Period Name *
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="Example: November 2026"
                                className={inputClass}
                                required
                            />

                            {errors.name && (
                                <p className={errorClass}>
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Period Start */}
                        <div>
                            <label className={labelClass}>
                                Period Start Date *
                            </label>

                            <input
                                type="date"
                                value={data.period_start}
                                onChange={(e) =>
                                    setData('period_start', e.target.value)
                                }
                                className={`${inputClass} [color-scheme:dark]`}
                                required
                            />

                            {errors.period_start && (
                                <p className={errorClass}>
                                    {errors.period_start}
                                </p>
                            )}
                        </div>

                        {/* Period End */}
                        <div>
                            <label className={labelClass}>
                                Period End Date *
                            </label>

                            <input
                                type="date"
                                value={data.period_end}
                                onChange={(e) =>
                                    setData('period_end', e.target.value)
                                }
                                className={`${inputClass} [color-scheme:dark]`}
                                required
                            />

                            {errors.period_end && (
                                <p className={errorClass}>
                                    {errors.period_end}
                                </p>
                            )}
                        </div>

                        {/* Payment Date */}
                        <div>
                            <label className={labelClass}>
                                Payment Date
                            </label>

                            <input
                                type="date"
                                value={data.payment_date}
                                onChange={(e) =>
                                    setData('payment_date', e.target.value)
                                }
                                className={`${inputClass} [color-scheme:dark]`}
                            />

                            {errors.payment_date && (
                                <p className={errorClass}>
                                    {errors.payment_date}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div>
                            <label className={labelClass}>
                                Status *
                            </label>

                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className={inputClass}
                                required
                            >
                                <option value="draft">Draft</option>
                                <option value="open">Open</option>
                                <option value="closed">Closed</option>
                            </select>

                            {errors.status && (
                                <p className={errorClass}>
                                    {errors.status}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap justify-end gap-3 border-t border-gray-700 pt-5">
                        <Link
                            href="/payroll/periods"
                            className="rounded-lg border border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Create Period'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
