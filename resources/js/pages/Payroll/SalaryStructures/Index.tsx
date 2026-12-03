import { Head, Link, router } from '@inertiajs/react';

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
}

interface Props {
    structures: SalaryStructure[];
}

export default function Index({ structures }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this salary structure?')) {
            router.delete(`/payroll/salary-structures/${id}`);
        }
    };

    return (
        <>
            <Head title="Salary Structures" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Salary Structures
                            </h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Manage employee salary structures and components.
                            </p>
                        </div>

                        <Link
                            href="/payroll/salary-structures/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            + Add Salary Structure
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="p-4">Code</th>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Components</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {structures.length > 0 ? (
                                    structures.map((structure) => (
                                        <tr
                                            key={structure.id}
                                            className="border-t hover:bg-gray-50"
                                        >
                                            <td className="p-4 font-medium">
                                                {structure.code}
                                            </td>

                                            <td className="p-4">
                                                {structure.name}
                                            </td>

                                            <td className="p-4">
                                                {structure.components?.length ?? 0}
                                            </td>

                                            <td className="p-4">
                                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                                    {structure.status}
                                                </span>
                                            </td>

                                            <td className="space-x-3 p-4">
                                                <Link
                                                    href={`/payroll/salary-structures/${structure.id}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    href={`/payroll/salary-structures/${structure.id}/edit`}
                                                    className="text-indigo-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => handleDelete(structure.id)}
                                                    className="text-red-600 hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-8 text-center text-gray-500"
                                        >
                                            No salary structures found.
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
