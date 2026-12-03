import { Head, Link } from '@inertiajs/react';

interface PayrollRuleSet {
    id: number;
    tenant_id: number;
    country: string;
    name: string;
    version: string;
    effective_from: string;
    effective_to: string | null;
    status: string;
    created_at: string;
    updated_at: string;
}

interface Props {
    ruleSet: PayrollRuleSet;
}

export default function Show({ ruleSet }: Props) {
    const formatDate = (date: string | null) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('en-GB');
    };

    return (
        <>
            <Head title="Payroll Rule Set Details" />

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
                            Payroll Rule Set Details
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            View payroll rule set information.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-5">
                            <h2 className="text-lg font-semibold text-gray-900">
                                {ruleSet.name}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Version {ruleSet.version}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Tenant ID
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {ruleSet.tenant_id}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Country
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {ruleSet.country}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Rule Set Name
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {ruleSet.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Version
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {ruleSet.version}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Effective From
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {formatDate(ruleSet.effective_from)}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Effective To
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {formatDate(ruleSet.effective_to)}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Status
                                </p>
                                <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-700">
                                    {ruleSet.status}
                                </span>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Created At
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {formatDate(ruleSet.created_at)}
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-5">
                            <Link
                                href="/payroll/rule-sets"
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                                Back
                            </Link>

                            <Link
                                href={`/payroll/rule-sets/${ruleSet.id}/edit`}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                Edit Rule Set
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
