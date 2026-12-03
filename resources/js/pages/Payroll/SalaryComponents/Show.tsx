import { Head, Link } from '@inertiajs/react';

interface SalaryComponent {
    id: number;
    tenant_id: number;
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
    created_at: string;
}

interface Props {
    component: SalaryComponent;
}

export default function Show({ component }: Props) {
    const formatDate = (date: string) => {
        return date ? new Date(date).toLocaleDateString('en-GB') : '-';
    };

    const BooleanValue = ({ value }: { value: boolean }) => (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                value
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
            }`}
        >
            {value ? 'Yes' : 'No'}
        </span>
    );

    return (
        <>
            <Head title="Salary Component Details" />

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
                            Salary Component Details
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            View salary component information and settings.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-5">
                            <h2 className="text-lg font-semibold text-gray-900">
                                {component.name}
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Component Code: {component.code}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Tenant ID
                                </p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {component.tenant_id}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Component Code
                                </p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {component.code}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Component Name
                                </p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {component.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Component Type
                                </p>
                                <p className="mt-1 font-semibold capitalize text-gray-900">
                                    {component.component_type}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Calculation Method
                                </p>
                                <p className="mt-1 font-semibold capitalize text-gray-900">
                                    {component.calculation_method}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Priority
                                </p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {component.priority}
                                </p>
                            </div>

                            <div className="sm:col-span-2">
                                <p className="text-sm font-medium text-gray-500">
                                    Formula
                                </p>
                                <p className="mt-1 whitespace-pre-wrap text-sm text-gray-900">
                                    {component.formula || '-'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Taxable
                                </p>
                                <div className="mt-2">
                                    <BooleanValue value={component.taxable} />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    EPF Applicable
                                </p>
                                <div className="mt-2">
                                    <BooleanValue value={component.epf_applicable} />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    ETF Applicable
                                </p>
                                <div className="mt-2">
                                    <BooleanValue value={component.etf_applicable} />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Recurring
                                </p>
                                <div className="mt-2">
                                    <BooleanValue value={component.recurring} />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Status
                                </p>
                                <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-700">
                                    {component.status}
                                </span>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Created At
                                </p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {formatDate(component.created_at)}
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-5">
                            <Link
                                href="/payroll/salary-components"
                                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                                Back
                            </Link>

                            <Link
                                href={`/payroll/salary-components/${component.id}/edit`}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                Edit Component
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
