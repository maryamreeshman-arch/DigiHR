import { Head, Link, router } from '@inertiajs/react';

interface SalaryComponent {
    id: number;
    code: string;
    name: string;
    component_type: string;
    calculation_method: string;
    taxable: boolean;
    epf_applicable: boolean;
    etf_applicable: boolean;
    recurring: boolean;
    priority: number;
    status: string;
}

interface Props {
    components: SalaryComponent[];
}

export default function Index({ components }: Props) {
    const deleteComponent = (id: number) => {
        if (
            confirm('Are you sure you want to delete this salary component?')
        ) {
            router.delete(`/payroll/salary-components/${id}`);
        }
    };

    const YesNo = ({ value }: { value: boolean }) => (
        <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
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
            <Head title="Salary Components" />

            <div className="min-h-screen space-y-6 bg-gray-50 p-6 text-gray-900">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Salary Components
                        </h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Manage earnings, deductions and statutory salary components.
                        </p>
                    </div>

                    <Link
                        href="/payroll/salary-components/create"
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Create Salary Component
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="px-4 py-4 font-semibold">#</th>
                                    <th className="px-4 py-4 font-semibold">Code</th>
                                    <th className="px-4 py-4 font-semibold">Name</th>
                                    <th className="px-4 py-4 font-semibold">Type</th>
                                    <th className="px-4 py-4 font-semibold">Calculation</th>
                                    <th className="px-4 py-4 font-semibold">Taxable</th>
                                    <th className="px-4 py-4 font-semibold">EPF</th>
                                    <th className="px-4 py-4 font-semibold">ETF</th>
                                    <th className="px-4 py-4 font-semibold">Recurring</th>
                                    <th className="px-4 py-4 font-semibold">Priority</th>
                                    <th className="px-4 py-4 font-semibold">Status</th>
                                    <th className="px-4 py-4 text-center font-semibold">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {components.length > 0 ? (
                                    components.map((component, index) => (
                                        <tr
                                            key={component.id}
                                            className="transition-colors hover:bg-gray-50"
                                        >
                                            <td className="px-4 py-4 text-gray-700">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-4 font-medium text-gray-900">
                                                {component.code}
                                            </td>
                                            <td className="px-4 py-4 text-gray-900">
                                                {component.name}
                                            </td>
                                            <td className="px-4 py-4 capitalize text-gray-700">
                                                {component.component_type}
                                            </td>
                                            <td className="px-4 py-4 capitalize text-gray-700">
                                                {component.calculation_method}
                                            </td>
                                            <td className="px-4 py-4">
                                                <YesNo value={component.taxable} />
                                            </td>
                                            <td className="px-4 py-4">
                                                <YesNo value={component.epf_applicable} />
                                            </td>
                                            <td className="px-4 py-4">
                                                <YesNo value={component.etf_applicable} />
                                            </td>
                                            <td className="px-4 py-4">
                                                <YesNo value={component.recurring} />
                                            </td>
                                            <td className="px-4 py-4 text-gray-700">
                                                {component.priority}
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                                                    {component.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Link
                                                        href={`/payroll/salary-components/${component.id}`}
                                                        className="font-medium text-blue-600 hover:text-blue-800"
                                                    >
                                                        View
                                                    </Link>
                                                    <Link
                                                        href={`/payroll/salary-components/${component.id}/edit`}
                                                        className="font-medium text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteComponent(component.id)}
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
                                            colSpan={12}
                                            className="px-5 py-10 text-center text-gray-600"
                                        >
                                            No salary components found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t border-gray-200 px-5 py-4">
                        <p className="text-sm text-gray-600">
                            Total: {components.length} salary components
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
