import { Head, Link } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_no?: string;
    first_name?: string;
    last_name?: string;
}

interface PayrollPeriod {
    id: number;
    name: string;
}

interface PayrollRun {
    id: number;
    run_number: number;
    payroll_period?: PayrollPeriod;
}

interface PayrollEmployee {
    id: number;
    employee?: Employee;
    payroll_run?: PayrollRun;
    gross_salary: number;
    total_deductions: number;
    net_salary: number;
    employer_contribution: number;
    status: string;
}

interface PaginatedData {
    data: PayrollEmployee[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
}

interface Props {
    payrollEmployees: PaginatedData;
}

export default function Index({ payrollEmployees }: Props) {
    const formatMoney = (amount: number) =>
        new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 2,
        }).format(Number(amount || 0));

    const employeeName = (employee?: Employee) => {
        if (!employee) return 'Unknown Employee';
        return [employee.first_name, employee.last_name]
            .filter(Boolean)
            .join(' ') || employee.employee_no || `Employee #${employee.id}`;
    };

    return (
        <>
            <Head title="Employee Payroll" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Employee Payroll
                    </h1>
                    <p className="mt-1 text-sm text-gray-400">
                        View employee salary calculations and payroll details.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-800 text-gray-300">
                            <tr>
                                <th className="p-4">Employee</th>
                                <th className="p-4">Payroll Run</th>
                                <th className="p-4">Gross Salary</th>
                                <th className="p-4">Deductions</th>
                                <th className="p-4">Net Salary</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-800">
                            {payrollEmployees.data.length > 0 ? (
                                payrollEmployees.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-800/60">
                                        <td className="p-4">
                                            <div className="font-medium text-white">
                                                {employeeName(item.employee)}
                                            </div>
                                            <div className="text-xs text-gray-400">
                                                {item.employee?.employee_no || '-'}
                                            </div>
                                        </td>

                                        <td className="p-4 text-gray-300">
                                            {item.payroll_run?.run_number
                                                ? `Run #${item.payroll_run.run_number}`
                                                : '-'}
                                            <div className="text-xs text-gray-400">
                                                {item.payroll_run?.payroll_period?.name || ''}
                                            </div>
                                        </td>

                                        <td className="p-4">{formatMoney(item.gross_salary)}</td>
                                        <td className="p-4 text-red-400">
                                            {formatMoney(item.total_deductions)}
                                        </td>
                                        <td className="p-4 font-semibold text-green-400">
                                            {formatMoney(item.net_salary)}
                                        </td>

                                        <td className="p-4">
                                            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            <Link
                                                href={`/payroll/employees/${item.id}`}
                                                className="font-medium text-blue-400 hover:text-blue-300"
                                            >
                                                View Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-gray-400">
                                        No employee payroll records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-2">
                    {payrollEmployees.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            preserveScroll
                            className={`rounded-lg px-3 py-2 text-sm ${
                                link.active
                                    ? 'bg-blue-600 text-white'
                                    : link.url
                                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                                      : 'cursor-not-allowed bg-gray-900 text-gray-600'
                            }`}
                        >
                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
