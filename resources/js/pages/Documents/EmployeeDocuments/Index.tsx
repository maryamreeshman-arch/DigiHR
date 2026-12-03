import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Employee {
    id: number;
    employee_no: string;
    first_name: string;
    last_name: string;
}

interface DocumentType {
    id: number;
    name: string;
    code: string;
    requires_expiry: boolean;
}

interface EmployeeDocument {
    id: number;
    employee_id: number;
    document_type_id: number;
    document_no: string | null;
    issue_date: string | null;
    expiry_date: string | null;
    file_path: string;
    status: string;
    verified_by: number | null;
    verified_at: string | null;
    employee?: Employee;
    document_type?: DocumentType;
    documentType?: DocumentType;
}

interface Props {
    documents: EmployeeDocument[];
    employees: Employee[];
    documentTypes: DocumentType[];
}

export default function Index({
    documents = [],
    employees = [],
    documentTypes = [],
}: Props) {
    const [editing, setEditing] = useState<EmployeeDocument | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        employee_id: '',
        document_type_id: '',
        document_no: '',
        issue_date: '',
        expiry_date: '',
        file: null as File | null,
    });

    const selectedDocumentType = documentTypes.find(
        (item) => item.id.toString() === data.document_type_id
    );

    // Submit Employee Document
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('employee_id', data.employee_id);
        formData.append('document_type_id', data.document_type_id);
        formData.append('document_no', data.document_no);
        formData.append('issue_date', data.issue_date);
        formData.append('expiry_date', data.expiry_date);

        if (data.file) {
            formData.append('file', data.file);
        }

        if (editing) {
            formData.append('_method', 'PUT');

            router.post(
                `/employee-documents/${editing.id}`,
                formData,
                {
                    forceFormData: true,
                    onSuccess: () => {
                        reset();
                        setEditing(null);
                    },
                }
            );
        } else {
            router.post('/employee-documents', formData, {
                forceFormData: true,
                onSuccess: () => reset(),
            });
        }
    };

    // Edit Document
    const editDocument = (document: EmployeeDocument) => {
        setEditing(document);

        setData({
            employee_id: document.employee_id.toString(),
            document_type_id: document.document_type_id.toString(),
            document_no: document.document_no ?? '',
            issue_date: document.issue_date?.substring(0, 10) ?? '',
            expiry_date: document.expiry_date?.substring(0, 10) ?? '',
            file: null,
        });
    };

    // Cancel Edit
    const cancelEdit = () => {
        setEditing(null);
        reset();
    };

    // Verify Document
    const verifyDocument = (id: number) => {
        if (confirm('Are you sure you want to verify this document?')) {
            router.post(`/employee-documents/${id}/verify`);
        }
    };

    // Reject Document
    const rejectDocument = (id: number) => {
        const reason = prompt(
            'Enter the reason for rejecting this document:'
        );

        if (reason && reason.trim()) {
            router.post(`/employee-documents/${id}/reject`, {
                rejection_reason: reason.trim(),
            });
        }
    };

    // Delete Document
    const deleteDocument = (id: number) => {
        if (confirm('Are you sure you want to delete this document?')) {
            router.delete(`/employee-documents/${id}`);
        }
    };

    // Status Badge
    const getStatusClass = (status: string) => {
        switch (status.toLowerCase()) {
            case 'verified':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';

            case 'rejected':
                return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';

            default:
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        }
    };

    const getEmployeeName = (employee?: Employee) => {
        if (!employee) return 'Employee';

        return `${employee.first_name ?? ''} ${employee.last_name ?? ''}`.trim();
    };

    const getDocumentType = (document: EmployeeDocument) => {
        return document.document_type ?? document.documentType;
    };

    return (
        <>
            <Head title="Employee Documents" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900 dark:bg-gray-950 dark:text-gray-100 md:p-10">
                <div className="mx-auto max-w-6xl">

                    {/* Page Heading */}
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Employee Management
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                            Employee Documents
                        </h1>

                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Upload and manage employee documents.
                        </p>
                    </div>

                    {/* Upload Form */}
                    <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900 md:p-8">

                        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
                            {editing
                                ? 'Edit Employee Document'
                                : 'Upload Employee Document'}
                        </h2>

                        <form onSubmit={submit} className="space-y-5">

                            <div className="grid gap-5 sm:grid-cols-2">

                                {/* Employee */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Employee
                                    </label>

                                    <select
                                        value={data.employee_id}
                                        onChange={(e) =>
                                            setData('employee_id', e.target.value)
                                        }
                                        disabled={!!editing}
                                        required
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    >
                                        <option value="">
                                            Select Employee
                                        </option>

                                        {employees.map((employee) => (
                                            <option
                                                key={employee.id}
                                                value={employee.id}
                                            >
                                                {employee.employee_no} - {getEmployeeName(employee)}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.employee_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.employee_id}
                                        </p>
                                    )}
                                </div>

                                {/* Document Type */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Document Type
                                    </label>

                                    <select
                                        value={data.document_type_id}
                                        onChange={(e) =>
                                            setData('document_type_id', e.target.value)
                                        }
                                        required
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    >
                                        <option value="">
                                            Select Document Type
                                        </option>

                                        {documentTypes.map((type) => (
                                            <option
                                                key={type.id}
                                                value={type.id}
                                            >
                                                {type.name} ({type.code})
                                            </option>
                                        ))}
                                    </select>

                                    {errors.document_type_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.document_type_id}
                                        </p>
                                    )}
                                </div>

                                {/* Document Number */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Document Number
                                    </label>

                                    <input
                                        type="text"
                                        value={data.document_no}
                                        onChange={(e) =>
                                            setData('document_no', e.target.value)
                                        }
                                        placeholder="Enter document number"
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />

                                    {errors.document_no && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.document_no}
                                        </p>
                                    )}
                                </div>

                                {/* Issue Date */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Issue Date
                                    </label>

                                    <input
                                        type="date"
                                        value={data.issue_date}
                                        onChange={(e) =>
                                            setData('issue_date', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />

                                    {errors.issue_date && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.issue_date}
                                        </p>
                                    )}
                                </div>

                                {/* Expiry Date */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Expiry Date
                                        {selectedDocumentType?.requires_expiry && (
                                            <span className="ml-1 text-red-600">*</span>
                                        )}
                                    </label>

                                    <input
                                        type="date"
                                        value={data.expiry_date}
                                        onChange={(e) =>
                                            setData('expiry_date', e.target.value)
                                        }
                                        required={selectedDocumentType?.requires_expiry}
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />

                                    {errors.expiry_date && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.expiry_date}
                                        </p>
                                    )}
                                </div>

                                {/* File Upload */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Upload Document
                                        {!editing && (
                                            <span className="ml-1 text-red-600">*</span>
                                        )}
                                    </label>

                                    <input
                                        type="file"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        required={!editing}
                                        onChange={(e) =>
                                            setData(
                                                'file',
                                                e.target.files?.[0] ?? null
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                                    />

                                    <p className="mt-1 text-xs text-gray-500">
                                        PDF, JPG, JPEG, PNG. Maximum 10 MB.
                                    </p>

                                    {editing && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            Leave empty to keep the existing file.
                                        </p>
                                    )}

                                    {errors.file && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.file}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Processing...'
                                        : editing
                                          ? 'Update Document'
                                          : 'Upload Document'}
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

                    {/* Employee Document List */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">

                        <div className="border-b border-gray-200 p-6 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                Employee Document List
                            </h2>

                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                View and manage uploaded documents.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">

                                <thead className="bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">#</th>
                                        <th className="px-6 py-4 font-semibold">Employee</th>
                                        <th className="px-6 py-4 font-semibold">Document Type</th>
                                        <th className="px-6 py-4 font-semibold">Document No.</th>
                                        <th className="px-6 py-4 font-semibold">Expiry Date</th>
                                        <th className="px-6 py-4 font-semibold">Status</th>
                                        <th className="px-6 py-4 font-semibold">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {documents.length > 0 ? (
                                        documents.map((document, index) => (
                                            <tr
                                                key={document.id}
                                                className="hover:bg-gray-50 dark:hover:bg-gray-800"
                                            >
                                                <td className="px-6 py-4">
                                                    {index + 1}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <p className="font-semibold text-gray-900 dark:text-white">
                                                        {getEmployeeName(document.employee)}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        {document.employee?.employee_no ?? '--'}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-4">
                                                    {getDocumentType(document)?.name ?? '--'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {document.document_no ?? '--'}
                                                </td>

                                                <td className="whitespace-nowrap px-6 py-4">
                                                    {document.expiry_date?.substring(0, 10) ?? '--'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                        document.status === 'verified'
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                            : document.status === 'rejected'
                                                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                                    }`}>
                                                        {document.status}
                                                    </span>
                                                </td>

                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <div className="flex flex-wrap gap-3">

                                                        <a
                                                            href={`/employee-documents/${document.id}/download`}
                                                            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                                        >
                                                            Download
                                                        </a>

                                                        <button
                                                            type="button"
                                                            onClick={() => editDocument(document)}
                                                            className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                                                        >
                                                            Edit
                                                        </button>

                                                        {document.status === 'pending' && (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => verifyDocument(document.id)}
                                                                    className="font-semibold text-green-600 hover:underline dark:text-green-400"
                                                                >
                                                                    Verify
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => rejectDocument(document.id)}
                                                                    className="font-semibold text-orange-600 hover:underline dark:text-orange-400"
                                                                >
                                                                    Reject
                                                                </button>
                                                            </>
                                                        )}

                                                        <button
                                                            type="button"
                                                            onClick={() => deleteDocument(document.id)}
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
                                                colSpan={7}
                                                className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                                            >
                                                No employee documents found.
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
