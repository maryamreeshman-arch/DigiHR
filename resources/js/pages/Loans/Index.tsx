import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Employee {
    id: number;
    employee_no: string;
    employee_name: string;
}

interface EmployeeLoan {
    id: number;
    employee_id: number;
    loan_number: string;
    loan_amount: string | number;
    interest_rate: string | number;
    repayment_months: number;
    monthly_installment: string | number;
    purpose: string;
    description: string | null;
    application_date: string;
    approved_date: string | null;
    repayment_start_date: string | null;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    employee?: {
        employee_no?: string;
        user?: {
            name?: string | null;
        } | null;
    } | null;
}

interface Props {
    loans: EmployeeLoan[];
    employees: Employee[];
}

export default function Index({ loans, employees }: Props) {
    const [selectedLoan, setSelectedLoan] = useState<EmployeeLoan | null>(
        null,
    );

    const form = useForm({
        employee_id: '',
        loan_amount: '',
        interest_rate: '0',
        repayment_months: '',
        purpose: '',
        description: '',
        application_date: new Date().toISOString().split('T')[0],
    });

    const statusForm = useForm({
        status: 'pending',
        approved_date: '',
        repayment_start_date: '',
    });

    const amount = Number(form.data.loan_amount) || 0;
    const interest = Number(form.data.interest_rate) || 0;
    const months = Number(form.data.repayment_months) || 0;

    const totalAmount = amount + (amount * interest) / 100;
    const monthlyInstallment =
        months > 0 ? totalAmount / months : 0;

    const submit = (e: FormEvent) => {
        e.preventDefault();

        form.post('/loans', {
            onSuccess: () => {
                form.reset();
                form.setData(
                    'application_date',
                    new Date().toISOString().split('T')[0],
                );
            },
        });
    };

    const updateStatus = (
        loan: EmployeeLoan,
        status: EmployeeLoan['status'],
    ) => {
        const today = new Date().toISOString().split('T')[0];

        statusForm.setData({
            status,
            approved_date:
                status === 'approved'
                    ? today
                    : loan.approved_date ?? '',
            repayment_start_date:
                status === 'approved'
                    ? loan.repayment_start_date ?? today
                    : loan.repayment_start_date ?? '',
        });

        statusForm.put(`/loans/${loan.id}`, {
            onSuccess: () => {
                setSelectedLoan(null);
            },
        });
    };

    const deleteLoan = (loan: EmployeeLoan) => {
        if (
            !confirm(
                `Are you sure you want to delete loan ${loan.loan_number}?`,
            )
        ) {
            return;
        }

        router.delete(`/loans/${loan.id}`);
    };

    const statusStyle = (status: EmployeeLoan['status']) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-700';
            case 'rejected':
                return 'bg-red-100 text-red-700';
            case 'completed':
                return 'bg-blue-100 text-blue-700';
            default:
                return 'bg-yellow-100 text-yellow-700';
        }
    };

    return (
        <>
            <Head title="Employee Loans" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Employee Loans
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage employee loan applications and repayments.
                        </p>
                    </div>

                    {/* Loan Application Form */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="mb-5 text-lg font-semibold text-gray-800">
                            Create Loan Application
                        </h2>

                        <form onSubmit={submit} className="space-y-5">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Employee *
                                    </label>

                                    <select
                                        value={form.data.employee_id}
                                        onChange={(e) =>
                                            form.setData(
                                                'employee_id',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                                        style={{
                                            color: '#111827',
                                            backgroundColor: '#ffffff',
                                            WebkitTextFillColor: '#111827',
                                        }}
                                        required
                                    >
                                        <option
                                            value=""
                                            style={{
                                                color: '#111827',
                                                backgroundColor: '#ffffff',
                                            }}
                                        >
                                            Select Employee
                                        </option>

                                        {employees.map((employee) => (
                                            <option
                                                key={employee.id}
                                                value={employee.id}
                                                style={{
                                                    color: '#111827',
                                                    backgroundColor: '#ffffff',
                                                }}
                                            >
                                                {employee.employee_no} - {employee.employee_name}
                                            </option>
                                        ))}
                                    </select>

                                    {form.errors.employee_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {form.errors.employee_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Loan Amount *
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        step="0.01"
                                        value={form.data.loan_amount}
                                        onChange={(e) =>
                                            form.setData(
                                                'loan_amount',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                        placeholder="Enter loan amount"
                                        required
                                    />

                                    {form.errors.loan_amount && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {form.errors.loan_amount}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Interest Rate (%) *
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={form.data.interest_rate}
                                        onChange={(e) =>
                                            form.setData(
                                                'interest_rate',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                        required
                                    />

                                    {form.errors.interest_rate && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {form.errors.interest_rate}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Repayment Months *
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        value={form.data.repayment_months}
                                        onChange={(e) =>
                                            form.setData(
                                                'repayment_months',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                        placeholder="e.g. 12"
                                        required
                                    />

                                    {form.errors.repayment_months && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {form.errors.repayment_months}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Application Date *
                                    </label>

                                    <input
                                        type="date"
                                        value={form.data.application_date}
                                        onChange={(e) =>
                                            form.setData(
                                                'application_date',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Purpose *
                                    </label>

                                    <input
                                        type="text"
                                        value={form.data.purpose}
                                        onChange={(e) =>
                                            form.setData(
                                                'purpose',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                        placeholder="Loan purpose"
                                        required
                                    />

                                    {form.errors.purpose && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {form.errors.purpose}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    value={form.data.description}
                                    onChange={(e) =>
                                        form.setData(
                                            'description',
                                            e.target.value,
                                        )
                                    }
                                    rows={3}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                                    placeholder="Additional loan details..."
                                />
                            </div>

                            {/* Installment Preview */}
                            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Principal Amount
                                        </p>
                                        <p className="font-semibold text-gray-800">
                                            {amount.toFixed(2)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Total with Interest
                                        </p>
                                        <p className="font-semibold text-gray-800">
                                            {totalAmount.toFixed(2)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Monthly Installment
                                        </p>
                                        <p className="font-semibold text-blue-700">
                                            {monthlyInstallment.toFixed(2)}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-2 text-xs text-gray-500">
                                    Calculation uses simple interest.
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {form.processing
                                        ? 'Submitting...'
                                        : 'Submit Loan'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Loans Table */}
                    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                        <div className="border-b border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-800">
                                Loan Applications
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-100 text-gray-600">
                                    <tr>
                                        <th className="px-4 py-3">Loan No.</th>
                                        <th className="px-4 py-3">Employee</th>
                                        <th className="px-4 py-3">Amount</th>
                                        <th className="px-4 py-3">Interest</th>
                                        <th className="px-4 py-3">Months</th>
                                        <th className="px-4 py-3">
                                            Monthly Installment
                                        </th>
                                        <th className="px-4 py-3">Purpose</th>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200 text-gray-900">
                                    {loans.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={10}
                                                className="px-4 py-10 text-center text-gray-500"
                                            >
                                                No loan applications found.
                                            </td>
                                        </tr>
                                    ) : (
                                        loans.map((loan) => (
                                            <tr
                                                key={loan.id}
                                                className="hover:bg-gray-50"
                                            >
                                                <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-800">
                                                    {loan.loan_number}
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                                                    {loan.employee?.user?.name ?? 'Name unavailable'}
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-3">
                                                    {Number(
                                                        loan.loan_amount,
                                                    ).toFixed(2)}
                                                </td>

                                                <td className="px-4 py-3">
                                                    {Number(
                                                        loan.interest_rate,
                                                    ).toFixed(2)}
                                                    %
                                                </td>

                                                <td className="px-4 py-3">
                                                    {loan.repayment_months}
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-3">
                                                    {Number(
                                                        loan.monthly_installment,
                                                    ).toFixed(2)}
                                                </td>

                                                <td className="px-4 py-3">
                                                    {loan.purpose}
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-3">
                                                    {loan.application_date}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(
                                                            loan.status,
                                                        )}`}
                                                    >
                                                        {loan.status}
                                                    </span>
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-3">
                                                    <div className="flex flex-wrap gap-2">
                                                        {loan.status ===
                                                            'pending' && (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        updateStatus(
                                                                            loan,
                                                                            'approved',
                                                                        )
                                                                    }
                                                                    className="rounded bg-green-600 px-2.5 py-1 text-xs text-white hover:bg-green-700"
                                                                >
                                                                    Approve
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        updateStatus(
                                                                            loan,
                                                                            'rejected',
                                                                        )
                                                                    }
                                                                    className="rounded bg-red-600 px-2.5 py-1 text-xs text-white hover:bg-red-700"
                                                                >
                                                                    Reject
                                                                </button>
                                                            </>
                                                        )}

                                                        {loan.status ===
                                                            'approved' && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updateStatus(
                                                                        loan,
                                                                        'completed',
                                                                    )
                                                                }
                                                                className="rounded bg-blue-600 px-2.5 py-1 text-xs text-white hover:bg-blue-700"
                                                            >
                                                                Complete
                                                            </button>
                                                        )}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                deleteLoan(
                                                                    loan,
                                                                )
                                                            }
                                                            className="rounded bg-gray-200 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-300"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
