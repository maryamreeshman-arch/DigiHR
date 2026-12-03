<?php

namespace App\Http\Controllers\DocumentManagement;

use App\Http\Controllers\Controller;
use App\Models\DocumentType;
use App\Models\Employee;
use App\Models\EmployeeDocument;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class EmployeeDocumentController extends Controller
{
    /**
     * Display employee documents for the current tenant.
     */
    public function index()
    {
        $tenantId = auth()->user()->tenant_id;

        $documents = EmployeeDocument::with([
                'employee',
                'documentType',
                'verifier',
            ])
            ->whereHas('employee', function ($query) use ($tenantId) {
                $query->where('tenant_id', $tenantId);
            })
            ->latest()
            ->get();

        $employees = Employee::where('tenant_id', $tenantId)
            ->orderBy('employee_no')
            ->get([
                'id',
                'employee_no',
                'first_name',
                'last_name',
            ]);

        $documentTypes = DocumentType::where('tenant_id', $tenantId)
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'code',
                'requires_expiry',
            ]);

        return Inertia::render(
            'Documents/EmployeeDocuments/Index',
            [
                'documents' => $documents,
                'employees' => $employees,
                'documentTypes' => $documentTypes,
            ]
        );
    }

    /**
     * Upload a document for an employee.
     */
    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'employee_id' => [
                'required',
                Rule::exists('employees', 'id')
                    ->where('tenant_id', $tenantId),
            ],

            'document_type_id' => [
                'required',
                Rule::exists('document_types', 'id')
                    ->where('tenant_id', $tenantId),
            ],

            'document_no' => [
                'nullable',
                'string',
                'max:255',
            ],

            'issue_date' => [
                'nullable',
                'date',
            ],

            'expiry_date' => [
                'nullable',
                'date',
                'after_or_equal:issue_date',
            ],

            'file' => [
                'required',
                'file',
                'mimes:pdf,doc,docx,jpg,jpeg,png',
                'max:10240',
            ],
        ]);

        $documentType = DocumentType::where('tenant_id', $tenantId)
            ->findOrFail($validated['document_type_id']);

        if (
            $documentType->requires_expiry &&
            empty($validated['expiry_date'])
        ) {
            return back()->withErrors([
                'expiry_date' =>
                    'Expiry date is required for this document type.',
            ]);
        }

        $filePath = $request->file('file')
            ->store('employee-documents', 'local');

        EmployeeDocument::create([
            'employee_id' => $validated['employee_id'],
            'document_type_id' => $validated['document_type_id'],
            'document_no' => $validated['document_no'] ?? null,
            'issue_date' => $validated['issue_date'] ?? null,
            'expiry_date' => $validated['expiry_date'] ?? null,
            'file_path' => $filePath,
            'status' => 'pending',
        ]);

        return back()->with(
            'success',
            'Employee document uploaded successfully.'
        );
    }

    /**
     * Verify an uploaded document.
     */
    public function verify(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenantDocument($employeeDocument);

        $employeeDocument->update([
            'status' => 'verified',
            'verified_by' => auth()->id(),
            'verified_at' => now(),
        ]);

        return back()->with(
            'success',
            'Document verified successfully.'
        );
    }

    /**
     * Reject an uploaded document.
     */
    public function reject(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenantDocument($employeeDocument);

        $employeeDocument->update([
            'status' => 'rejected',
            'verified_by' => auth()->id(),
            'verified_at' => now(),
        ]);

        return back()->with(
            'success',
            'Document rejected.'
        );
    }

    /**
     * Download a document securely.
     */
    public function download(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenantDocument($employeeDocument);

        if (
            !Storage::disk('local')->exists(
                $employeeDocument->file_path
            )
        ) {
            abort(404, 'Document file not found.');
        }

        $fileName = $employeeDocument->document_no
            ? $employeeDocument->document_no . '.' .
                pathinfo(
                    $employeeDocument->file_path,
                    PATHINFO_EXTENSION
                )
            : basename($employeeDocument->file_path);

        return Storage::disk('local')->download(
            $employeeDocument->file_path,
            $fileName
        );
    }

    /**
     * Soft-delete a document.
     */
    public function destroy(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenantDocument($employeeDocument);

        if (
            Storage::disk('local')->exists(
                $employeeDocument->file_path
            )
        ) {
            Storage::disk('local')->delete(
                $employeeDocument->file_path
            );
        }

        $employeeDocument->delete();

        return back()->with(
            'success',
            'Employee document deleted successfully.'
        );
    }

    /**
     * Ensure the document belongs to the authenticated tenant.
     */
    private function authorizeTenantDocument(
        EmployeeDocument $employeeDocument
    ): void {
        $tenantId = auth()->user()->tenant_id;

        abort_unless(
            $employeeDocument->employee()
                ->where('tenant_id', $tenantId)
                ->exists(),
            404
        );
    }
}
