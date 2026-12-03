import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface SalaryComponent {
    id: number;
    code: string;
    name: string;
    component_type: string;
}

interface StructureComponent {
    salary_component_id: number;
    fixed_amount: string;
    percentage: string;
    formula: string;
    sequence: number;
}

interface Props {
    components: SalaryComponent[];
}

export default function Create({ components }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        tenant_id: '',
        name: '',
        code: '',
        description: '',
        status: 'active',
        components: [
            {
                salary_component_id: 0,
                fixed_amount: '',
                percentage: '',
                formula: '',
                sequence: 1,
            },
        ] as StructureComponent[],
    });

    const addComponent = () => {
        setData('components', [
            ...data.components,
            {
                salary_component_id: 0,
                fixed_amount: '',
                percentage: '',
                formula: '',
                sequence: data.components.length + 1,
            },
        ]);
    };

    const removeComponent = (index: number) => {
        setData(
            'components',
            data.components.filter((_, i) => i !== index)
        );
    };

    const updateComponent = (
        index: number,
        field: keyof StructureComponent,
        value: string | number
    ) => {
        const updated = [...data.components];
        updated[index] = {
            ...updated[index],
            [field]: value,
        };
        setData('components', updated);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        post('/payroll/salary-structures');
    };

    return (
        <>
            <Head title="Create Salary Structure" />

            <div className="min-h-screen bg-gray-50 p-6 text-gray-900">
                <div className="mx-auto max-w-5xl">
                    <div className="mb-6">
                        <Link
                            href="/payroll/salary-structures"
                            className="text-sm text-blue-600 hover:underline"
                        >
                            ← Back to Salary Structures
                        </Link>

                        <h1 className="mt-3 text-2xl font-bold">
                            Create Salary Structure
                        </h1>

                        <p className="mt-1 text-sm text-gray-600">
                            Create a salary structure and assign salary components.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-lg bg-white p-6 shadow"
                    >
                        <div>
                            <h2 className="mb-4 text-lg font-semibold">
                                Basic Information
                            </h2>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Tenant ID *
                                    </label>
                                    <input
                                        type="number"
                                        value={data.tenant_id}
                                        onChange={(e) =>
                                            setData('tenant_id', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 p-2"
                                        required
                                    />
                                    {errors.tenant_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.tenant_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Structure Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 p-2"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Structure Code *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.code}
                                        onChange={(e) =>
                                            setData('code', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 p-2"
                                        required
                                    />
                                    {errors.code && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.code}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Status *
                                    </label>
                                    <select
                                        value={data.status}
                                        onChange={(e) =>
                                            setData('status', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 p-2"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                    {errors.status && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.status}
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-1 block text-sm font-medium">
                                        Description
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) =>
                                            setData('description', e.target.value)
                                        }
                                        rows={3}
                                        className="w-full rounded-lg border border-gray-300 p-2"
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="border-t pt-6">
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold">
                                        Salary Components
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Add the components included in this structure.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={addComponent}
                                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                                >
                                    + Add Component
                                </button>
                            </div>

                            {data.components.map((item, index) => (
                                <div
                                    key={index}
                                    className="mb-4 rounded-lg border border-gray-200 p-4"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="font-medium">
                                            Component {index + 1}
                                        </h3>

                                        {data.components.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeComponent(index)}
                                                className="text-sm text-red-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="md:col-span-2">
                                            <label className="mb-1 block text-sm font-medium">
                                                Salary Component *
                                            </label>

                                            <select
                                                value={item.salary_component_id}
                                                onChange={(e) =>
                                                    updateComponent(
                                                        index,
                                                        'salary_component_id',
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 p-2"
                                                required
                                            >
                                                <option value={0}>
                                                    Select a component
                                                </option>

                                                {components.map((component) => (
                                                    <option
                                                        key={component.id}
                                                        value={component.id}
                                                    >
                                                        {component.code} - {component.name} ({component.component_type})
                                                    </option>
                                                ))}
                                            </select>

                                            {errors[`components.${index}.salary_component_id` as keyof typeof errors] && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors[`components.${index}.salary_component_id` as keyof typeof errors]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-sm font-medium">
                                                Fixed Amount
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={item.fixed_amount}
                                                onChange={(e) =>
                                                    updateComponent(
                                                        index,
                                                        'fixed_amount',
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 p-2"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-sm font-medium">
                                                Percentage
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={item.percentage}
                                                onChange={(e) =>
                                                    updateComponent(
                                                        index,
                                                        'percentage',
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 p-2"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-sm font-medium">
                                                Formula
                                            </label>
                                            <input
                                                type="text"
                                                value={item.formula}
                                                onChange={(e) =>
                                                    updateComponent(
                                                        index,
                                                        'formula',
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 p-2"
                                                placeholder="Optional formula"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-sm font-medium">
                                                Sequence *
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                value={item.sequence}
                                                onChange={(e) =>
                                                    updateComponent(
                                                        index,
                                                        'sequence',
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 p-2"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {components.length === 0 && (
                                <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                                    No active salary components found. Create an active
                                    salary component before creating a structure.
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 border-t pt-5">
                            <Link
                                href="/payroll/salary-structures"
                                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing || components.length === 0}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Salary Structure'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
