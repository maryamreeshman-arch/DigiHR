import { Head, Link } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string;
    last_name: string;
}

interface SalaryStructure {
    id: number;
    name: string;
    code?: string;
}

interface EmployeeSalaryAssignment {
    id: number;
    employee?: Employee;
    salaryStructure?: SalaryStructure;
}

interface SalaryComponent {
    id: number;
    name: string;
    code: string;
    component_type: string;
}

interface EmployeeSalaryComponent {
    id: number;
    amount: string | number | null;
    percentage: string | number | null;
    formula: string | null;
    effective_from: string;
    effective_to: string | null;
    employee_salary_assignment?: EmployeeSalaryAssignment;
    salaryComponent?: SalaryComponent;
}

interface Props {
    component: EmployeeSalaryComponent;
}

export default function Show({ component }: Props) {
    const employee = component.employee_salary_assignment?.employee;
    const structure = component.employee_salary_assignment?.salaryStructure;
    const salaryComponent = component.salaryComponent;

    return (
        <>
            <Head title="Employee Salary Override Details" />

            <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Employee Salary Override Details
                            </h1>
                            <p className="mt-1 text-sm text-gray-600">
                                View employee-specific salary component information.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                href="/payroll/employee-salary-components"
                                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
                            >
                                Back
                            </Link>

                            <Link
                                href={`/payroll/employee-salary-components/${component.id}/edit`}
                                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                            >
                                Edit
                            </Link>
                        </div>
                    </div>

                    <div className="space-y-6 rounded-lg bg-white p-6 shadow">
                        <section>
                            <h2 className="mb-4 border-b pb-2 text-lg font-semibold">
                                Employee Information
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Employee Number
                                    </p>
                                    <p className="font-medium">
                                        {employee?.employee_no ?? 'N/A'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Employee Name
                                    </p>
                                    <p className="font-medium">
                                        {employee
                                            ? `${employee.first_name} ${employee.last_name}`
                                            : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 border-b pb-2 text-lg font-semibold">
                                Salary Assignment
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Assignment ID
                                    </p>
                                    <p className="font-medium">
                                        {component.employee_salary_assignment?.id ?? 'N/A'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Salary Structure
                                    </p>
                                    <p className="font-medium">
                                        {structure?.name ?? 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 border-b pb-2 text-lg font-semibold">
                                Salary Component
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Component Code
                                    </p>
                                    <p className="font-medium">
                                        {salaryComponent?.code ?? 'N/A'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Component Name
                                    </p>
                                    <p className="font-medium">
                                        {salaryComponent?.name ?? 'N/A'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Component Type
                                    </p>
                                    <p className="font-medium">
                                        {salaryComponent?.component_type ?? 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-4 border-b pb-2 text-lg font-semibold">
                                Override Details
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Amount
                                    </p>
                                    <p className="font-medium">
                                        {component.amount !== null
                                            ? Number(component.amount).toFixed(2)
                                            : 'Not specified'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Percentage
                                    </p>
                                    <p className="font-medium">
                                        {component.percentage !== null
                                            ? `${Number(component.percentage).toFixed(2)}%`
                                            : 'Not specified'}
                                    </p>
                                </div>

                                <div className="sm:col-span-2">
                                    <p className="text-sm text-gray-500">
                                        Formula
                                    </p>
                                    <p className="whitespace-pre-wrap font-medium">
                                        {component.formula || 'Not specified'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Effective From
                                    </p>
                                    <p className="font-medium">
                                        {component.effective_from}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Effective To
                                    </p>
                                    <p className="font-medium">
                                        {component.effective_to ?? 'Ongoing'}
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}
