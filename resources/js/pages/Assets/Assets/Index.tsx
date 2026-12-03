import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface AssetCategory {
    id: number;
    name: string;
    code: string;
}

interface Asset {
    id: number;
    asset_category_id: number;
    asset_no: string;
    name: string;
    serial_no: string | null;
    purchase_date: string | null;
    purchase_cost: string | number | null;
    warranty_expiry: string | null;
    status: 'available' | 'assigned' | 'maintenance' | 'retired';
    category?: AssetCategory;
}

interface Props {
    assets: Asset[];
    categories: AssetCategory[];
}

const statusLabels: Record<Asset['status'], string> = {
    available: 'Available',
    assigned: 'Assigned',
    maintenance: 'Under Maintenance',
    retired: 'Retired',
};

export default function Index({ assets, categories }: Props) {
    const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        asset_category_id: '',
        asset_no: '',
        name: '',
        serial_no: '',
        purchase_date: '',
        purchase_cost: '',
        warranty_expiry: '',
        status: 'available' as Asset['status'],
    });

    const resetForm = () => {
        reset();
        setEditingAsset(null);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (editingAsset) {
            put(`/payroll/assets/${editingAsset.id}`, {
                onSuccess: () => resetForm(),
            });
        } else {
            post('/payroll/assets', {
                onSuccess: () => resetForm(),
            });
        }
    };

    const editAsset = (asset: Asset) => {
        setEditingAsset(asset);
        setData({
            asset_category_id: String(asset.asset_category_id),
            asset_no: asset.asset_no,
            name: asset.name,
            serial_no: asset.serial_no ?? '',
            purchase_date: asset.purchase_date?.slice(0, 10) ?? '',
            purchase_cost: asset.purchase_cost == null ? '' : String(asset.purchase_cost),
            warranty_expiry: asset.warranty_expiry?.slice(0, 10) ?? '',
            status: asset.status,
        });
    };

    const deleteAsset = (asset: Asset) => {
        if (window.confirm(`Delete asset "${asset.name}" (${asset.asset_no})?`)) {
            router.delete(`/payroll/assets/${asset.id}`);
        }
    };

    return (
        <>
            <Head title="Asset Management" />

            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                        Asset Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        Register and manage company assets.
                    </p>
                </div>

                {categories.length === 0 && (
                    <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
                        Create an Asset Category before adding assets.
                    </div>
                )}

                <form
                    onSubmit={submit}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                >
                    <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                        {editingAsset ? 'Edit Asset' : 'Add New Asset'}
                    </h2>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <label className="mb-1 block text-sm font-medium">Asset Category *</label>
                            <select
                                value={data.asset_category_id}
                                onChange={(e) => setData('asset_category_id', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                                required
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name} ({category.code})
                                    </option>
                                ))}
                            </select>
                            {errors.asset_category_id && (
                                <p className="mt-1 text-sm text-red-600">{errors.asset_category_id}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Asset Number *</label>
                            <input
                                value={data.asset_no}
                                onChange={(e) => setData('asset_no', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                                placeholder="e.g. AST-001"
                                required
                            />
                            {errors.asset_no && <p className="mt-1 text-sm text-red-600">{errors.asset_no}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Asset Name *</label>
                            <input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                                placeholder="e.g. Dell Laptop"
                                required
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Serial Number</label>
                            <input
                                value={data.serial_no}
                                onChange={(e) => setData('serial_no', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                            />
                            {errors.serial_no && <p className="mt-1 text-sm text-red-600">{errors.serial_no}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Purchase Date</label>
                            <input
                                type="date"
                                value={data.purchase_date}
                                onChange={(e) => setData('purchase_date', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                            />
                            {errors.purchase_date && <p className="mt-1 text-sm text-red-600">{errors.purchase_date}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Purchase Cost</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.purchase_cost}
                                onChange={(e) => setData('purchase_cost', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                            />
                            {errors.purchase_cost && <p className="mt-1 text-sm text-red-600">{errors.purchase_cost}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Warranty Expiry</label>
                            <input
                                type="date"
                                value={data.warranty_expiry}
                                onChange={(e) => setData('warranty_expiry', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                            />
                            {errors.warranty_expiry && <p className="mt-1 text-sm text-red-600">{errors.warranty_expiry}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">Status *</label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value as Asset['status'])}
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                                required
                            >
                                {Object.entries(statusLabels).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                            {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                        <button
                            type="submit"
                            disabled={processing || categories.length === 0}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : editingAsset ? 'Update Asset' : 'Save Asset'}
                        </button>
                        {editingAsset && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Assets ({assets.length})
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left text-sm">
                            <thead className="bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                                <tr>
                                    <th className="px-4 py-3">#</th>
                                    <th className="px-4 py-3">Asset No.</th>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Serial No.</th>
                                    <th className="px-4 py-3">Purchase Cost</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {assets.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                                            No assets found. Add your first asset above.
                                        </td>
                                    </tr>
                                ) : (
                                    assets.map((asset, index) => (
                                        <tr key={asset.id} className="text-gray-800 dark:text-gray-200">
                                            <td className="px-4 py-3">{index + 1}</td>
                                            <td className="px-4 py-3 font-medium">{asset.asset_no}</td>
                                            <td className="px-4 py-3">{asset.name}</td>
                                            <td className="px-4 py-3">{asset.category?.name ?? '—'}</td>
                                            <td className="px-4 py-3">{asset.serial_no || '—'}</td>
                                            <td className="px-4 py-3">
                                                {asset.purchase_cost == null ? '—' : Number(asset.purchase_cost).toFixed(2)}
                                            </td>
                                            <td className="px-4 py-3">{statusLabels[asset.status]}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => editAsset(asset)}
                                                        className="rounded-md border border-gray-300 px-3 py-1 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteAsset(asset)}
                                                        className="rounded-md border border-red-300 px-3 py-1 text-red-600 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950"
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
        </>
    );
}
