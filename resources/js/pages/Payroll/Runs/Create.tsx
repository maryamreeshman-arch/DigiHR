import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Company {
    id: number;
    name: string;
}

interface PayrollPeriod {
    id: number;
    name: string;
    period_start: string;
    period_end: string;
    payment_date: string;
}

interface PayrollRuleSet {
    id: number;
    name: string;
}

interface Props {
    companies: Company[];
    periods: PayrollPeriod[];
    ruleSets: PayrollRuleSet[];
}

export default function Create({
    companies = [],
    periods = [],
    ruleSets = [],
}: Props) {
    const { data, setData, post, processing, errors } = useForm({
        tenant_id: '',
        company_id: '',
        payroll_period_id: '',
        rule_set_id: '',
        run_number: '1',
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/payroll/runs');
    };

    return (
        <>
            <Head title="Create Payroll Run" />

            <div className="min-h-screen space-y-6 bg-gray-950 p-6 text-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Create Payroll Run
                    </h1>
                    <p className="mt-1 text-sm text-gray-400">
                        Create a new payroll processing run.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl space-y-6 rounded-lg border border-gray-700 bg-gray-900 p-6 shadow-sm"
                >
                    {/* Tenant ID */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                            Tenant ID *
                        </label>

                        <input
                            type="number"
                            value={data.tenant_id}
                            onChange={(e) =>
                                setData('tenant_id', e.target.value)
                            }
                            className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
                            placeholder="Enter tenant ID"
                            required
                        />

                        {errors.tenant_id && (
                            <p className="mt-1 text-sm text-red-400">
                                {errors.tenant_id}
                            </p>
                        )}
                    </div>

                    {/* Company */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                            Company *
                        </label>

                        <select
                            value={data.company_id}
                            onChange={(e) =>
                                setData('company_id', e.target.value)
                            }
                            className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
                            required
                        >
                            <option value="">Select Company</option>

                            {companies.map((company) => (
                                <option key={company.id} value={company.id}>
                                    {company.name}
                                </option>
                            ))}
                        </select>

                        {errors.company_id && (
                            <p className="mt-1 text-sm text-red-400">
                                {errors.company_id}
                            </p>
                        )}
                    </div>

                    {/* Payroll Period */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                            Payroll Period *
                        </label>

                        <select
                            value={data.payroll_period_id}
                            onChange={(e) =>
                                setData('payroll_period_id', e.target.value)
                            }
                            className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
                            required
                        >
                            <option value="">Select Payroll Period</option>

                            {periods.map((period) => (
                                <option key={period.id} value={period.id}>
                                    {period.name} ({period.period_start} - {period.period_end})
                                </option>
                            ))}
                        </select>

                        {errors.payroll_period_id && (
                            <p className="mt-1 text-sm text-red-400">
                                {errors.payroll_period_id}
                            </p>
                        )}
                    </div>

                    {/* Rule Set */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                            Payroll Rule Set
                        </label>

                        <select
                            value={data.rule_set_id}
                            onChange={(e) =>
                                setData('rule_set_id', e.target.value)
                            }
                            className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
                        >
                            <option value="">Select Rule Set (Optional)</option>

                            {ruleSets.map((ruleSet) => (
                                <option key={ruleSet.id} value={ruleSet.id}>
                                    {ruleSet.name}
                                </option>
                            ))}
                        </select>

                        {errors.rule_set_id && (
                            <p className="mt-1 text-sm text-red-400">
                                {errors.rule_set_id}
                            </p>
                        )}
                    </div>

                    {/* Run Number */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                            Run Number *
                        </label>

                        <input
                            type="number"
                            min="1"
                            value={data.run_number}
                            onChange={(e) =>
                                setData('run_number', e.target.value)
                            }
                            className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
                            required
                        />

                        {errors.run_number && (
                            <p className="mt-1 text-sm text-red-400">
                                {errors.run_number}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 border-t border-gray-700 pt-5">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Create Payroll Run'}
                        </button>

                        <Link
                            href="/payroll/runs"
                            className="rounded-md border border-gray-600 px-5 py-2 text-sm font-medium text-gray-200 hover:bg-gray-800"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </>
    );
}
