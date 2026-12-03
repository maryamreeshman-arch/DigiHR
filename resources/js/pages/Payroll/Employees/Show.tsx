import { Head, Link } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_no?: string;
    first_name?: string;
    last_name?: string;
}

interface Company {
    id: number;
    name: string;
}

interface PayrollPeriod {
    id: number;
    name: string;
    period_start?: string;
    period_end?: string;
    payment_date?: string;
}

interface PayrollRun {
    id: number;
    run_number: number;
    status: string;
    company?: Company;
    payroll_period?: PayrollPeriod;
}

interface SalaryComponent {
    id: number;
    name: string;
    code: string;
}

interface PayrollLineItem {
    id: number;
    component_name: string;
    component_code: string;
    category: string;
    quantity?: number | null;
    rate?: number | null;
    amount: number;
    calculation_reference?: string;
    salary_component?: SalaryComponent;
}

interface Payslip {
    id: number;
    status?: string;
}

interface PayrollEmployee {
    id: number;
    employee?: Employee;
    payroll_run?: PayrollRun;
    line_items: PayrollLineItem[];
    payslips?: Payslip[];
    working_days: number;
    present_days: number;
    leave_days: number;
    no_pay_days: number;
    overtime_minutes: number;
    gross_salary: number;
    total_deductions: number;
    net_salary: number;
    employer_contribution: number;
    status: string;
}

interface Props {
    payrollEmployee: PayrollEmployee;
}

export default function Show({ payrollEmployee }: Props) {
    const formatMoney = (amount: number) =>
        new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 2,
        }).format(Number(amount || 0));

    const employeeName = () => {
        const employee = payrollEmployee.employee;

        if (!employee) return 'Unknown Employee';

        return (
            [employee.first_name, employee.last_name]
                .filter(Boolean)
                .join(' ') ||
            employee.employee_no ||
            `Employee #${employee.id}`
        );
    };

    const earnings = payrollEmployee.line_items.filter(
        (item) => item.category === 'earning'
    );

    const deductions = payrollEmployee.line_items.filter(
        (item) => item.category === 'deduction'
    );

    const contributions = payrollEmployee.line_items.filter(
        (item) => item.category === 'employer_contribution'
    );

    const renderLines = (items: PayrollLineItem[]) => (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-800 text-gray-300">
                    <tr>
                        <th className="p-3">Component</th>
                        <th className="p-3">Code</th>
                        <th className="p-3">Calculation</th>
                        <th className="p-3 text-right">Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                    {items.length > 0 ? (
                        items.map((item) => (
                            <tr key={item.id}>
                                <td className="p-3 text-white">
                                    {item.component_name}
                                </td>
                                <td className="p-3 text-gray-400">
                                    {item.component_code || '-'}
                                </td>
                                <td className="p-3 text-gray-400">
                                    {item.calculation_reference || '-'}
                                </td>
                                <td className="p-3 text-right font-medium text-white">
                                    {formatMoney(item.amount)}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="p-5 text-center text-gray-400">
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    return (
        <>
            <Head title="Employee Payroll Details" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Employee Payroll Details
                        </h1>
                        <p className="mt-1 text-sm text-gray-400">
                            Salary calculation and payroll breakdown.
                        </p>
                    </div>

                    <Link
                        href="/payroll/employees"
                        className="rounded-lg bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700"
                    >
                        Back to Employees
                    </Link>
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="mb-4 text-lg font-semibold text-white">
                        Employee Information
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <p className="text-sm text-gray-400">Employee Name</p>
                            <p className="mt-1 font-medium text-white">
                                {employeeName()}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Employee Number</p>
                            <p className="mt-1 text-white">
                                {payrollEmployee.employee?.employee_no || '-'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Company</p>
                            <p className="mt-1 text-white">
                                {payrollEmployee.payroll_run?.company?.name || '-'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Payroll Period</p>
                            <p className="mt-1 text-white">
                                {payrollEmployee.payroll_run?.payroll_period?.name || '-'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                        <p className="text-sm text-gray-400">Gross Salary</p>
                        <p className="mt-2 text-xl font-bold text-white">
                            {formatMoney(payrollEmployee.gross_salary)}
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                        <p className="text-sm text-gray-400">Total Deductions</p>
                        <p className="mt-2 text-xl font-bold text-red-400">
                            {formatMoney(payrollEmployee.total_deductions)}
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                        <p className="text-sm text-gray-400">Net Salary</p>
                        <p className="mt-2 text-xl font-bold text-green-400">
                            {formatMoney(payrollEmployee.net_salary)}
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                        <p className="text-sm text-gray-400">Employer Contribution</p>
                        <p className="mt-2 text-xl font-bold text-blue-400">
                            {formatMoney(payrollEmployee.employer_contribution)}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="mb-4 text-lg font-semibold text-white">
                        Attendance Summary
                    </h2>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {[
                            ['Working Days', payrollEmployee.working_days],
                            ['Present Days', payrollEmployee.present_days],
                            ['Leave Days', payrollEmployee.leave_days],
                            ['No Pay Days', payrollEmployee.no_pay_days],
                            ['Overtime Minutes', payrollEmployee.overtime_minutes],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <p className="text-sm text-gray-400">{label}</p>
                                <p className="mt-1 text-lg font-semibold text-white">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-3 rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="text-lg font-semibold text-white">
                        Earnings
                    </h2>
                    {renderLines(earnings)}
                </div>

                <div className="space-y-3 rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="text-lg font-semibold text-white">
                        Deductions
                    </h2>
                    {renderLines(deductions)}
                </div>

                <div className="space-y-3 rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="text-lg font-semibold text-white">
                        Employer Contributions
                    </h2>
                    {renderLines(contributions)}
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="mb-3 text-lg font-semibold text-white">
                        Payroll Status
                    </h2>
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
                        {payrollEmployee.status}
                    </span>
                </div>
            </div>
        </>
    );
}
