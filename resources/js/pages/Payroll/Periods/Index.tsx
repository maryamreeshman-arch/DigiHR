import { Head, Link, router } from '@inertiajs/react';

interface PayrollPeriod {
    id: number;
    name: string;
    period_start: string;
    period_end: string;
    payment_date: string | null;
    status: string;
}

interface PaginatedPeriods {
    data: PayrollPeriod[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

interface Props {
    periods: PaginatedPeriods;
}

export default function Index({ periods }: Props) {
    const deletePeriod = (id: number) => {
        if (confirm('Are you sure you want to delete this payroll period?')) {
            router.delete(`/payroll/periods/${id}`);
        }
    };

    const formatDate = (date: string | null) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('en-GB');
    };

    return (
        <>
            <Head title="Payroll Periods" />

            <div className="min-h-screen space-y-6 bg-gray-50 p-6 text-gray-900">

                {/* Page Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Payroll Periods
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Manage your organization's payroll periods.
                        </p>
                    </div>

                    <Link
                        href="/payroll/periods/create"
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Create Payroll Period
                    </Link>
                </div>

                {/* Payroll Periods Table */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">#</th>
                                    <th className="px-5 py-4 font-semibold">Period Name</th>
                                    <th className="px-5 py-4 font-semibold">Start Date</th>
                                    <th className="px-5 py-4 font-semibold">End Date</th>
                                    <th className="px-5 py-4 font-semibold">Payment Date</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                    <th className="px-5 py-4 text-center font-semibold">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {periods.data.length > 0 ? (
                                    periods.data.map((period, index) => (
                                        <tr
                                            key={period.id}
                                            className="transition-colors hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4 text-gray-700">
                                                {(periods.current_page - 1) * 15 + index + 1}
                                            </td>

                                            <td className="px-5 py-4 font-medium text-gray-900">
                                                {period.name}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {formatDate(period.period_start)}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {formatDate(period.period_end)}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {formatDate(period.payment_date)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                                                    {period.status}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Link
                                                        href={`/payroll/periods/${period.id}`}
                                                        className="font-medium text-blue-600 hover:text-blue-800"
                                                    >
                                                        View
                                                    </Link>

                                                    <Link
                                                        href={`/payroll/periods/${period.id}/edit`}
                                                        className="font-medium text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => deletePeriod(period.id)}
                                                        className="font-medium text-red-600 hover:text-red-800"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-5 py-10 text-center text-gray-600"
                                        >
                                            No payroll periods found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row">
                        <p className="text-sm text-gray-600">
                            Total: {periods.total} payroll periods
                        </p>

                        <div className="flex items-center gap-2">
                            {periods.prev_page_url && (
                                <Link
                                    href={periods.prev_page_url}
                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                    Previous
                                </Link>
                            )}

                            <span className="px-3 py-2 text-sm text-gray-700">
                                Page {periods.current_page} of {periods.last_page}
                            </span>

                            {periods.next_page_url && (
                                <Link
                                    href={periods.next_page_url}
                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                    Next
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
