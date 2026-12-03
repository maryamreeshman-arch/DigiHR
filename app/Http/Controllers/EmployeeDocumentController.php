<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\DocumentType;
use App\Models\EmployeeDocument;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class EmployeeDocumentController extends Controller
{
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

        $employees = Employee::where('tenant_id', $tenantId)->get();

        $documentTypes = DocumentType::where('tenant_id', $tenantId)->get();

        return Inertia::render('Documents/EmployeeDocuments/Index', [
            'documents' => $documents,
            'employees' => $employees,
            'documentTypes' => $documentTypes,
        ]);
    }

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
            'document_no' => ['nullable', 'string', 'max:255'],
            'issue_date' => ['nullable', 'date'],
            'expiry_date' => ['nullable', 'date', 'after_or_equal:issue_date'],
            'file' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:10240'],
        ]);

        $documentType = DocumentType::findOrFail($validated['document_type_id']);

        if ($documentType->requires_expiry && empty($validated['expiry_date'])) {
            return back()->withErrors([
                'expiry_date' => 'Expiry date is required for this document type.',
            ]);
        }

        $filePath = $request->file('file')->store('employee-documents', 'private');

        EmployeeDocument::create([
            'employee_id' => $validated['employee_id'],
            'document_type_id' => $validated['document_type_id'],
            'document_no' => $validated['document_no'] ?? null,
            'issue_date' => $validated['issue_date'] ?? null,
            'expiry_date' => $validated['expiry_date'] ?? null,
            'file_path' => $filePath,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Employee document uploaded successfully.');
    }

    public function update(Request $request, EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenant($employeeDocument);

        $validated = $request->validate([
            'document_no' => ['nullable', 'string', 'max:255'],
            'issue_date' => ['nullable', 'date'],
            'expiry_date' => ['nullable', 'date', 'after_or_equal:issue_date'],
            'file' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:10240'],
        ]);

        if ($request->hasFile('file')) {
            Storage::disk('private')->delete($employeeDocument->file_path);

            $validated['file_path'] = $request->file('file')
                ->store('employee-documents', 'private');
        }

        unset($validated['file']);

        $employeeDocument->update($validated);

        return back()->with('success', 'Employee document updated successfully.');
    }

    public function verify(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenant($employeeDocument);

        $employeeDocument->update([
            'status' => 'verified',
            'verified_by' => auth()->id(),
            'verified_at' => now(),
        ]);

        return back()->with('success', 'Document verified successfully.');
    }

    public function reject(Request $request, EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenant($employeeDocument);

        $request->validate([
            'rejection_reason' => ['required', 'string', 'max:1000'],
        ]);

        $employeeDocument->update([
            'status' => 'rejected',
            'verified_by' => auth()->id(),
            'verified_at' => now(),
        ]);

        return back()->with('success', 'Document rejected.');
    }

    public function destroy(EmployeeDocument $employeeDocument)
    {
        $this->authorizeTenant($employeeDocument);

        Storage::disk('private')->delete($employeeDocument->file_path);

        $employeeDocument->delete();

        return back()->with('success', 'Employee document deleted successfully.');
    }

    private function authorizeTenant(EmployeeDocument $document): void
    {
        abort_unless(
            $document->employee()->where('tenant_id', auth()->user()->tenant_id)->exists(),
            403
        );
    }
}
