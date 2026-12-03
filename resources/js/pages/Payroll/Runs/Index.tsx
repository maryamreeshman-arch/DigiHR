import { Head, Link } from '@inertiajs/react';

interface PayrollRun {
    id: number;
    run_number: number;
    status: string;
    company?: {
        id: number;
        name: string;
    } | null;
    payroll_period?: {
        id: number;
        name: string;
        period_start: string;
        period_end: string;
        payment_date: string;
    } | null;
    rule_set?: {
        id: number;
        name: string;
    } | null;
    creator?: {
        id: number;
        name: string;
    } | null;
    approver?: {
        id: number;
        name: string;
    } | null;
}

interface Props {
    runs: PayrollRun[];
}

export default function Index({ runs = [] }: Props) {
    return (
        <>
            <Head title="Payroll Runs" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Payroll Runs
                        </h1>

                        <p className="mt-1 text-sm text-gray-400">
                            Manage and view employee payroll calculations.
                        </p>
                    </div>

                    <Link
                        href="/payroll/runs/create"
                        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Create Payroll Run
                    </Link>
                </div>

                {/* Payroll Runs Table */}
                <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-900 shadow-sm">

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">

                            <thead className="bg-gray-800">
                                <tr>
                                    <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Run Number
                                    </th>

                                    <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Company
                                    </th>

                                    <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Payroll Period
                                    </th>

                                    <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Rule Set
                                    </th>

                                    <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Status
                                    </th>

                                    <th className="px-4 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-300">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-700 bg-gray-900">

                                {runs.length > 0 ? (
                                    runs.map((run) => (
                                        <tr
                                            key={run.id}
                                            className="hover:bg-gray-800"
                                        >
                                            <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-white">
                                                #{run.run_number}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                {run.company?.name ?? '-'}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                {run.payroll_period?.name ?? '-'}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                {run.rule_set?.name ?? 'Not assigned'}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4">
                                                <span className="inline-flex rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-gray-100">
                                                    {run.status}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-center">
                                                <Link
                                                    href={`/payroll/runs/${run.id}`}
                                                    className="font-medium text-blue-400 hover:text-blue-300"
                                                >
                                                    View Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-4 py-12 text-center text-sm text-gray-400"
                                        >
                                            No payroll runs found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </>
    );
}
