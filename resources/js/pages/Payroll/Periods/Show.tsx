import { Head, Link } from '@inertiajs/react';

interface PayrollPeriod {
    id: number;
    tenant_id: number;
    company_id: number;
    name: string;
    period_start: string;
    period_end: string;
    payment_date: string | null;
    status: string;
    created_at: string;
    updated_at: string;
}

interface Props {
    period: PayrollPeriod;
}

export default function Show({ period }: Props) {
    const formatDate = (date: string | null) => {
        if (!date) return '-';

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <>
            <Head title="Payroll Period Details" />

            <div className="space-y-6 p-6">
                <div>
                    <Link
                        href="/payroll/periods"
                        className="text-sm text-blue-600 hover:underline"
                    >
                        ← Back to Payroll Periods
                    </Link>

                    <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Payroll Period Details
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                View complete payroll period information.
                            </p>
                        </div>

                        <Link
                            href={`/payroll/periods/${period.id}/edit`}
                            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Edit Payroll Period
                        </Link>
                    </div>
                </div>

                <div className="max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-6 py-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {period.name}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Payroll Period #{period.id}
                                </p>
                            </div>

                            <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium capitalize text-gray-700">
                                {period.status}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
                        <div>
                            <p className="text-sm text-gray-500">Tenant ID</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {period.tenant_id}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Company ID</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {period.company_id}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Period Name</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {period.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Status</p>
                            <p className="mt-1 font-semibold capitalize text-gray-900">
                                {period.status}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Start Date</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {formatDate(period.period_start)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">End Date</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {formatDate(period.period_end)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Payment Date</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {formatDate(period.payment_date)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Created At</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {formatDate(period.created_at)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Last Updated</p>
                            <p className="mt-1 font-semibold text-gray-900">
                                {formatDate(period.updated_at)}
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end border-t border-gray-200 px-6 py-4">
                        <Link
                            href="/payroll/periods"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Back to List
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
