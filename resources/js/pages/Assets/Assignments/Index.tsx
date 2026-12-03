import { Head, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Asset { id: number; asset_no: string; name: string; status: string; }
interface Employee { id: number; employee_no: string; user?: { name?: string | null } | null; }
interface AssetAssignment {
    id: number; asset_id: number; employee_id: number; assigned_date: string;
    returned_date: string | null; condition_out: string | null; condition_in: string | null;
    status: string; asset?: Asset; employee?: Employee;
}
interface Props { assignments: AssetAssignment[]; assets: Asset[]; employees: Employee[]; }

const formatDate = (value?: string | null) => {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('en-GB', {
        timeZone: 'Asia/Colombo', day: '2-digit', month: '2-digit', year: 'numeric',
    });
};

export default function Index({ assignments = [], assets = [], employees = [] }: Props) {
    const [returningId, setReturningId] = useState<number | null>(null);
    const assignmentForm = useForm({
        asset_id: '', employee_id: '',
        assigned_date: new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' }),
        condition_out: 'Good',
    });
    const returnForm = useForm({
        returned_date: new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' }),
        condition_in: 'Good',
    });

    const employeeName = (employee?: Employee) => {
        if (!employee) return 'Employee';
        const name = employee.user?.name?.trim();
        return name ? `${employee.employee_no} - ${name}` : `${employee.employee_no} - Name unavailable`;
    };

    const submitAssignment = (e: FormEvent) => {
        e.preventDefault();
        assignmentForm.post('/assets/assignments', {
            onSuccess: () => assignmentForm.reset('asset_id', 'employee_id', 'condition_out'),
        });
    };
    const submitReturn = (e: FormEvent, id: number) => {
        e.preventDefault();
        returnForm.put(`/assets/assignments/${id}/return`, {
            onSuccess: () => { setReturningId(null); returnForm.reset(); },
        });
    };

    const fieldClass = 'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900';
    const labelClass = 'mb-1 block text-sm font-medium text-gray-700';

    return <>
        <Head title="Asset Assignments" />
        <div className="min-h-screen space-y-6 bg-gray-50 p-6 text-gray-900">
            <header>
                <h1 className="text-2xl font-semibold text-gray-900">Asset Assignments</h1>
                <p className="mt-1 text-sm text-gray-600">Assign company assets to employees and record asset returns.</p>
            </header>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Assign Asset</h2>
                <form onSubmit={submitAssignment} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                        <label className={labelClass}>Available Asset *</label>
                        <select required className={fieldClass} value={assignmentForm.data.asset_id}
                            onChange={e => assignmentForm.setData('asset_id', e.target.value)}>
                            <option value="">Select asset</option>
                            {assets.map(a => <option key={a.id} value={a.id}>{a.asset_no} - {a.name}</option>)}
                        </select>
                        {assignmentForm.errors.asset_id && <p className="text-sm text-red-600">{assignmentForm.errors.asset_id}</p>}
                    </div>
                    <div>
                        <label className={labelClass}>Employee *</label>
                        <select required className={fieldClass} value={assignmentForm.data.employee_id}
                            onChange={e => assignmentForm.setData('employee_id', e.target.value)}>
                            <option value="">Select employee</option>
                            {employees.map(emp => <option key={emp.id} value={emp.id}>{employeeName(emp)}</option>)}
                        </select>
                        {assignmentForm.errors.employee_id && <p className="text-sm text-red-600">{assignmentForm.errors.employee_id}</p>}
                    </div>
                    <div>
                        <label className={labelClass}>Assigned Date *</label>
                        <input type="date" required className={fieldClass} value={assignmentForm.data.assigned_date}
                            onChange={e => assignmentForm.setData('assigned_date', e.target.value)} />
                        {assignmentForm.errors.assigned_date && <p className="text-sm text-red-600">{assignmentForm.errors.assigned_date}</p>}
                    </div>
                    <div>
                        <label className={labelClass}>Condition at Assignment</label>
                        <select className={fieldClass} value={assignmentForm.data.condition_out}
                            onChange={e => assignmentForm.setData('condition_out', e.target.value)}>
                            <option>Good</option><option>Fair</option><option>Damaged</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" disabled={assignmentForm.processing || !assets.length || !employees.length}
                            className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
                            {assignmentForm.processing ? 'Assigning...' : 'Assign Asset'}
                        </button>
                        {!assets.length && <p className="mt-2 text-sm text-amber-600">No available assets. Add an asset or return an assigned asset first.</p>}
                    </div>
                </form>
            </section>

            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 p-5"><h2 className="text-lg font-semibold">Assignment History</h2></div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50"><tr>
                            {['Asset','Employee','Assigned Date','Condition Out','Status','Return Details','Action'].map(h =>
                                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-600">{h}</th>)}
                        </tr></thead>
                        <tbody className="divide-y divide-gray-200">
                        {!assignments.length ? <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-500">No asset assignments found.</td></tr> :
                        assignments.map(a => <tr key={a.id} className="align-top">
                            <td className="px-4 py-4 text-sm"><div className="font-medium">{a.asset?.asset_no ?? '—'}</div><div className="text-gray-500">{a.asset?.name ?? 'Asset'}</div></td>
                            <td className="px-4 py-4 text-sm text-gray-700">{employeeName(a.employee)}</td>
                            <td className="px-4 py-4 text-sm text-gray-700">{formatDate(a.assigned_date)}</td>
                            <td className="px-4 py-4 text-sm text-gray-700">{a.condition_out || '—'}</td>
                            <td className="px-4 py-4 text-sm"><span className={`rounded-full px-2 py-1 text-xs ${a.status === 'assigned' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{a.status}</span></td>
                            <td className="px-4 py-4 text-sm text-gray-700">{a.returned_date ? <><div>{formatDate(a.returned_date)}</div><div className="text-gray-500">{a.condition_in || '—'}</div></> : 'Not returned'}</td>
                            <td className="px-4 py-4 text-sm">{a.status === 'assigned' && (returningId === a.id ?
                                <form onSubmit={e => submitReturn(e, a.id)} className="min-w-48 space-y-2">
                                    <input type="date" required className={fieldClass} value={returnForm.data.returned_date} onChange={e => returnForm.setData('returned_date', e.target.value)} />
                                    <select className={fieldClass} value={returnForm.data.condition_in} onChange={e => returnForm.setData('condition_in', e.target.value)}><option>Good</option><option>Fair</option><option>Damaged</option></select>
                                    <div className="flex gap-2"><button type="submit" disabled={returnForm.processing} className="rounded bg-green-600 px-3 py-1 text-white">Confirm</button><button type="button" onClick={() => setReturningId(null)} className="rounded border px-3 py-1">Cancel</button></div>
                                </form> :
                                <button type="button" onClick={() => setReturningId(a.id)} className="rounded-md bg-green-600 px-3 py-1.5 text-white hover:bg-green-700">Return Asset</button>)}</td>
                        </tr>)}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    </>;
}
