import { Head, Link } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string;
    last_name: string;
}

interface SalaryComponent {
    id: number;
    name: string;
    code: string;
    component_type: string;
}

interface StructureComponent {
    id: number;
    fixed_amount: number | null;
    percentage: number | null;
    formula: string | null;
    sequence: number;
    salary_component?: SalaryComponent;
}

interface SalaryStructure {
    id: number;
    name: string;
    code: string;
    description: string | null;
    components?: StructureComponent[];
}

interface AssignmentComponent {
    id: number;
    amount: number | null;
    percentage: number | null;
    formula: string | null;
    effective_from: string | null;
    effective_to: string | null;
    salary_component?: SalaryComponent;
}

interface Assignment {
    id: number;
    effective_from: string;
    effective_to: string | null;
    currency: string;
    status: string;
    employee?: Employee;
    salary_structure?: SalaryStructure;
    components?: AssignmentComponent[];
}

interface Props {
    assignment: Assignment;
}

export default function Show({ assignment }: Props) {
    return (
        <>
            <Head title="View Employee Salary Assignment" />

            <div className="p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Employee Salary Assignment
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            View assigned salary structure and salary details.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Link
                            href={`/payroll/employee-salary-assignments/${assignment.id}/edit`}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Edit
                        </Link>

                        <Link
                            href="/payroll/employee-salary-assignments"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Back
                        </Link>
                    </div>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-lg border bg-white p-5 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800">
                            Employee Details
                        </h2>

                        <div className="space-y-3 text-sm">
                            <div>
                                <p className="text-gray-500">Employee Number</p>
                                <p className="font-medium text-gray-800">
                                    {assignment.employee?.employee_no ?? 'N/A'}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Employee Name</p>
                                <p className="font-medium text-gray-800">
                                    {assignment.employee
                                        ? `${assignment.employee.first_name} ${assignment.employee.last_name}`
                                        : 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-5 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800">
                            Assignment Details
                        </h2>

                        <div className="space-y-3 text-sm">
                            <div>
                                <p className="text-gray-500">Effective From</p>
                                <p className="font-medium text-gray-800">
                                    {assignment.effective_from}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Effective To</p>
                                <p className="font-medium text-gray-800">
                                    {assignment.effective_to ?? 'No end date'}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Currency</p>
                                <p className="font-medium text-gray-800">
                                    {assignment.currency}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Status</p>
                                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                    {assignment.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-6 rounded-lg border bg-white p-5 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                        Assigned Salary Structure
                    </h2>

                    <p className="font-medium text-gray-800">
                        {assignment.salary_structure?.name ?? 'N/A'}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                        Code: {assignment.salary_structure?.code ?? 'N/A'}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                        {assignment.salary_structure?.description ?? 'No description available.'}
                    </p>
                </div>

                <div className="mb-6 overflow-x-auto rounded-lg border bg-white shadow-sm">
                    <div className="p-5">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Salary Structure Components
                        </h2>
                    </div>

                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-5 py-3">#</th>
                                <th className="px-5 py-3">Component</th>
                                <th className="px-5 py-3">Code</th>
                                <th className="px-5 py-3">Type</th>
                                <th className="px-5 py-3">Fixed Amount</th>
                                <th className="px-5 py-3">Percentage</th>
                                <th className="px-5 py-3">Formula</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {assignment.salary_structure?.components &&
                            assignment.salary_structure.components.length > 0 ? (
                                assignment.salary_structure.components.map((item, index) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-3">{index + 1}</td>
                                        <td className="px-5 py-3">
                                            {item.salary_component?.name ?? 'N/A'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {item.salary_component?.code ?? 'N/A'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {item.salary_component?.component_type ?? 'N/A'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {item.fixed_amount ?? '-'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {item.percentage != null ? `${item.percentage}%` : '-'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {item.formula ?? '-'}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-5 py-8 text-center text-gray-500">
                                        No salary structure components found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
                    <div className="p-5">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Employee Salary Overrides
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Individual component overrides for this assignment.
                        </p>
                    </div>

                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-5 py-3">#</th>
                                <th className="px-5 py-3">Component</th>
                                <th className="px-5 py-3">Amount</th>
                                <th className="px-5 py-3">Percentage</th>
                                <th className="px-5 py-3">Formula</th>
                                <th className="px-5 py-3">Effective From</th>
                                <th className="px-5 py-3">Effective To</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {assignment.components && assignment.components.length > 0 ? (
                                assignment.components.map((item, index) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-3">{index + 1}</td>
                                        <td className="px-5 py-3">
                                            {item.salary_component?.name ?? 'N/A'}
                                        </td>
                                        <td className="px-5 py-3">{item.amount ?? '-'}</td>
                                        <td className="px-5 py-3">
                                            {item.percentage != null ? `${item.percentage}%` : '-'}
                                        </td>
                                        <td className="px-5 py-3">{item.formula ?? '-'}</td>
                                        <td className="px-5 py-3">{item.effective_from ?? '-'}</td>
                                        <td className="px-5 py-3">{item.effective_to ?? '-'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-5 py-8 text-center text-gray-500">
                                        No salary overrides found.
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
