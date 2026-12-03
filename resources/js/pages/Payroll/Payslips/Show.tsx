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
    company?: Company;
    payroll_period?: PayrollPeriod;
}

interface LineItem {
    id: number;
    component_name: string;
    component_code: string;
    category: string;
    amount: number;
}

interface PayrollEmployee {
    gross_salary: number;
    total_deductions: number;
    net_salary: number;
    employer_contribution: number;
    line_items: LineItem[];
    payroll_run?: PayrollRun;
}

interface Payslip {
    id: number;
    payslip_no: string;
    generated_at?: string;
    published_at?: string;
    status: string;
    employee?: Employee;
    payroll_employee?: PayrollEmployee;
}

interface Props {
    payslip: Payslip;
}

export default function Show({ payslip }: Props) {
    const payroll = payslip.payroll_employee;
    const period = payroll?.payroll_run?.payroll_period;

    const name = payslip.employee
        ? [payslip.employee.first_name, payslip.employee.last_name]
              .filter(Boolean)
              .join(' ') ||
          payslip.employee.employee_no ||
          `Employee #${payslip.employee.id}`
        : 'Unknown Employee';

    const money = (amount: number) =>
        new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 2,
        }).format(Number(amount || 0));

    const earnings = payroll?.line_items?.filter(
        (item) => item.category === 'earning'
    ) || [];

    const deductions = payroll?.line_items?.filter(
        (item) => item.category === 'deduction'
    ) || [];

    const printPayslip = () => window.print();

    return (
        <>
            <Head title={`Payslip ${payslip.payslip_no}`} />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Payslip Details</h1>
                        <p className="mt-1 text-sm text-gray-400">
                            {payslip.payslip_no}
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Link
                            href="/payroll/payslips"
                            className="rounded-lg bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700"
                        >
                            Back
                        </Link>

                        <button
                            onClick={printPayslip}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                        >
                            Print / Save PDF
                        </button>
                    </div>
                </div>

                <div className="mx-auto max-w-4xl rounded-xl border border-gray-800 bg-white p-8 text-gray-900 shadow-xl print:border-0 print:shadow-none">
                    <div className="flex flex-wrap justify-between gap-4 border-b border-gray-300 pb-6">
                        <div>
                            <h1 className="text-3xl font-bold">PAYSLIP</h1>
                            <p className="mt-2 text-sm text-gray-600">
                                {payroll?.payroll_run?.company?.name || 'Company'}
                            </p>
                        </div>

                        <div className="text-right text-sm">
                            <p className="font-semibold">Payslip No.</p>
                            <p>{payslip.payslip_no}</p>
                            <p className="mt-2 font-semibold">Status</p>
                            <p className="capitalize">{payslip.status}</p>
                        </div>
                    </div>

                    <div className="grid gap-4 border-b border-gray-300 py-6 sm:grid-cols-2">
                        <div>
                            <p className="text-sm text-gray-500">Employee Name</p>
                            <p className="font-semibold">{name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Employee Number</p>
                            <p className="font-semibold">
                                {payslip.employee?.employee_no || '-'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Payroll Period</p>
                            <p className="font-semibold">{period?.name || '-'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Payment Date</p>
                            <p className="font-semibold">{period?.payment_date || '-'}</p>
                        </div>
                    </div>

                    <div className="py-6">
                        <h2 className="mb-3 text-lg font-bold">Earnings</h2>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-300 text-left">
                                    <th className="py-3">Description</th>
                                    <th className="py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {earnings.map((item) => (
                                    <tr key={item.id} className="border-b border-gray-200">
                                        <td className="py-3">{item.component_name}</td>
                                        <td className="py-3 text-right">{money(item.amount)}</td>
                                    </tr>
                                ))}
                                {earnings.length === 0 && (
                                    <tr><td colSpan={2} className="py-3">No earnings recorded.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="py-4">
                        <h2 className="mb-3 text-lg font-bold">Deductions</h2>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-300 text-left">
                                    <th className="py-3">Description</th>
                                    <th className="py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {deductions.map((item) => (
                                    <tr key={item.id} className="border-b border-gray-200">
                                        <td className="py-3">{item.component_name}</td>
                                        <td className="py-3 text-right">{money(item.amount)}</td>
                                    </tr>
                                ))}
                                {deductions.length === 0 && (
                                    <tr><td colSpan={2} className="py-3">No deductions recorded.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 space-y-3 border-t-2 border-gray-400 pt-5 text-sm">
                        <div className="flex justify-between">
                            <span>Gross Salary</span>
                            <strong>{money(payroll?.gross_salary || 0)}</strong>
                        </div>
                        <div className="flex justify-between">
                            <span>Total Deductions</span>
                            <strong>{money(payroll?.total_deductions || 0)}</strong>
                        </div>
                        <div className="flex justify-between border-t border-gray-300 pt-4 text-lg">
                            <strong>Net Salary</strong>
                            <strong>{money(payroll?.net_salary || 0)}</strong>
                        </div>
                    </div>

                    <div className="mt-10 border-t border-gray-300 pt-4 text-center text-xs text-gray-500">
                        This is a system-generated payslip.
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    body { background: white !important; }
                    @page { margin: 15mm; }
                }
            `}</style>
        </>
    );
}
