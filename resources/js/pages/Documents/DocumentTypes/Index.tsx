import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface DocumentType {
    id: number;
    name: string;
    code: string;
    requires_expiry: boolean;
}

interface Props {
    documentTypes: DocumentType[];
}

export default function Index({ documentTypes = [] }: Props) {
    const [editing, setEditing] = useState<DocumentType | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        code: '',
        requires_expiry: false,
    });

    // Save or Update Document Type
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editing) {
            put(`/document-types/${editing.id}`, {
                onSuccess: () => {
                    reset();
                    setEditing(null);
                },
            });
        } else {
            post('/document-types', {
                onSuccess: () => {
                    reset();
                },
            });
        }
    };

    // Edit Document Type
    const editDocumentType = (item: DocumentType) => {
        setEditing(item);

        setData({
            name: item.name,
            code: item.code,
            requires_expiry: item.requires_expiry,
        });
    };

    // Delete Document Type
    const deleteDocumentType = (id: number) => {
        if (confirm('Are you sure you want to delete this document type?')) {
            router.delete(`/document-types/${id}`);
        }
    };

    // Cancel Edit
    const cancelEdit = () => {
        setEditing(null);
        reset();
    };

    return (
        <>
            <Head title="Document Types" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900 dark:bg-gray-950 dark:text-gray-100 md:p-10">
                <div className="mx-auto max-w-6xl">

                    {/* Page Heading */}
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Employee Management
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                            Document Types
                        </h1>

                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Manage employee document categories.
                        </p>
                    </div>

                    {/* Document Type Form */}
                    <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900 md:p-8">

                        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
                            {editing ? 'Edit Document Type' : 'Add Document Type'}
                        </h2>

                        <form onSubmit={submit} className="space-y-5">

                            <div className="grid gap-5 sm:grid-cols-2">

                                {/* Document Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Document Name
                                    </label>

                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                        placeholder="e.g. National Identity Card"
                                        required
                                    />

                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* Document Code */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Document Code
                                    </label>

                                    <input
                                        type="text"
                                        value={data.code}
                                        onChange={(e) =>
                                            setData('code', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                        placeholder="e.g. NIC"
                                        required
                                    />

                                    {errors.code && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.code}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Expiry Required */}
                            <div>
                                <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <input
                                        type="checkbox"
                                        checked={data.requires_expiry}
                                        onChange={(e) =>
                                            setData(
                                                'requires_expiry',
                                                e.target.checked
                                            )
                                        }
                                        className="h-4 w-4 rounded border-gray-300"
                                    />

                                    This document requires an expiry date
                                </label>

                                {errors.requires_expiry && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                        {errors.requires_expiry}
                                    </p>
                                )}
                            </div>

                            {/* Form Buttons */}
                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Processing...'
                                        : editing
                                          ? 'Update Document Type'
                                          : 'Save Document Type'}
                                </button>

                                {editing && (
                                    <button
                                        type="button"
                                        onClick={cancelEdit}
                                        className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>

                        </form>
                    </div>

                    {/* Document Type List */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">

                        <div className="border-b border-gray-200 p-6 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                Document Type List
                            </h2>

                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                View and manage available document types.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">

                                <thead className="bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">#</th>
                                        <th className="px-6 py-4 font-semibold">Name</th>
                                        <th className="px-6 py-4 font-semibold">Code</th>
                                        <th className="px-6 py-4 font-semibold">Expiry Required</th>
                                        <th className="px-6 py-4 font-semibold">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {documentTypes.length > 0 ? (
                                        documentTypes.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="hover:bg-gray-50 dark:hover:bg-gray-800"
                                            >
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    {index + 1}
                                                </td>

                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    {item.name}
                                                </td>

                                                <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                                                    {item.code}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                        item.requires_expiry
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                                                    }`}>
                                                        {item.requires_expiry ? 'Yes' : 'No'}
                                                    </span>
                                                </td>

                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            editDocumentType(item)
                                                        }
                                                        className="mr-4 font-semibold text-blue-600 hover:underline dark:text-blue-400"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            deleteDocumentType(item.id)
                                                        }
                                                        className="font-semibold text-red-600 hover:underline dark:text-red-400"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                                            >
                                                No document types found.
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
