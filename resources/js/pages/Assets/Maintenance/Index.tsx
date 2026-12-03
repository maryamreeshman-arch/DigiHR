import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface AssetOption {
    id: number;
    asset_no: string;
    name: string;
}

interface MaintenanceAsset {
    id: number;
    asset_no: string;
    name: string;
}

interface AssetMaintenance {
    id: number;
    asset_id: number;
    maintenance_date: string;
    type: 'Repair' | 'Service' | 'Inspection' | string;
    description: string | null;
    cost: string | number;
    vendor: string | null;
    next_due_date: string | null;
    asset?: MaintenanceAsset | null;
}

interface Props {
    maintenances: AssetMaintenance[];
    assets: AssetOption[];
}

const emptyForm = {
    asset_id: '',
    maintenance_date: new Date().toISOString().slice(0, 10),
    type: 'Service',
    description: '',
    cost: '0',
    vendor: '',
    next_due_date: '',
};

export default function AssetMaintenanceIndex({ maintenances, assets }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        ...emptyForm,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (editingId) {
            put(`/assets/maintenance/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/assets/maintenance', {
                onSuccess: () => reset(),
            });
        }
    };

    const startEdit = (item: AssetMaintenance) => {
        setEditingId(item.id);
        setData({
            asset_id: String(item.asset_id),
            maintenance_date: item.maintenance_date?.slice(0, 10) ?? '',
            type: item.type,
            description: item.description ?? '',
            cost: String(item.cost ?? 0),
            vendor: item.vendor ?? '',
            next_due_date: item.next_due_date?.slice(0, 10) ?? '',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        reset();
    };

    const deleteRecord = (id: number) => {
        if (confirm('Are you sure you want to delete this maintenance record?')) {
            router.delete(`/assets/maintenance/${id}`);
        }
    };

    const formatDate = (date: string | null | undefined) => {
        if (!date) return '—';
        const parsed = new Date(`${date.slice(0, 10)}T00:00:00`);
        return Number.isNaN(parsed.getTime())
            ? date
            : parsed.toLocaleDateString('en-GB', { timeZone: 'Asia/Colombo' });
    };

    return (
        <>
            <Head title="Asset Maintenance" />

            <div className="min-h-screen bg-gray-50 p-4 text-gray-900 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <h1 className="text-2xl font-bold">Asset Maintenance</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Record repairs, servicing and inspections for company assets.
                        </p>
                    </div>

                    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold">
                            {editingId ? 'Edit Maintenance Record' : 'Add Maintenance Record'}
                        </h2>

                        <form onSubmit={submit} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-sm font-medium">Asset *</label>
                                <select
                                    value={data.asset_id}
                                    onChange={(e) => setData('asset_id', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    required
                                >
                                    <option value="">Select asset</option>
                                    {assets.map((asset) => (
                                        <option key={asset.id} value={asset.id}>
                                            {asset.asset_no} — {asset.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.asset_id && <p className="mt-1 text-sm text-red-600">{errors.asset_id}</p>}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Maintenance Date *</label>
                                <input
                                    type="date"
                                    value={data.maintenance_date}
                                    onChange={(e) => setData('maintenance_date', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    required
                                />
                                {errors.maintenance_date && <p className="mt-1 text-sm text-red-600">{errors.maintenance_date}</p>}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Type *</label>
                                <select
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    required
                                >
                                    <option value="Repair">Repair</option>
                                    <option value="Service">Service</option>
                                    <option value="Inspection">Inspection</option>
                                </select>
                                {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Cost *</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.cost}
                                    onChange={(e) => setData('cost', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    required
                                />
                                {errors.cost && <p className="mt-1 text-sm text-red-600">{errors.cost}</p>}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Vendor / Service Provider</label>
                                <input
                                    type="text"
                                    value={data.vendor}
                                    onChange={(e) => setData('vendor', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    placeholder="Vendor name"
                                />
                                {errors.vendor && <p className="mt-1 text-sm text-red-600">{errors.vendor}</p>}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Next Due Date</label>
                                <input
                                    type="date"
                                    value={data.next_due_date}
                                    onChange={(e) => setData('next_due_date', e.target.value)}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                />
                                {errors.next_due_date && <p className="mt-1 text-sm text-red-600">{errors.next_due_date}</p>}
                            </div>

                            <div className="md:col-span-2 lg:col-span-3">
                                <label className="mb-1 block text-sm font-medium">Description / Notes</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
                                    placeholder="Describe the maintenance work"
                                />
                                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                            </div>

                            <div className="flex flex-wrap gap-2 md:col-span-2 lg:col-span-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {processing ? 'Saving...' : editingId ? 'Update Record' : 'Save Record'}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={cancelEdit}
                                        className="rounded-md border border-gray-300 px-5 py-2 font-medium text-gray-700 hover:bg-gray-100"
                                    >
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>

                    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-5 py-4">
                            <h2 className="text-lg font-semibold">Maintenance History</h2>
                            <p className="mt-1 text-sm text-gray-600">Total records: {maintenances.length}</p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1000px] text-left text-sm">
                                <thead className="bg-gray-100 text-gray-700">
                                    <tr>
                                        <th className="px-4 py-3">Asset</th>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Type</th>
                                        <th className="px-4 py-3">Description</th>
                                        <th className="px-4 py-3">Cost</th>
                                        <th className="px-4 py-3">Vendor</th>
                                        <th className="px-4 py-3">Next Due</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {maintenances.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-4 py-10 text-center text-gray-500">
                                                No maintenance records found. Add your first record above.
                                            </td>
                                        </tr>
                                    ) : (
                                        maintenances.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium">
                                                    {item.asset ? `${item.asset.asset_no} — ${item.asset.name}` : `Asset #${item.asset_id}`}
                                                </td>
                                                <td className="px-4 py-3">{formatDate(item.maintenance_date)}</td>
                                                <td className="px-4 py-3">{item.type}</td>
                                                <td className="max-w-xs px-4 py-3">{item.description || '—'}</td>
                                                <td className="px-4 py-3">{Number(item.cost || 0).toFixed(2)}</td>
                                                <td className="px-4 py-3">{item.vendor || '—'}</td>
                                                <td className="px-4 py-3">{formatDate(item.next_due_date)}</td>
                                                <td className="px-4 py-3">
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => startEdit(item)}
                                                            className="rounded bg-amber-100 px-3 py-1 text-amber-800 hover:bg-amber-200"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => deleteRecord(item.id)}
                                                            className="rounded bg-red-100 px-3 py-1 text-red-700 hover:bg-red-200"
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
                    </section>
                </div>
            </div>
        </>
    );
}
