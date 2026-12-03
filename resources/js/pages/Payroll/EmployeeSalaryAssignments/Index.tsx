import { Head, Link, router } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string | null;
    last_name: string | null;
}

interface SalaryStructure {
    id: number;
    name: string;
    code: string;
}

interface EmployeeSalaryAssignment {
    id: number;
    employee_id: number;
    salary_structure_id: number;
    effective_from: string;
    effective_to: string | null;
    currency: string;
    status: string;
    employee?: Employee | null;
    salary_structure?: SalaryStructure | null;
}

interface Props {
    assignments: EmployeeSalaryAssignment[];
}

export default function Index({ assignments }: Props) {
    const handleDelete = (id: number) => {
        if (
            confirm(
                'Are you sure you want to delete this salary assignment?',
            )
        ) {
            router.delete(`/payroll/employee-salary-assignments/${id}`);
        }
    };

    const formatDate = (value: string | null) => {
        if (!value) return '-';

        return value.substring(0, 10);
    };

    return (
        <>
            <Head title="Employee Salary Assignments" />

            <div className="min-h-screen bg-gray-950 p-6 text-white">
                {/* Page Header */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Employee Salary Assignments
                        </h1>

                        <p className="mt-1 text-sm text-gray-300">
                            Manage employee salary structure assignments.
                        </p>
                    </div>

                    <Link
                        href="/payroll/employee-salary-assignments/create"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Add Assignment
                    </Link>
                </div>

                {/* Assignments Table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
                    <table className="w-full min-w-[1000px] text-left text-sm">
                        <thead className="bg-gray-100 text-gray-800">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">Employee</th>
                                <th className="px-4 py-3">Salary Structure</th>
                                <th className="px-4 py-3">Effective From</th>
                                <th className="px-4 py-3">Effective To</th>
                                <th className="px-4 py-3">Currency</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 text-gray-800">
                            {assignments.length > 0 ? (
                                assignments.map((assignment, index) => {
                                    const employee = assignment.employee;

                                    const employeeName = [
                                        employee?.first_name,
                                        employee?.last_name,
                                    ]
                                        .filter(Boolean)
                                        .join(' ');

                                    return (
                                        <tr
                                            key={assignment.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-4 py-3">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-3 font-medium">
                                                {employee
                                                    ? `${employee.employee_no} - ${employeeName || 'Name not available'}`
                                                    : 'Employee not available'}
                                            </td>

                                            <td className="px-4 py-3">
                                                {assignment.salary_structure?.name ?? 'N/A'}
                                            </td>

                                            <td className="px-4 py-3">
                                                {formatDate(assignment.effective_from)}
                                            </td>

                                            <td className="px-4 py-3">
                                                {formatDate(assignment.effective_to)}
                                            </td>

                                            <td className="px-4 py-3">
                                                {assignment.currency}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                        assignment.status === 'active'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-gray-200 text-gray-700'
                                                    }`}
                                                >
                                                    {assignment.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex flex-wrap gap-3">
                                                    <Link
                                                        href={`/payroll/employee-salary-assignments/${assignment.id}`}
                                                        className="font-medium text-blue-600 hover:underline"
                                                    >
                                                        View
                                                    </Link>

                                                    <Link
                                                        href={`/payroll/employee-salary-assignments/${assignment.id}/edit`}
                                                        className="font-medium text-amber-600 hover:underline"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(assignment.id)
                                                        }
                                                        className="font-medium text-red-600 hover:underline"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-4 py-10 text-center text-gray-500"
                                    >
                                        No employee salary assignments found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
