import { Head, Link, router } from '@inertiajs/react';

interface PayrollRuleSet {
    id: number;
    tenant_id: number;
    country: string;
    name: string;
    version: string;
    effective_from: string;
    effective_to: string | null;
    status: string;
}

interface Props {
    ruleSets: PayrollRuleSet[];
}

export default function Index({ ruleSets }: Props) {
    const deleteRuleSet = (id: number) => {
        if (
            confirm(
                'Are you sure you want to delete this payroll rule set?'
            )
        ) {
            router.delete(`/payroll/rule-sets/${id}`);
        }
    };

    const formatDate = (date: string | null) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('en-GB');
    };

    return (
        <>
            <Head title="Payroll Rule Sets" />

            <div className="min-h-screen space-y-6 bg-gray-50 p-6 text-gray-900">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Payroll Rule Sets
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Manage payroll rules and statutory rule versions.
                        </p>
                    </div>

                    <Link
                        href="/payroll/rule-sets/create"
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Create Rule Set
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">#</th>
                                    <th className="px-5 py-4 font-semibold">Country</th>
                                    <th className="px-5 py-4 font-semibold">Rule Set Name</th>
                                    <th className="px-5 py-4 font-semibold">Version</th>
                                    <th className="px-5 py-4 font-semibold">Effective From</th>
                                    <th className="px-5 py-4 font-semibold">Effective To</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                    <th className="px-5 py-4 text-center font-semibold">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {ruleSets.length > 0 ? (
                                    ruleSets.map((ruleSet, index) => (
                                        <tr
                                            key={ruleSet.id}
                                            className="transition-colors hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4 text-gray-700">
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {ruleSet.country}
                                            </td>

                                            <td className="px-5 py-4 font-medium text-gray-900">
                                                {ruleSet.name}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {ruleSet.version}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {formatDate(ruleSet.effective_from)}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {formatDate(ruleSet.effective_to)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                                                    {ruleSet.status}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Link
                                                        href={`/payroll/rule-sets/${ruleSet.id}`}
                                                        className="font-medium text-blue-600 hover:text-blue-800"
                                                    >
                                                        View
                                                    </Link>

                                                    <Link
                                                        href={`/payroll/rule-sets/${ruleSet.id}/edit`}
                                                        className="font-medium text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => deleteRuleSet(ruleSet.id)}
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
                                            colSpan={8}
                                            className="px-5 py-10 text-center text-gray-600"
                                        >
                                            No payroll rule sets found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t border-gray-200 px-5 py-4">
                        <p className="text-sm text-gray-600">
                            Total: {ruleSets.length} payroll rule sets
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
