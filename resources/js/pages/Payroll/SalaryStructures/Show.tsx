import { Head, Link } from '@inertiajs/react';

interface SalaryComponent {
    id: number;
    code: string;
    name: string;
    component_type: string;
}

interface StructureComponent {
    id: number;
    salary_component_id: number;
    fixed_amount: number | null;
    percentage: number | null;
    formula: string | null;
    sequence: number;
    salary_component?: SalaryComponent;
}

interface SalaryStructure {
    id: number;
    tenant_id: number;
    name: string;
    code: string;
    description: string | null;
    status: string;
    components: StructureComponent[];
    created_at?: string;
}

interface Props {
    structure: SalaryStructure;
}

export default function Show({ structure }: Props) {
    return (
        <>
            <Head title="View Salary Structure" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-5xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <Link
                                href="/payroll/salary-structures"
                                className="text-sm text-blue-600 hover:underline"
                            >
                                ← Back to Salary Structures
                            </Link>

                            <h1 className="mt-3 text-2xl font-bold">
                                Salary Structure Details
                            </h1>
                        </div>

                        <Link
                            href={`/payroll/salary-structures/${structure.id}/edit`}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Edit Structure
                        </Link>
                    </div>

                    <div className="mb-6 rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-lg font-semibold">
                            Basic Information
                        </h2>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Structure Name
                                </p>
                                <p className="mt-1 font-medium">
                                    {structure.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Structure Code
                                </p>
                                <p className="mt-1 font-medium">
                                    {structure.code}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Tenant ID
                                </p>
                                <p className="mt-1 font-medium">
                                    {structure.tenant_id}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Status
                                </p>
                                <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                    {structure.status}
                                </span>
                            </div>

                            <div className="md:col-span-2">
                                <p className="text-sm text-gray-500">
                                    Description
                                </p>
                                <p className="mt-1">
                                    {structure.description || 'No description provided'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg bg-white p-6 shadow">
                        <div className="mb-4">
                            <h2 className="text-lg font-semibold">
                                Salary Components
                            </h2>
                            <p className="text-sm text-gray-500">
                                Components included in this salary structure.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-100 text-gray-700">
                                    <tr>
                                        <th className="p-3">Sequence</th>
                                        <th className="p-3">Code</th>
                                        <th className="p-3">Component</th>
                                        <th className="p-3">Type</th>
                                        <th className="p-3">Fixed Amount</th>
                                        <th className="p-3">Percentage</th>
                                        <th className="p-3">Formula</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {structure.components?.length > 0 ? (
                                        structure.components.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="border-t"
                                            >
                                                <td className="p-3">
                                                    {item.sequence}
                                                </td>

                                                <td className="p-3">
                                                    {item.salary_component?.code ?? '-'}
                                                </td>

                                                <td className="p-3">
                                                    {item.salary_component?.name ?? 'Unknown'}
                                                </td>

                                                <td className="p-3">
                                                    {item.salary_component?.component_type ?? '-'}
                                                </td>

                                                <td className="p-3">
                                                    {item.fixed_amount ?? '-'}
                                                </td>

                                                <td className="p-3">
                                                    {item.percentage ?? '-'}
                                                </td>

                                                <td className="p-3">
                                                    {item.formula || '-'}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="p-6 text-center text-gray-500"
                                            >
                                                No salary components assigned.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link
                            href="/payroll/salary-structures"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                        >
                            Back to List
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
