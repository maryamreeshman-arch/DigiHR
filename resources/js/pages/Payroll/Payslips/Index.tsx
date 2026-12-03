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

interface Payslip {
    id: number;
    payslip_no: string;
    generated_at?: string;
    published_at?: string;
    status: string;
    employee?: Employee;
    payroll_employee?: {
        net_salary: number;
        payroll_run?: PayrollRun;
    };
}

interface Props {
    payslips: {
        data: Payslip[];
        links: { url: string | null; label: string; active: boolean }[];
    };
}

export default function Index({ payslips }: Props) {
    const employeeName = (employee?: Employee) => {
        if (!employee) return 'Unknown Employee';
        return [employee.first_name, employee.last_name]
            .filter(Boolean)
            .join(' ') || employee.employee_no || `Employee #${employee.id}`;
    };

    const money = (amount: number) =>
        new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
        }).format(Number(amount || 0));

    return (
        <>
            <Head title="Payslips" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-white">Payslips</h1>
                    <p className="mt-1 text-sm text-gray-400">
                        View and manage generated employee payslips.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-800 text-gray-300">
                            <tr>
                                <th className="p-4">Payslip No.</th>
                                <th className="p-4">Employee</th>
                                <th className="p-4">Payroll Period</th>
                                <th className="p-4">Net Salary</th>
                                <th className="p-4">Generated Date</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-800">
                            {payslips.data.length > 0 ? (
                                payslips.data.map((payslip) => (
                                    <tr key={payslip.id} className="hover:bg-gray-800/60">
                                        <td className="p-4 font-medium text-white">
                                            {payslip.payslip_no}
                                        </td>
                                        <td className="p-4">
                                            {employeeName(payslip.employee)}
                                        </td>
                                        <td className="p-4 text-gray-300">
                                            {payslip.payroll_employee?.payroll_run?.payroll_period?.name || '-'}
                                        </td>
                                        <td className="p-4 font-semibold text-green-400">
                                            {money(payslip.payroll_employee?.net_salary || 0)}
                                        </td>
                                        <td className="p-4 text-gray-400">
                                            {payslip.generated_at
                                                ? new Date(payslip.generated_at).toLocaleDateString()
                                                : '-'}
                                        </td>
                                        <td className="p-4">
                                            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                                                {payslip.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <Link
                                                href={`/payroll/payslips/${payslip.id}`}
                                                className="font-medium text-blue-400 hover:text-blue-300"
                                            >
                                                View Payslip
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-gray-400">
                                        No payslips generated yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-2">
                    {payslips.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            preserveScroll
                            className={`rounded-lg px-3 py-2 text-sm ${
                                link.active
                                    ? 'bg-blue-600 text-white'
                                    : link.url
                                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                                      : 'bg-gray-900 text-gray-600'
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
