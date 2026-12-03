import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface AssetCategory {
    id: number;
    name: string;
    code: string;
    created_at: string;
}

interface Props {
    categories: AssetCategory[];
}

export default function Index({ categories }: Props) {
    const [editingCategory, setEditingCategory] =
        useState<AssetCategory | null>(null);

    const { data, setData, post, put, processing, errors, reset } =
        useForm({
            name: '',
            code: '',
        });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingCategory) {
            put(`/payroll/asset-categories/${editingCategory.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingCategory(null);
                },
            });
        } else {
            post('/payroll/asset-categories', {
                onSuccess: () => reset(),
            });
        }
    };

    const handleEdit = (category: AssetCategory) => {
        setEditingCategory(category);

        setData({
            name: category.name,
            code: category.code,
        });
    };

    const handleCancelEdit = () => {
        setEditingCategory(null);
        reset();
    };

    const handleDelete = (category: AssetCategory) => {
        if (confirm(`Are you sure you want to delete ${category.name}?`)) {
            router.delete(
                `/payroll/asset-categories/${category.id}`,
            );
        }
    };

    return (
        <>
            <Head title="Asset Categories" />

            <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl">
                    {/* Page Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                            Asset Categories
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage your company's asset categories.
                        </p>
                    </div>

                    {/* Category Form */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
                        <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                            {editingCategory
                                ? 'Edit Asset Category'
                                : 'Add Asset Category'}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {/* Category Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Category Name
                                    </label>

                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder="Example: Laptop"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                    />

                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* Category Code */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Category Code
                                    </label>

                                    <input
                                        type="text"
                                        value={data.code}
                                        onChange={(e) =>
                                            setData('code', e.target.value)
                                        }
                                        placeholder="Example: LAP"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                    />

                                    {errors.code && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.code}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Form Buttons */}
                            <div className="mt-5 flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Processing...'
                                        : editingCategory
                                          ? 'Update Category'
                                          : 'Save Category'}
                                </button>

                                {editingCategory && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Category List */}
                    <div className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-gray-800">
                        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                                Category List
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                    <tr>
                                        <th className="px-6 py-4">#</th>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Code</th>
                                        <th className="px-6 py-4 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {categories.length > 0 ? (
                                        categories.map((category, index) => (
                                            <tr
                                                key={category.id}
                                                className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                            >
                                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                    {index + 1}
                                                </td>

                                                <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">
                                                    {category.name}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                    {category.code}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-4">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleEdit(category)
                                                            }
                                                            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDelete(category)
                                                            }
                                                            className="font-semibold text-red-600 hover:underline dark:text-red-400"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                                            >
                                                No asset categories found.
                                            </td>
                                        </tr>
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
