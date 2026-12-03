import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Employee {
    id: number;
    employee_no?: string | null;
    first_name?: string | null;
    last_name?: string | null;
}

interface PayrollLineItem {
    id: number;
    component_code?: string | null;
    component_name?: string | null;
    category?: string | null;
    quantity?: number | string | null;
    rate?: number | string | null;
    amount: number | string;
}

interface PayrollEmployee {
    id: number;
    employee_id: number;
    employee?: Employee | null;
    working_days?: number | string;
    present_days?: number | string;
    leave_days?: number | string;
    no_pay_days?: number | string;
    overtime_minutes?: number;
    gross_salary?: number | string;
    total_deductions?: number | string;
    net_salary?: number | string;
    employer_contribution?: number | string;
    status: string;
    line_items?: PayrollLineItem[];
    lineItems?: PayrollLineItem[];
}

interface Company {
    id: number;
    name?: string;
    company_name?: string;
}

interface PayrollPeriod {
    id: number;
    name?: string;
    period_start?: string | null;
    period_end?: string | null;
    payment_date?: string | null;
}

interface RuleSet {
    id: number;
    name?: string;
}

interface PayrollRun {
    id: number;
    run_number?: number | null;
    status: string;
    company?: Company | null;
    payroll_period?: PayrollPeriod | null;
    payrollPeriod?: PayrollPeriod | null;
    rule_set?: RuleSet | null;
    ruleSet?: RuleSet | null;
    payroll_employees?: PayrollEmployee[];
    payrollEmployees?: PayrollEmployee[];
    started_at?: string | null;
    completed_at?: string | null;
    approved_at?: string | null;
    locked_at?: string | null;
}

interface Props {
    run: PayrollRun;
}

export default function Show({ run }: Props) {
    const [processing, setProcessing] = useState(false);

    const runNumber = run.run_number ?? run.id;

    const period = run.payroll_period ?? run.payrollPeriod ?? null;
    const ruleSet = run.rule_set ?? run.ruleSet ?? null;

    const employees =
        run.payroll_employees ?? run.payrollEmployees ?? [];

    const companyName =
        run.company?.name ??
        run.company?.company_name ??
        '-';

    const money = (
        value: number | string | null | undefined
    ): string => {
        return Number(value ?? 0).toLocaleString('en-LK', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    const total = (
        field:
            | 'gross_salary'
            | 'total_deductions'
            | 'net_salary'
            | 'employer_contribution'
    ): number => {
        return employees.reduce(
            (sum, employee) =>
                sum + Number(employee[field] ?? 0),
            0
        );
    };

    const employeeName = (
        employee?: Employee | null
    ): string => {
        if (!employee) return 'Employee';

        const name = [
            employee.first_name,
            employee.last_name,
        ]
            .filter(Boolean)
            .join(' ')
            .trim();

        return (
            name ||
            employee.employee_no ||
            `Employee #${employee.id}`
        );
    };

    const runAction = (
        url: string,
        message: string
    ) => {
        if (processing) return;
        if (!window.confirm(message)) return;

        setProcessing(true);

        router.post(
            url,
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            }
        );
    };

    const calculatePayroll = () => {
        runAction(
            `/payroll/runs/${run.id}/calculate`,
            'Are you sure you want to calculate this payroll run?'
        );
    };

    const generatePayslips = () => {
        runAction(
            `/payroll/runs/${run.id}/generate-payslips`,
            'Are you sure you want to generate payslips?'
        );
    };

    const submitForReview = () => {
        runAction(
            `/payroll/runs/${run.id}/submit-review`,
            'Submit this payroll run for review?'
        );
    };

    const approvePayroll = () => {
        runAction(
            `/payroll/runs/${run.id}/approve`,
            'Approve this payroll run?'
        );
    };

    const lockPayroll = () => {
        runAction(
            `/payroll/runs/${run.id}/lock`,
            'Lock this payroll run?'
        );
    };

    const markAsPaid = () => {
        runAction(
            `/payroll/runs/${run.id}/mark-paid`,
            'Mark this payroll run as paid?'
        );
    };

    const statusColor = (status: string) => {
        switch (status) {
            case 'DRAFT':
                return 'bg-gray-700 text-gray-200';
            case 'CALCULATED':
                return 'bg-blue-900 text-blue-300';
            case 'UNDER_REVIEW':
                return 'bg-yellow-900 text-yellow-300';
            case 'APPROVED':
                return 'bg-green-900 text-green-300';
            case 'LOCKED':
                return 'bg-purple-900 text-purple-300';
            case 'PAID':
                return 'bg-emerald-900 text-emerald-300';
            case 'CANCELLED':
                return 'bg-red-900 text-red-300';
            default:
                return 'bg-gray-700 text-gray-200';
        }
    };

    // Date-only values are preserved exactly.
    // Datetime values are displayed using Sri Lanka time.
    const dateValue = (value?: string | null): string => {
        if (!value) return '-';

        const dateOnlyMatch = value.match(/^(\d{4}-\d{2}-\d{2})$/);

        if (dateOnlyMatch) {
            return dateOnlyMatch[1];
        }

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return value.split('T')[0];
        }

        return new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Colombo',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }).format(date);
    };

    const dateTimeValue = (value?: string | null): string => {
        if (!value) return '-';

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return value;
        }

        return new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Colombo',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    return (
        <>
            <Head title={`Payroll Run #${runNumber}`} />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Payroll Run #{runNumber}
                        </h1>

                        <p className="mt-1 text-sm text-gray-400">
                            View payroll calculation and employee salary details.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/payroll/runs"
                            className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800"
                        >
                            Back to Payroll Runs
                        </Link>
                        
                        {(run.status === 'DRAFT' || run.status === 'CALCULATED') && (
    <button
        type="button"
        onClick={() => {
            if (processing) return;

            if (
                !window.confirm(
                    'Are you sure you want to recalculate this payroll run?'
                )
            ) {
                return;
            }

            setProcessing(true);

            router.post(
                `/payroll/runs/${run.id}/calculate`,
                {},
                {
                    preserveScroll: true,
                    onFinish: () => setProcessing(false),
                }
            );
        }}
        disabled={processing}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
    >
        {processing ? 'Calculating...' : 'Calculate Payroll'}
    </button>
)}

                        {run.status === 'DRAFT' && (
                            <button
                                type="button"
                                onClick={calculatePayroll}
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Calculating...' : 'Calculate Payroll'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Run Information */}
                <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold text-white">
                            Payroll Run Information
                        </h2>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(run.status)}`}
                        >
                            {run.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <p className="text-sm text-gray-400">Run Number</p>
                            <p className="mt-1 font-medium text-white">
                                #{runNumber}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Company</p>
                            <p className="mt-1 font-medium text-white">
                                {companyName}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Payroll Period</p>
                            <p className="mt-1 font-medium text-white">
                                {period?.name ?? '-'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Period Start</p>
                            <p className="mt-1 font-medium text-white">
                                {dateValue(period?.period_start)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Period End</p>
                            <p className="mt-1 font-medium text-white">
                                {dateValue(period?.period_end)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Payment Date</p>
                            <p className="mt-1 font-medium text-white">
                                {dateValue(period?.payment_date)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Rule Set</p>
                            <p className="mt-1 font-medium text-white">
                                {ruleSet?.name ?? 'Not assigned'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Started At</p>
                            <p className="mt-1 font-medium text-white">
                                {dateTimeValue(run.started_at)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400">Completed At</p>
                            <p className="mt-1 font-medium text-white">
                                {dateTimeValue(run.completed_at)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Payroll Workflow */}
                <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                    <h2 className="mb-2 text-lg font-semibold text-white">
                        Payroll Workflow
                    </h2>

                    <p className="mb-5 text-sm text-gray-400">
                        Manage the payroll run through its processing stages.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {run.status === 'DRAFT' && (
                            <p className="text-sm text-gray-400">
                                Calculate this payroll run to continue.
                            </p>
                        )}

                        {run.status === 'CALCULATED' && (
                            <>
                                <button
                                    type="button"
                                    onClick={generatePayslips}
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    Generate Payslips
                                </button>

                                <button
                                    type="button"
                                    onClick={submitForReview}
                                    disabled={processing}
                                    className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-700 disabled:opacity-50"
                                >
                                    Submit for Review
                                </button>
                            </>
                        )}

                        {run.status === 'UNDER_REVIEW' && (
                            <button
                                type="button"
                                onClick={approvePayroll}
                                disabled={processing}
                                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                            >
                                Approve Payroll
                            </button>
                        )}

                        {run.status === 'APPROVED' && (
                            <button
                                type="button"
                                onClick={lockPayroll}
                                disabled={processing}
                                className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                            >
                                Lock Payroll
                            </button>
                        )}

                        {run.status === 'LOCKED' && (
                            <button
                                type="button"
                                onClick={markAsPaid}
                                disabled={processing}
                                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                                Mark as Paid
                            </button>
                        )}

                        {run.status === 'PAID' && (
                            <>
                                <button
                                    type="button"
                                    onClick={generatePayslips}
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {processing ? 'Generating Payslips...' : 'Generate Payslips'}
                                </button>

                                <p className="self-center text-sm font-medium text-emerald-400">
                                    Payroll has been marked as paid.
                                </p>
                            </>
                        )}

                        {run.status === 'CANCELLED' && (
                            <p className="text-sm text-red-400">
                                This payroll run has been cancelled.
                            </p>
                        )}

                        {processing && (
                            <p className="self-center text-sm text-gray-400">
                                Please wait...
                            </p>
                        )}
                    </div>
                </div>

                {/* Payroll Summary */}
                <div>
                    <h2 className="mb-4 text-lg font-semibold text-white">
                        Payroll Summary
                    </h2>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                            <p className="text-sm text-gray-400">
                                Total Employees
                            </p>
                            <p className="mt-2 text-2xl font-bold text-white">
                                {employees.length}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                            <p className="text-sm text-gray-400">
                                Gross Salary
                            </p>
                            <p className="mt-2 text-xl font-bold text-green-400">
                                LKR {money(total('gross_salary'))}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                            <p className="text-sm text-gray-400">
                                Total Deductions
                            </p>
                            <p className="mt-2 text-xl font-bold text-red-400">
                                LKR {money(total('total_deductions'))}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                            <p className="text-sm text-gray-400">
                                Net Salary
                            </p>
                            <p className="mt-2 text-xl font-bold text-blue-400">
                                LKR {money(total('net_salary'))}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Employee Payroll Details */}
                <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
                    <div className="border-b border-gray-800 p-5">
                        <h2 className="text-lg font-semibold text-white">
                            Employee Payroll Details
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            Individual employee payroll calculations.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-800">
                            <thead className="bg-gray-800">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-300">
                                        Employee
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Present Days
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Leave Days
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        No-Pay Days
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Gross Salary
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Deductions
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Net Salary
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                        Employer Contribution
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-300">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-800">
                                {employees.length > 0 ? (
                                    employees.map((employee) => (
                                        <tr
                                            key={employee.id}
                                            className="hover:bg-gray-800/50"
                                        >
                                            <td className="whitespace-nowrap px-4 py-3">
                                                <p className="font-medium text-white">
                                                    {employeeName(employee.employee)}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {employee.employee?.employee_no ??
                                                        `ID: ${employee.employee_id}`}
                                                </p>
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-200">
                                                {Number(employee.present_days ?? 0).toFixed(2)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-200">
                                                {Number(employee.leave_days ?? 0).toFixed(2)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-amber-300">
                                                {Number(employee.no_pay_days ?? 0).toFixed(2)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-200">
                                                {money(employee.gross_salary)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-red-400">
                                                {money(employee.total_deductions)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm font-semibold text-green-400">
                                                {money(employee.net_salary)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-200">
                                                {money(employee.employer_contribution)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-3">
                                                <span className="rounded-full bg-gray-800 px-2 py-1 text-xs text-gray-300">
                                                    {employee.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={9}
                                            className="px-4 py-8 text-center text-sm text-gray-400"
                                        >
                                            No employee payroll records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Salary Component Details */}
                {employees.map((employee) => {
                    const lineItems =
                        employee.line_items ?? employee.lineItems ?? [];

                    return (
                        <div
                            key={`components-${employee.id}`}
                            className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900"
                        >
                            <div className="border-b border-gray-800 p-5">
                                <h3 className="font-semibold text-white">
                                    {employeeName(employee.employee)}
                                </h3>

                                <p className="mt-1 text-sm text-gray-400">
                                    Salary Component Details
                                </p>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-800">
                                    <thead className="bg-gray-800">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-300">
                                                Component Code
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-300">
                                                Component Name
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-300">
                                                Category
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                                Quantity
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                                Rate
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-300">
                                                Amount
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-800">
                                        {lineItems.length > 0 ? (
                                            lineItems.map((item) => (
                                                <tr
                                                    key={item.id}
                                                    className="hover:bg-gray-800/50"
                                                >
                                                    <td className="px-4 py-3 text-sm text-gray-300">
                                                        {item.component_code ?? '-'}
                                                    </td>

                                                    <td className="px-4 py-3 text-sm text-gray-300">
                                                        {item.component_name ?? '-'}
                                                    </td>

                                                    <td className="px-4 py-3 text-sm text-gray-300">
                                                        {item.category ?? '-'}
                                                    </td>

                                                    <td className="px-4 py-3 text-right text-sm text-gray-300">
                                                        {item.quantity ?? '-'}
                                                    </td>

                                                    <td className="px-4 py-3 text-right text-sm text-gray-300">
                                                        {item.rate != null
                                                            ? money(item.rate)
                                                            : '-'}
                                                    </td>

                                                    <td className="px-4 py-3 text-right text-sm font-medium text-white">
                                                        {money(item.amount)}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={6}
                                                    className="px-4 py-5 text-center text-sm text-gray-400"
                                                >
                                                    No salary component details available.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}