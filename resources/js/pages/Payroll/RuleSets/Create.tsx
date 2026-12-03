import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        tenant_id: '',
        country: 'Sri Lanka',
        name: '',
        version: '',
        effective_from: '',
        effective_to: '',
        status: 'active',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/payroll/rule-sets');
    };

    return (
        <>
            <Head title="Create Payroll Rule Set" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-3xl space-y-6">

                    <div>
                        <Link
                            href="/payroll/rule-sets"
                            className="text-sm font-medium text-blue-600 hover:text-blue-800"
                        >
                            ← Back to Rule Sets
                        </Link>

                        <h1 className="mt-3 text-2xl font-bold text-gray-900">
                            Create Payroll Rule Set
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Add a new payroll rule set and its effective period.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                    >
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            {/* Tenant ID */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Tenant ID *
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    value={data.tenant_id}
                                    onChange={(e) => setData('tenant_id', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    placeholder="Enter tenant ID"
                                    required
                                />

                                {errors.tenant_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.tenant_id}
                                    </p>
                                )}
                            </div>

                            {/* Country */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Country *
                                </label>

                                <input
                                    type="text"
                                    value={data.country}
                                    onChange={(e) => setData('country', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    placeholder="Enter country"
                                    required
                                />

                                {errors.country && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.country}
                                    </p>
                                )}
                            </div>

                            {/* Rule Set Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Rule Set Name *
                                </label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    placeholder="e.g. Sri Lanka Payroll Rules"
                                    required
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Version */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Version *
                                </label>

                                <input
                                    type="text"
                                    value={data.version}
                                    onChange={(e) => setData('version', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    placeholder="e.g. 1.0"
                                    required
                                />

                                {errors.version && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.version}
                                    </p>
                                )}
                            </div>

                            {/* Effective From */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Effective From *
                                </label>

                                <input
                                    type="date"
                                    value={data.effective_from}
                                    onChange={(e) => setData('effective_from', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    required
                                />

                                {errors.effective_from && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.effective_from}
                                    </p>
                                )}
                            </div>

                            {/* Effective To */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Effective To
                                </label>

                                <input
                                    type="date"
                                    min={data.effective_from || undefined}
                                    value={data.effective_to}
                                    onChange={(e) => setData('effective_to', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                />

                                {errors.effective_to && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.effective_to}
                                    </p>
                                )}
                            </div>

                            {/* Status */}
                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Status *
                                </label>

                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    required
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="draft">Draft</option>
                                </select>

                                {errors.status && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.status}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                            <Link
                                href="/payroll/rule-sets"
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Create Rule Set'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
